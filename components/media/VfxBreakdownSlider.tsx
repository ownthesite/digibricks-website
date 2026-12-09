"use client";

import { useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

export interface BreakdownComparisonPair {
  id: string;
  title: string;
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  description?: string;
}

export function VfxBreakdownSlider({
  pair,
}: {
  pair: BreakdownComparisonPair;
}) {
  const [position, setPosition] = useState(50);

  return (
    <div className="border border-border-subtle bg-bg-card overflow-hidden">
      <div className="relative aspect-video w-full select-none overflow-hidden bg-black">
        <Image
          src={pair.afterImage}
          alt={`${pair.title} — final composite`}
          fill
          sizes="(max-width: 1024px) 100vw, 80vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={pair.beforeImage}
            alt={`${pair.title} — original plate`}
            fill
            sizes="(max-width: 1024px) 100vw, 80vw"
            className="object-cover"
          />
        </div>

        <div
          className="pointer-events-none absolute inset-y-0 w-[1px] bg-crimson"
          style={{ left: `${position}%` }}
        >
          <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center bg-crimson text-white">
            <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        <input
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Compare ${pair.beforeLabel ?? "Original Plate"} and ${pair.afterLabel ?? "Final Comp"} for ${pair.title}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />

        <span className="pointer-events-none absolute left-3 top-3 bg-black/80 px-2.5 py-1 meta-label text-white">
          {pair.beforeLabel ?? "Original Plate"}
        </span>
        <span className="pointer-events-none absolute right-3 top-3 bg-crimson px-2.5 py-1 meta-label text-white">
          {pair.afterLabel ?? "Final Comp"}
        </span>
      </div>

      <div className="border-t border-border-subtle p-4 sm:p-5">
        <h3 className="font-display text-2xl font-bold uppercase text-text-heading">
          {pair.title}
        </h3>
        {pair.description ? (
          <p className="mt-1 text-sm text-text-body">{pair.description}</p>
        ) : null}
      </div>
    </div>
  );
}
