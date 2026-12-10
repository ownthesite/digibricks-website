"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { useReducedMotion } from "motion/react";

export interface BreakdownComparisonPair {
  id: string;
  title: string;
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  description?: string;
}

/**
 * THE FRAME REVEAL — Interactive VFX breakdown comparator supporting pointer scrub,
 * click-drag wipe, touch swipe, keyboard scrubbing, and smooth entrance sweep.
 */
export function VfxBreakdownSlider({
  pair,
  followPointerOnHover = false,
}: {
  pair: BreakdownComparisonPair;
  followPointerOnHover?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [position, setPosition] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(2, Math.min(98, Math.round(pct * 10) / 10)));
  }, []);

  useEffect(() => {
    if (!isDragging) return;
    const onMove = (e: PointerEvent) => updateFromClientX(e.clientX);
    const onUp = () => setIsDragging(false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [isDragging, updateFromClientX]);

  // Subtle initial sweep when pair switches (disabled if reduced motion preferred)
  useEffect(() => {
    if (prefersReducedMotion) return;
    const t = window.setTimeout(() => setPosition(52), 40);
    return () => window.clearTimeout(t);
  }, [pair.id, prefersReducedMotion]);

  return (
    <div className="space-y-4">
      <div
        ref={containerRef}
        data-cursor="drag"
        onPointerDown={(e) => {
          setIsDragging(true);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (followPointerOnHover && e.pointerType === "mouse" && !isDragging) {
            updateFromClientX(e.clientX);
          }
        }}
        className="relative aspect-[16/9] w-full overflow-hidden border border-border-subtle bg-[#0B0B0D] select-none touch-pan-y cursor-ew-resize"
      >
        {/* Completed Final Frame (After) */}
        <Image
          src={pair.afterImage}
          alt={`${pair.title} — final VFX composite`}
          fill
          loading="eager"
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover object-center pointer-events-none"
        />

        {/* Original Production Plate (Before), revealed smoothly across clip-path */}
        <div
          className="absolute inset-0 will-change-[clip-path]"
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
          }}
        >
          <Image
            src={pair.beforeImage}
            alt={`${pair.title} — original camera plate`}
            fill
            loading="eager"
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="object-cover object-center pointer-events-none"
          />
        </div>

        {/* Crisp Crimson Split Wipe Line & Reticle Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-10 w-[2px] bg-crimson shadow-[0_0_20px_rgba(216,30,62,0.8)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-crimson bg-[#0B0B0D]/90 text-white shadow-[0_6px_22px_rgba(0,0,0,0.6)] backdrop-blur-xs">
            <MoveHorizontal className="h-4 w-4 text-crimson" />
          </div>
        </div>

        {/* Plate Labels */}
        <div className="pointer-events-none absolute left-2.5 top-2.5 sm:left-4 sm:top-4 z-10 flex max-w-[44%] items-center gap-1.5 sm:gap-2 bg-[#0B0B0D]/85 px-2 py-1 sm:px-3 sm:py-1.5 backdrop-blur-xs border border-white/15">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/70" />
          <span className="truncate font-mono text-[9px] sm:text-[11px] font-medium uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#F5F4F0]">
            {pair.beforeLabel ?? "Original Plate"}
          </span>
        </div>

        <div className="pointer-events-none absolute right-2.5 top-2.5 sm:right-4 sm:top-4 z-10 flex max-w-[44%] items-center gap-1.5 sm:gap-2 bg-crimson px-2 py-1 sm:px-3 sm:py-1.5 shadow-sm">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
          <span className="truncate font-mono text-[9px] sm:text-[11px] font-medium uppercase tracking-[0.12em] sm:tracking-[0.14em] text-white">
            {pair.afterLabel ?? "Final VFX"}
          </span>
        </div>

        {/* Bottom HUD Wipe Percentage & Screen Control */}
        <div className="pointer-events-none absolute bottom-3 left-4 right-4 z-10 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-[#F5F4F0]">
          <span className="bg-[#0B0B0D]/80 px-2.5 py-1 backdrop-blur-xs border border-white/10">
            Wipe · {Math.round(position)}% Plate / {100 - Math.round(position)}% Comp
          </span>
          <span className="hidden sm:inline bg-[#0B0B0D]/80 px-2.5 py-1 backdrop-blur-xs border border-white/10">
            Drag, Move, or Use Slider Keys
          </span>
        </div>

        <input
          type="range"
          min={2}
          max={98}
          step={0.5}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          onPointerDown={(e) => e.stopPropagation()}
          aria-label={`Reveal comparison for ${pair.title}`}
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:bottom-4 focus-visible:left-4 focus-visible:z-50"
        />
      </div>

      {/* Tactile Range Scrubber Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1 max-w-2xl">
          <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-text-heading">
            {pair.title}
          </h3>
          {pair.description ? (
            <p className="text-sm leading-relaxed text-text-body">
              {pair.description}
            </p>
          ) : null}
        </div>

        <div className="flex items-center gap-3 shrink-0 sm:w-60">
          <span className="meta-label text-text-muted">Plate</span>
          <input
            type="range"
            min={2}
            max={98}
            step={1}
            value={Math.round(position)}
            onChange={(e) => setPosition(Number(e.target.value))}
            aria-label={`Scrub ${pair.title} before and after comparison`}
            className="w-full accent-crimson cursor-pointer"
          />
          <span className="meta-label text-crimson">Comp</span>
        </div>
      </div>
    </div>
  );
}
