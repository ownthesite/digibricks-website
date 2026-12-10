"use client";

import * as React from "react";
import Link, { type LinkProps } from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

const MotionLink = motion.create(Link);

export interface MagneticFieldOptions {
  radius?: number;
  strength?: number;
  parallax?: number;
  tilt?: number;
  disabled?: boolean;
}

const MAX_LABEL_SHIFT = { x: 10, y: 4 };
const BODY_SPRING = { stiffness: 180, damping: 18, mass: 0.6 };
const LABEL_SPRING = { stiffness: 130, damping: 15, mass: 0.7 };

function falloff(t: number) {
  if (t <= 0) return 1;
  if (t >= 1) return 0;
  return 1 - t * t * (3 - 2 * t);
}

function useMagneticField({
  radius = 100,
  strength = 0.38,
  parallax = 0.3,
  tilt = 6,
  disabled = false,
}: MagneticFieldOptions) {
  const wrapperRef = React.useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();

  const pullX = useMotionValue(0);
  const pullY = useMotionValue(0);
  const labelPullX = useMotionValue(0);
  const labelPullY = useMotionValue(0);
  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);
  const engaged = useMotionValue(0);

  const x = useSpring(pullX, BODY_SPRING);
  const y = useSpring(pullY, BODY_SPRING);
  const labelX = useSpring(labelPullX, LABEL_SPRING);
  const labelY = useSpring(labelPullY, LABEL_SPRING);
  const glowOpacity = useSpring(engaged, { stiffness: 200, damping: 30 });

  const reach = Math.max(radius, 1) * strength;
  const rotateY = useTransform(x, [-reach, reach], [-tilt, tilt]);
  const rotateX = useTransform(y, [-reach, reach], [tilt, -tilt]);
  const glow = useMotionTemplate`radial-gradient(110px circle at ${glowX}px ${glowY}px, rgba(255, 255, 255, 0.16), transparent 72%)`;

  React.useEffect(() => {
    if (reduceMotion || disabled) return;

    const release = () => {
      pullX.set(0);
      pullY.set(0);
      labelPullX.set(0);
      labelPullY.set(0);
      engaged.set(0);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const rect = wrapper.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const outsideX = Math.max(Math.abs(dx) - rect.width / 2, 0);
      const outsideY = Math.max(Math.abs(dy) - rect.height / 2, 0);
      const pull = falloff(Math.hypot(outsideX, outsideY) / radius);

      if (pull === 0) {
        release();
        return;
      }

      pullX.set(dx * strength * pull);
      pullY.set(dy * strength * pull);
      const nx = Math.max(-1, Math.min(1, dx / Math.max(rect.width / 2, 1)));
      const ny = Math.max(-1, Math.min(1, dy / Math.max(rect.height / 2, 1)));
      labelPullX.set(nx * MAX_LABEL_SHIFT.x * parallax * pull);
      labelPullY.set(ny * MAX_LABEL_SHIFT.y * parallax * pull);
      glowX.set(event.clientX - rect.left);
      glowY.set(event.clientY - rect.top);
      engaged.set(pull);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    window.addEventListener("blur", release);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", release);
      window.removeEventListener("blur", release);
      release();
    };
  }, [
    radius,
    strength,
    parallax,
    reduceMotion,
    disabled,
    pullX,
    pullY,
    labelPullX,
    labelPullY,
    glowX,
    glowY,
    engaged,
  ]);

  return {
    wrapperRef,
    x,
    y,
    rotateX,
    rotateY,
    labelX,
    labelY,
    glow,
    glowOpacity,
  };
}

export interface StickyButtonProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"
  > {
  radius?: number;
  strength?: number;
  parallax?: number;
  tilt?: number;
}

/**
 * Magnetic CTA button adapted from Evil Buttons Sticky (Apache 2.0).
 */
export const StickyButton = React.forwardRef<HTMLButtonElement, StickyButtonProps>(
  (
    {
      children,
      className,
      radius = 100,
      strength = 0.38,
      parallax = 0.3,
      tilt = 6,
      disabled,
      type = "button",
      ...props
    },
    ref
  ) => {
    const {
      wrapperRef,
      x,
      y,
      rotateX,
      rotateY,
      labelX,
      labelY,
      glow,
      glowOpacity,
    } = useMagneticField({ radius, strength, parallax, tilt, disabled });

    return (
      <span ref={wrapperRef} className="relative inline-flex [perspective:600px]">
        <motion.button
          ref={ref}
          type={type}
          disabled={disabled}
          data-cursor="magnetic"
          style={{ x, y, rotateX, rotateY }}
          whileTap={disabled ? undefined : { scale: 0.96 }}
          transition={{ type: "spring", stiffness: 400, damping: 24 }}
          className={cn(
            "relative inline-flex cursor-pointer items-center justify-center bg-crimson px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-crimson-deep outline-none select-none transform-3d",
            "focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          {...props}
        >
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ backgroundImage: glow, opacity: glowOpacity }}
          />
          <motion.span
            className="relative inline-flex items-center gap-2 whitespace-nowrap"
            style={{ x: labelX, y: labelY }}
          >
            {children}
          </motion.span>
        </motion.button>
      </span>
    );
  }
);
StickyButton.displayName = "StickyButton";

export interface StickyLinkProps extends MagneticFieldOptions {
  href: LinkProps["href"];
  children: React.ReactNode;
  className?: string;
}

/**
 * Magnetic navigation CTA link matching StickyButton physics.
 */
export function StickyLink({
  href,
  children,
  className,
  radius = 100,
  strength = 0.36,
  parallax = 0.28,
  tilt = 5,
}: StickyLinkProps) {
  const {
    wrapperRef,
    x,
    y,
    rotateX,
    rotateY,
    labelX,
    labelY,
    glow,
    glowOpacity,
  } = useMagneticField({ radius, strength, parallax, tilt });

  return (
    <span ref={wrapperRef} className="relative inline-flex [perspective:600px]">
      <MotionLink
        href={href}
        data-cursor="magnetic"
        style={{ x, y, rotateX, rotateY }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 400, damping: 24 }}
        className={cn(
          "relative inline-flex cursor-pointer items-center justify-center bg-crimson px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-crimson-deep outline-none select-none transform-3d",
          "focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary",
          className
        )}
      >
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ backgroundImage: glow, opacity: glowOpacity }}
        />
        <motion.span
          className="relative inline-flex items-center gap-2 whitespace-nowrap"
          style={{ x: labelX, y: labelY }}
        >
          {children}
        </motion.span>
      </MotionLink>
    </span>
  );
}
