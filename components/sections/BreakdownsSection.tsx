"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { OFFICIAL_SHOWREELS } from "@/lib/media";
import { ShowreelPlayer } from "@/components/media/ShowreelPlayer";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

export function BreakdownsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeVideo = OFFICIAL_SHOWREELS[activeIndex] ?? OFFICIAL_SHOWREELS[0];

  return (
    <section
      id="breakdowns"
      className="border-t border-[#26262B] bg-[#09090B] text-[#F4F3EF] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end pb-12 border-b border-[#26262B]">
            <div className="lg:col-span-7">
              <h2 className="text-section-title text-[#F4F3EF]">
                Official showreels &amp; shot breakdowns.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base leading-relaxed text-[#B4B4BC]">
                Select any reel from the screening index to preview the frame and launch DigiBricks&apos; official cinema player.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Active Screening Frame */}
          <div className="lg:col-span-7">
            <ShowreelPlayer video={activeVideo} />
          </div>

          {/* Hairline-Ruled Reel Directory */}
          <div className="lg:col-span-5 divide-y divide-[#26262B] border-y border-[#26262B]">
            {OFFICIAL_SHOWREELS.map((video, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "w-full text-left py-4 px-3 -mx-3 flex items-start justify-between gap-4 transition-colors cursor-pointer",
                    isSelected
                      ? "bg-[#131316] text-[#F4F3EF]"
                      : "text-[#B4B4BC] hover:text-[#F4F3EF]"
                  )}
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-3 meta-label">
                      <span className={isSelected ? "text-[#F0445E]" : "text-[#84848E]"}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {video.year ? <span>{video.year}</span> : null}
                      {video.duration ? <span>· {video.duration}</span> : null}
                    </div>
                    <p
                      className={cn(
                        "font-display text-2xl sm:text-3xl font-bold uppercase leading-none tracking-wide",
                        isSelected ? "text-[#F4F3EF]" : "text-[#D4D4DC]"
                      )}
                    >
                      {video.title}
                    </p>
                    {video.subtitle ? (
                      <p className="text-xs text-[#84848E] line-clamp-1">
                        {video.subtitle}
                      </p>
                    ) : null}
                  </div>

                  <span
                    className={cn(
                      "mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center border transition-colors",
                      isSelected
                        ? "border-crimson bg-crimson text-white"
                        : "border-[#26262B] text-[#84848E]"
                    )}
                    aria-hidden="true"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
