"use client";

import * as React from "react";
import type { ComponentPropsWithoutRef } from "react";
import { motion, type Variants } from "motion/react";
import Link, { type LinkProps } from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "crimson" | "default" | "secondary" | "outline";

const MotionLink = motion.create(Link);

type BaseProps = {
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  /** Soft glow that blooms behind the button on hover. */
  glow?: boolean;
  /** Corner marker size: px as a number, or a Tailwind size class. */
  size?: number | string;
  /** Distance in px the markers sit outside the button's edge. */
  offset?: number;
  /** How far in px the markers spread out on hover. */
  hoverOffset?: number;
};

type ButtonProps = BaseProps &
  Omit<ComponentPropsWithoutRef<typeof motion.button>, "children"> & {
    as?: "button";
    href?: never;
  };

type AnchorProps = BaseProps &
  Omit<ComponentPropsWithoutRef<typeof motion.a>, "href" | "children"> & {
    as: "link";
    href: LinkProps["href"];
  };

export type FrameButtonProps = ButtonProps | AnchorProps;

const VARIANTS: Record<ButtonVariant, string> = {
  crimson:
    "border-crimson bg-crimson text-white hover:bg-crimson-deep hover:border-crimson-deep shadow-[0_8px_24px_-6px_rgba(216,30,62,0.5)]",
  default:
    "border-transparent text-neutral-50 hover:brightness-110 bg-linear-to-b from-[#232329] to-[#151519] shadow-[0_0_0_1px_rgba(255,255,255,0.12),inset_0_1px_0_rgba(255,255,255,0.14)]",
  secondary:
    "border-border bg-secondary text-secondary-foreground hover:border-foreground hover:bg-foreground hover:text-background",
  outline:
    "border-white/30 bg-black/35 text-[#F5F4F0] backdrop-blur-xs hover:border-white hover:bg-black/55",
};

const MARKER_COLORS: Record<ButtonVariant, string> = {
  crimson:
    "border-crimson/70 group-hover/frame:border-crimson group-focus-visible/frame:border-crimson",
  default:
    "border-white/40 group-hover/frame:border-crimson group-focus-visible/frame:border-crimson",
  secondary:
    "border-foreground/35 group-hover/frame:border-crimson group-focus-visible/frame:border-crimson",
  outline:
    "border-white/45 group-hover/frame:border-white group-focus-visible/frame:border-white",
};

const SPRING = { type: "spring", stiffness: 380, damping: 24 } as const;

const sweepVariants: Variants = {
  rest: { x: "-120%", transition: { duration: 0 } },
  hover: { x: "320%", transition: { duration: 0.85, ease: [0.4, 0, 0.2, 1] } },
  tap: { x: "320%" },
};

const glowVariants: Variants = {
  rest: { opacity: 0, scale: 0.9 },
  hover: { opacity: 0.35, scale: 1.08 },
  tap: { opacity: 0.5, scale: 1 },
};

/**
 * Corner viewfinder reticle button adapted from Evil Buttons (Apache 2.0) for DigiBricks.
 */
export function FrameButton({
  children,
  className,
  variant = "crimson",
  glow = false,
  size = 12,
  offset = 5,
  hoverOffset = 4,
  ...props
}: FrameButtonProps) {
  const classes = cn(
    "group/frame relative inline-flex cursor-pointer items-center justify-center border px-7 py-3.5 text-[13px] font-semibold tracking-[0.16em] uppercase no-underline outline-none select-none",
    "transition-[scale,filter,box-shadow,background-color,border-color,color] duration-300 ease-[cubic-bezier(0.34,1.35,0.64,1)] active:scale-[0.97] active:duration-100 active:ease-out motion-reduce:active:scale-100",
    "focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-4 focus-visible:ring-offset-bg-primary disabled:pointer-events-none disabled:opacity-50",
    VARIANTS[variant],
    className
  );

  const content = (
    <>
      {glow ? (
        <motion.span
          aria-hidden
          variants={glowVariants}
          transition={SPRING}
          className="pointer-events-none absolute inset-0 -z-10 bg-crimson blur-2xl"
        />
      ) : null}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.span
          variants={sweepVariants}
          className="absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-white/20 to-transparent"
        />
      </span>
      <span className="relative inline-flex items-center gap-2.5">
        {children}
      </span>
      <FrameMarkers
        size={size}
        offset={offset}
        hoverOffset={hoverOffset}
        className={MARKER_COLORS[variant]}
      />
    </>
  );

  const motionProps = {
    initial: "rest",
    animate: "rest",
    whileHover: "hover",
    whileTap: "tap",
    whileFocus: "hover",
  } as const;

  if (props.as === "link") {
    const { href, ...anchorProps } = props;
    const cleanAnchorProps = { ...anchorProps };
    delete (cleanAnchorProps as { as?: string }).as;
    return (
      <MotionLink
        href={href}
        data-cursor="magnetic"
        className={classes}
        {...motionProps}
        {...cleanAnchorProps}
      >
        {content}
      </MotionLink>
    );
  }

  const { type = "button", ...buttonProps } = props;
  const cleanButtonProps = { ...buttonProps };
  delete (cleanButtonProps as { as?: string }).as;
  return (
    <motion.button
      type={type}
      data-cursor="magnetic"
      className={classes}
      {...motionProps}
      {...cleanButtonProps}
    >
      {content}
    </motion.button>
  );
}

interface FrameMarkersProps {
  className?: string;
  size?: number | string;
  offset?: number;
  hoverOffset?: number;
}

const MARKERS = [
  { key: "tl", x: -1, y: -1, className: "border-t-[1.5px] border-l-[1.5px]" },
  { key: "tr", x: 1, y: -1, className: "border-t-[1.5px] border-r-[1.5px]" },
  { key: "bl", x: -1, y: 1, className: "border-b-[1.5px] border-l-[1.5px]" },
  { key: "br", x: 1, y: 1, className: "border-b-[1.5px] border-r-[1.5px]" },
] as const;

const markerVariants: Variants = {
  rest: { x: 0, y: 0 },
  hover: ({ x, y, spread }: { x: number; y: number; spread: number }) => ({
    x: x * spread,
    y: y * spread,
  }),
  tap: ({ x, y, offset }: { x: number; y: number; offset: number }) => ({
    x: -x * Math.max(offset - 1, 1),
    y: -y * Math.max(offset - 1, 1),
  }),
};

export function FrameMarkers({
  className,
  size = 12,
  offset = 5,
  hoverOffset = 4,
}: FrameMarkersProps) {
  const sizeClass = typeof size === "string" ? size : undefined;
  const sizeStyle =
    typeof size === "number" ? { width: size, height: size } : {};

  return (
    <>
      {MARKERS.map((marker) => (
        <motion.span
          key={marker.key}
          aria-hidden
          custom={{ x: marker.x, y: marker.y, spread: hoverOffset, offset }}
          variants={markerVariants}
          transition={SPRING}
          className={cn(
            "pointer-events-none absolute transition-colors duration-300",
            marker.className,
            sizeClass,
            className
          )}
          style={{
            ...sizeStyle,
            [marker.y < 0 ? "top" : "bottom"]: -offset,
            [marker.x < 0 ? "left" : "right"]: -offset,
          }}
        />
      ))}
    </>
  );
}
