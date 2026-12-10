"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowUpRight, MoveHorizontal, Play } from "lucide-react";

type CursorMode = "default" | "view" | "play" | "drag" | "link" | "magnetic";
type CursorTone = "crimson" | "dark" | "light";

const DOT_SPRING = { stiffness: 900, damping: 42, mass: 0.25 };
const RING_SPRING = { stiffness: 280, damping: 28, mass: 0.55 };

/**
 * Global desktop VFX reticle cursor using Motion values (zero per-move React re-renders).
 * Automatically hides on touch devices, reduced-motion, form inputs, and video/iframes.
 */
export function CinematicCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [tone, setTone] = useState<CursorTone>("crimson");
  const [visible, setVisible] = useState(false);

  const lastModeRef = useRef<CursorMode>("default");
  const lastToneRef = useRef<CursorTone>("crimson");
  const visibleRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0, t: 0 });

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const scaleX = useMotionValue(1);
  const scaleY = useMotionValue(1);
  const rotateDeg = useMotionValue(0);

  const dotX = useSpring(rawX, DOT_SPRING);
  const dotY = useSpring(rawY, DOT_SPRING);
  const ringX = useSpring(rawX, RING_SPRING);
  const ringY = useSpring(rawY, RING_SPRING);
  const smoothScaleX = useSpring(scaleX, { stiffness: 320, damping: 24 });
  const smoothScaleY = useSpring(scaleY, { stiffness: 320, damping: 24 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointerMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateCapable = () => setEnabled(finePointerMq.matches);
    updateCapable();
    finePointerMq.addEventListener("change", updateCapable);
    return () => finePointerMq.removeEventListener("change", updateCapable);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    let idleTimer: number | null = null;

    const resetStretch = () => {
      scaleX.set(1);
      scaleY.set(1);
    };

    const detectContext = (target: EventTarget | null): { nextMode: CursorMode; nextTone: CursorTone; hide: boolean } => {
      if (!(target instanceof Element)) {
        return { nextMode: "default", nextTone: "crimson", hide: false };
      }

      if (target.closest("input, textarea, select, [contenteditable='true'], iframe")) {
        return { nextMode: "default", nextTone: "crimson", hide: true };
      }

      const explicitCursor = target.closest<HTMLElement>("[data-cursor]");
      let nextMode: CursorMode = "default";
      if (explicitCursor) {
        const val = explicitCursor.dataset.cursor;
        if (val === "view" || val === "play" || val === "drag" || val === "link" || val === "magnetic") {
          nextMode = val;
        }
      } else if (target.closest("a[href]")) {
        nextMode = "link";
      } else if (target.closest("button, [role='button']")) {
        nextMode = "magnetic";
      }

      const darkSurface = target.closest("[data-cursor-surface='dark'], [data-surface='dark']");
      const lightSurface = target.closest("[data-cursor-surface='light'], [data-surface='light']");
      let nextTone: CursorTone = "crimson";
      if (nextMode === "view" || nextMode === "play" || nextMode === "drag") {
        nextTone = "crimson";
      } else if (darkSurface) {
        nextTone = "light";
      } else if (lightSurface) {
        nextTone = "dark";
      } else {
        nextTone = document.documentElement.classList.contains("dark") ? "light" : "dark";
      }

      return { nextMode, nextTone, hide: false };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;

      rawX.set(e.clientX);
      rawY.set(e.clientY);

      const now = performance.now();
      const dt = Math.max(now - lastPosRef.current.t, 8);
      const dx = e.clientX - lastPosRef.current.x;
      const dy = e.clientY - lastPosRef.current.y;
      lastPosRef.current = { x: e.clientX, y: e.clientY, t: now };

      const speed = Math.min(Math.hypot(dx, dy) / dt, 2.2);
      if (lastModeRef.current === "default" && speed > 0.25) {
        const stretch = 1 + speed * 0.14;
        scaleX.set(stretch);
        scaleY.set(1 / Math.sqrt(stretch));
        rotateDeg.set((Math.atan2(dy, dx) * 180) / Math.PI);
      } else {
        resetStretch();
      }

      if (idleTimer !== null) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(resetStretch, 90);

      const { nextMode, nextTone, hide } = detectContext(e.target);

      const shouldShow = !hide;
      if (visibleRef.current !== shouldShow) {
        visibleRef.current = shouldShow;
        setVisible(shouldShow);
      }
      if (lastModeRef.current !== nextMode) {
        lastModeRef.current = nextMode;
        setMode(nextMode);
      }
      if (lastToneRef.current !== nextTone) {
        lastToneRef.current = nextTone;
        setTone(nextTone);
      }
    };

    const onScrollUpdateContext = () => {
      if (!visibleRef.current) return;
      const el = document.elementFromPoint(rawX.get(), rawY.get());
      const { nextMode, nextTone, hide } = detectContext(el);
      const shouldShow = !hide;
      if (visibleRef.current !== shouldShow) {
        visibleRef.current = shouldShow;
        setVisible(shouldShow);
      }
      if (lastModeRef.current !== nextMode) {
        lastModeRef.current = nextMode;
        setMode(nextMode);
      }
      if (lastToneRef.current !== nextTone) {
        lastToneRef.current = nextTone;
        setTone(nextTone);
      }
    };

    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScrollUpdateContext, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScrollUpdateContext);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, [enabled, rawX, rawY, scaleX, scaleY, rotateDeg]);

  if (!enabled) return null;

  const ringSize =
    mode === "view"
      ? 68
      : mode === "play"
        ? 64
        : mode === "drag"
          ? 64
          : mode === "magnetic"
            ? 46
            : mode === "link"
              ? 44
              : 34;

  const isExpanded = mode === "view" || mode === "play" || mode === "drag";

  const ringColorClass =
    isExpanded
      ? "border-crimson bg-crimson text-white shadow-[0_10px_28px_rgba(216,30,62,0.45)]"
      : tone === "light"
        ? "border-white/75 text-white bg-white/5"
        : tone === "dark"
          ? "border-[#0B0B0D]/70 text-[#0B0B0D] bg-black/5"
          : "border-crimson text-crimson bg-crimson/5";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Outer spring ring / contextual reticle */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          scaleX: smoothScaleX,
          scaleY: smoothScaleY,
          rotate: mode === "default" ? rotateDeg : 0,
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          scale: mode === "magnetic" ? 0.92 : 1,
        }}
        transition={{
          width: { type: "spring", stiffness: 360, damping: 28 },
          height: { type: "spring", stiffness: 360, damping: 28 },
          opacity: { duration: 0.16 },
        }}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-colors duration-200 ${ringColorClass}`}
      >
        {mode === "view" && (
          <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-white">
            VIEW
          </span>
        )}
        {mode === "play" && (
          <Play className="h-4 w-4 fill-white text-white ml-0.5" />
        )}
        {mode === "drag" && (
          <span className="flex items-center gap-0.5 font-mono text-[9px] font-semibold tracking-[0.14em] uppercase text-white">
            <MoveHorizontal className="h-3.5 w-3.5" />
            <span>DRAG</span>
          </span>
        )}
        {mode === "link" && (
          <ArrowUpRight className="h-3.5 w-3.5 text-crimson" />
        )}
      </motion.div>

      {/* Small central pointer dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible && !isExpanded ? 1 : 0,
          scale: mode === "magnetic" ? 0.5 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-crimson"
      />
    </div>
  );
}
