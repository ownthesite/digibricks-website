"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Play, Sparkles } from "lucide-react";
import { OFFICIAL_SHOWREELS } from "@/lib/media";
import { VERIFIED_BREAKDOWNS } from "@/content/breakdowns";
import { VfxBreakdownSlider } from "@/components/media/VfxBreakdownSlider";
import { useShowreel } from "@/components/media/ShowreelContext";
import { ChromaBlurTransition } from "@/components/ui/podie/ChromaBlurTransition";
import { MaskedTextReveal } from "@/components/motion/CinematicText";
import { cn } from "@/lib/utils";

/**
 * ACT 04 — THE MAGIC: Signature "THE FRAME REVEAL" before/after VFX plate comparator
 * paired with ChromaBlurTransition (PODIE MIT) and official studio screening reels.
 */
export function BreakdownsSection() {
  const [selectedBreakdownIdx, setSelectedBreakdownIdx] = useState(0);
  const [hoverFollow, setHoverFollow] = useState(true);
  const { openVideo } = useShowreel();

  const activePair =
    VERIFIED_BREAKDOWNS[selectedBreakdownIdx] ?? VERIFIED_BREAKDOWNS[0];

  return (
    <section
      id="breakdowns"
      aria-label="Act 04 — VFX Frame Reveal and Showreels"
      data-surface="dark"
      className="scroll-mt-[84px] border-t border-white/10 bg-[#0B0B0D] text-[#F5F4F0] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Act Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end pb-10 border-b border-white/15">
          <div className="lg:col-span-7">
            <MaskedTextReveal>
              <p className="meta-label text-[#F0445E] mb-3 flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Act 04 · Signature Interaction — The Frame Reveal</span>
              </p>
              <h2 className="text-section-title text-[#F5F4F0]">
                From reality to imagination.
              </h2>
            </MaskedTextReveal>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4 lg:items-end">
            <p className="text-sm sm:text-base leading-relaxed text-[#B8B8C2] lg:text-right max-w-[46ch]">
              Move across or drag the frame to peel back DigiBricks&apos; invisible compositing and 3D set extensions from original raw plates.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {VERIFIED_BREAKDOWNS.map((item, idx) => {
                const active = idx === selectedBreakdownIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedBreakdownIdx(idx)}
                    className={cn(
                      "px-3.5 py-2 border meta-label transition-colors cursor-pointer",
                      active
                        ? "border-crimson bg-crimson text-white"
                        : "border-white/20 bg-white/5 text-[#C4C4CE] hover:border-white/50 hover:text-white"
                    )}
                  >
                    {String(idx + 1).padStart(2, "0")} · {item.filmTitle}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setHoverFollow((prev) => !prev)}
                className="px-3 py-2 border border-white/15 text-[11px] font-mono uppercase tracking-[0.14em] text-[#B8B8C2] hover:border-white/40 hover:text-white transition-colors cursor-pointer"
              >
                {hoverFollow ? "Hover Wipe: On" : "Drag Mode"}
              </button>
            </div>
          </div>
        </div>

        {/* THE FRAME REVEAL Comparator with Chromatic Transition */}
        <div className="mt-10 dark">
          <ChromaBlurTransition transitionKey={activePair.id}>
            <div className="bg-[#131317] border border-white/10 p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
                <span className="meta-label text-[#F0445E]">
                  {activePair.filmTitle} ({activePair.releaseYear}) · {activePair.technique}
                </span>
                <Link
                  href={`/work/${activePair.filmSlug}`}
                  className="inline-flex items-center gap-1.5 meta-label text-[#F5F4F0] hover:text-[#F0445E] transition-colors"
                >
                  <span>Inspect Film Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
              <VfxBreakdownSlider
                pair={activePair}
                followPointerOnHover={hoverFollow}
              />
            </div>
          </ChromaBlurTransition>
        </div>

        {/* Compact Official Screening Reels Index */}
        <div className="mt-16 pt-10 border-t border-white/15">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between mb-6">
            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[#F5F4F0]">
              Official Screening Reels &amp; Shot Breakdowns
            </h3>
            <span className="meta-label text-[#848490]">
              Click any reel to open studio cinema player
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {OFFICIAL_SHOWREELS.map((reel, idx) => (
              <button
                key={reel.id}
                type="button"
                data-cursor="play"
                onClick={() => openVideo(reel)}
                className="group border border-white/15 bg-[#131317] p-4 text-left transition-colors hover:border-crimson cursor-pointer flex flex-col justify-between gap-5"
              >
                <div className="flex items-center justify-between meta-label">
                  <span className="text-[#F0445E]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[#848490]">
                    {reel.year}
                    {reel.duration ? ` · ${reel.duration}` : ""}
                  </span>
                </div>

                <div>
                  <p className="font-display text-xl font-bold uppercase leading-tight text-[#F5F4F0] group-hover:text-crimson transition-colors">
                    {reel.title}
                  </p>
                  <p className="mt-1.5 text-xs text-[#848490] line-clamp-2">
                    {reel.subtitle}
                  </p>
                </div>

                <span className="inline-flex items-center gap-2 meta-label text-[#F5F4F0]">
                  <span className="inline-flex h-6 w-6 items-center justify-center bg-crimson text-white">
                    <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                  </span>
                  <span>Play Reel</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
