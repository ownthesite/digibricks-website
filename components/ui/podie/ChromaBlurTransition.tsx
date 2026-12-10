"use client";

import { cn } from "@/lib/utils";
import { useReducedMotion } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";

export interface ChromaBlurTransitionProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  onRest?: () => void;
  transitionKey: string | number;
}

const DEFAULT_DURATION_MS = 760;
const MIDPOINT = 0.48;
const MAX_DPR = 1.75;
const VERTEX_SHADER =
  "attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }";

/**
 * Adapted from Smooth UI (PODIE, MIT License) — re-graded for DigiBricks'
 * restrained cinema RGB prism separation (#D81E3E crimson + silver highlight).
 */
const FRAGMENT_SHADER = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform float uProgress;
uniform float uAlpha;
#define PI 3.14159265359

float hash(vec2 p){ return fract(sin(dot(p, vec2(41.0, 289.0))) * 45758.5453); }
float noise(vec2 p){
  vec2 i = floor(p);
  vec2 f = fract(p);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float p = smoothstep(0.0, 1.0, uProgress);
  float field = uv.x * 0.72 + uv.y * 0.28;
  float n = noise(uv * 9.0 + vec2(uTime * 0.22, -uTime * 0.14));
  float wave = sin((uv.y + n * 0.1) * 24.0 + uTime * 2.0) * 0.015;
  float front = p * 1.4 - 0.2;
  float d = field + wave - front;

  float curtain = exp(-d * d * 42.0);
  float softGrain = noise(uv * 32.0 + uTime * 0.15) * 0.04;
  float chroma = exp(-(d + 0.036) * (d + 0.036) * 58.0) + exp(-(d - 0.036) * (d - 0.036) * 58.0);
  float exitFade = smoothstep(1.0, 0.72, p);
  float entryFade = smoothstep(0.0, 0.16, p);

  vec3 crimson = vec3(0.847, 0.118, 0.243);
  vec3 deepRed = vec3(0.45, 0.06, 0.13);
  vec3 silver = vec3(0.95, 0.94, 0.92);
  vec3 color = mix(deepRed, crimson, smoothstep(-0.2, 0.2, sin((uv.y + n) * PI * 2.0)));
  color = mix(color, silver, smoothstep(0.25, 1.0, chroma) * 0.28);

  float alpha = (curtain * 0.56 + chroma * 0.16 + softGrain * curtain) * entryFade * exitFade * uAlpha;
  gl_FragColor = vec4(color * alpha, clamp(alpha, 0.0, 0.72));
}
`;

const STRIP = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);

interface Playback {
  cancel: () => void;
}
interface Controller {
  destroy: () => void;
  start: () => void;
  stop: () => void;
  setAlpha: (alpha: number) => void;
  setProgress: (progress: number) => void;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutQuart = (v: number) => 1 - (1 - v) ** 4;
const easeInOutCubic = (v: number) =>
  v < 0.5 ? 4 * v ** 3 : 1 - (-2 * v + 2) ** 3 / 2;

const compile = (gl: WebGLRenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
};

const resize = (canvas: HTMLCanvasElement, gl: WebGLRenderingContext) => {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
  const width = Math.max(1, Math.round(rect.width * dpr));
  const height = Math.max(1, Math.round(rect.height * dpr));
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  gl.viewport(0, 0, width, height);
};

const createController = (canvas: HTMLCanvasElement): Controller | null => {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    premultipliedAlpha: true,
  });
  if (!gl) return null;

  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  const program = gl.createProgram();
  if (!(vertex && fragment && program)) return null;

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, STRIP, gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const uRes = gl.getUniformLocation(program, "uRes");
  const uTime = gl.getUniformLocation(program, "uTime");
  const uProgress = gl.getUniformLocation(program, "uProgress");
  const uAlpha = gl.getUniformLocation(program, "uAlpha");
  const startedAt = performance.now();
  let progress = 0;
  let alpha = 0;
  let frame = 0;
  let running = false;
  let destroyed = false;

  const renderFrame = () => {
    resize(canvas, gl);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, (performance.now() - startedAt) / 1000);
    gl.uniform1f(uProgress, progress);
    gl.uniform1f(uAlpha, alpha);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const tick = () => {
    if (destroyed || !running) return;
    renderFrame();
    frame = requestAnimationFrame(tick);
  };

  return {
    start: () => {
      if (destroyed || running) return;
      running = true;
      frame = requestAnimationFrame(tick);
    },
    stop: () => {
      running = false;
      cancelAnimationFrame(frame);
      if (!destroyed) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
      }
    },
    destroy: () => {
      destroyed = true;
      running = false;
      cancelAnimationFrame(frame);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (buffer) gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
    setAlpha: (nextAlpha: number) => {
      alpha = clamp01(nextAlpha);
    },
    setProgress: (nextProgress: number) => {
      progress = clamp01(nextProgress);
    },
  };
};

const play = (
  controller: Controller,
  duration: number,
  onMidpoint: () => void,
  onComplete: () => void
): Playback => {
  let frame = 0;
  let cancelled = false;
  let didSwap = false;
  const startedAt = performance.now();
  controller.setAlpha(1);
  controller.start();

  const step = (now: number) => {
    if (cancelled) return;
    const progress = clamp01((now - startedAt) / Math.max(duration, 1));
    controller.setProgress(progress);

    if (!didSwap && progress >= MIDPOINT) {
      didSwap = true;
      onMidpoint();
    }
    if (progress < 1) {
      frame = requestAnimationFrame(step);
      return;
    }
    controller.setAlpha(0);
    controller.stop();
    onComplete();
  };

  frame = requestAnimationFrame(step);
  return {
    cancel: () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      controller.setAlpha(0);
      controller.stop();
    },
  };
};

export function ChromaBlurTransition({
  children,
  className,
  duration = DEFAULT_DURATION_MS,
  onRest,
  transitionKey,
}: ChromaBlurTransitionProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [renderedChildren, setRenderedChildren] = useState(children);
  const [phase, setPhase] = useState<"idle" | "out" | "in">("idle");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const controllerRef = useRef<Controller | null>(null);
  const playbackRef = useRef<Playback | null>(null);
  const latestChildrenRef = useRef(children);
  const onRestRef = useRef(onRest);
  const renderedKeyRef = useRef(transitionKey);

  useEffect(() => {
    latestChildrenRef.current = children;
    onRestRef.current = onRest;
    if (renderedKeyRef.current === transitionKey) {
      setRenderedChildren(children);
    }
  }, [children, onRest, transitionKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;
    const controller = createController(canvas);
    controllerRef.current = controller;
    return () => {
      playbackRef.current?.cancel();
      playbackRef.current = null;
      controller?.destroy();
      controllerRef.current = null;
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (renderedKeyRef.current === transitionKey) {
      setRenderedChildren(latestChildrenRef.current);
      return;
    }

    if (prefersReducedMotion) {
      renderedKeyRef.current = transitionKey;
      setRenderedChildren(latestChildrenRef.current);
      setPhase("idle");
      onRestRef.current?.();
      return;
    }

    const controller = controllerRef.current;
    if (!controller) {
      renderedKeyRef.current = transitionKey;
      setRenderedChildren(latestChildrenRef.current);
      setPhase("idle");
      onRestRef.current?.();
      return;
    }

    playbackRef.current?.cancel();
    setPhase("out");

    playbackRef.current = play(
      controller,
      duration,
      () => {
        renderedKeyRef.current = transitionKey;
        setRenderedChildren(latestChildrenRef.current);
        setPhase("in");
      },
      () => {
        playbackRef.current = null;
        setPhase("idle");
        onRestRef.current?.();
      }
    );
  }, [duration, prefersReducedMotion, transitionKey]);

  const halfDurationMs = Math.max(120, Math.round(duration * 0.45));
  const contentStyle =
    prefersReducedMotion || phase === "idle"
      ? {
          opacity: 1,
          transform: "scale(1)",
          filter: "blur(0px)",
          transition: `opacity ${halfDurationMs}ms ease-out, transform ${halfDurationMs}ms ease-out, filter ${halfDurationMs}ms ease-out`,
        }
      : {
          opacity: phase === "out" ? 0.55 : 1,
          transform: phase === "out" ? "scale(0.992)" : "scale(1)",
          filter: phase === "out" ? "blur(3px)" : "blur(0px)",
          transition: `opacity ${halfDurationMs}ms cubic-bezier(0.22,1,0.36,1), transform ${halfDurationMs}ms cubic-bezier(0.22,1,0.36,1), filter ${halfDurationMs}ms ease-out`,
        };

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div className="relative" style={contentStyle}>
        {renderedChildren}
      </div>
      {!prefersReducedMotion && (
        <canvas
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          ref={canvasRef}
        />
      )}
    </div>
  );
}

export { easeInOutCubic, easeOutQuart };
export default ChromaBlurTransition;
