"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface MaskedTextRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Film-gate masked typography reveal. Preserves instant visibility under prefers-reduced-motion.
 */
export function MaskedTextReveal({
  children,
  className,
  delay = 0,
  immediate = false,
}: MaskedTextRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={cn("overflow-hidden", className)}>
      <motion.div
        initial={{ y: "105%", opacity: 0.1 }}
        animate={immediate ? { y: "0%", opacity: 1 } : undefined}
        whileInView={immediate ? undefined : { y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.72,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface PerspectiveScrollStatementProps {
  text: string;
  sublabel?: string;
  className?: string;
}

const KEYFRAMES = [
  { p: 0.0, rotX: 28, transY: 90, transZ: -20, opacity: 0.15 },
  { p: 0.32, rotX: 10, transY: 20, transZ: 0, opacity: 0.9 },
  { p: 0.55, rotX: 0, transY: 0, transZ: 18, opacity: 1.0 },
  { p: 1.0, rotX: -8, transY: -24, transZ: 28, opacity: 1.0 },
];

function interpolatePerspective(p: number) {
  const clamped = Math.max(0, Math.min(1, p));
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    const k1 = KEYFRAMES[i]!;
    const k2 = KEYFRAMES[i + 1]!;
    if (clamped >= k1.p && clamped <= k2.p) {
      const t = (clamped - k1.p) / (k2.p - k1.p);
      return {
        rotX: k1.rotX + (k2.rotX - k1.rotX) * t,
        transY: k1.transY + (k2.transY - k1.transY) * t,
        transZ: k1.transZ + (k2.transZ - k1.transZ) * t,
        opacity: k1.opacity + (k2.opacity - k1.opacity) * t,
      };
    }
  }
  return KEYFRAMES[KEYFRAMES.length - 1]!;
}

/**
 * Scroll-linked 3D perspective display headline adapted from useLayouts PerspectiveTextScroll (MIT).
 * Avoids scroll-jacking and stops RAF when idle.
 */
export function PerspectiveScrollStatement({
  text,
  sublabel,
  className,
}: PerspectiveScrollStatementProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const container = sectionRef.current;
    const target = textRef.current;
    if (!container || !target) return;

    let current = 0;
    let aim = 0;
    let rafId = 0;

    const apply = (p: number) => {
      const v = interpolatePerspective(p);
      target.style.transform = `perspective(950px) rotateX(${v.rotX.toFixed(2)}deg) translate3d(0px, ${v.transY.toFixed(2)}px, ${v.transZ.toFixed(2)}px)`;
      target.style.opacity = v.opacity.toFixed(3);
    };

    const updateAim = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // 0 when section top enters bottom of viewport, 1 when well centered in viewport
      const raw = (vh - rect.top) / (vh * 0.72);
      aim = Math.max(0, Math.min(1, raw));
    };

    const tick = () => {
      current += (aim - current) * 0.14;
      apply(current);
      if (Math.abs(aim - current) > 0.002) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
        apply(aim);
      }
    };

    const onScroll = () => {
      updateAim();
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    updateAim();
    current = aim;
    apply(current);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [prefersReducedMotion]);

  return (
    <div ref={sectionRef} className={cn("py-6 overflow-visible", className)}>
      <div
        ref={textRef}
        className="will-change-transform"
        style={prefersReducedMotion ? undefined : { opacity: 1 }}
      >
        {sublabel ? (
          <p className="meta-label text-crimson mb-4">{sublabel}</p>
        ) : null}
        <h2 className="font-display text-5xl sm:text-7xl lg:text-[6.25rem] font-extrabold uppercase leading-[0.95] tracking-tight text-[#F5F4F0]">
          {text}
        </h2>
      </div>
    </div>
  );
}
