"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import type { VideoAsset } from "@/lib/media";
import { useShowreel } from "./ShowreelContext";
import { cn } from "@/lib/utils";

interface ShowreelPlayerProps {
  video: VideoAsset;
  className?: string;
  aspect?: "video" | "wide";
}

export function ShowreelPlayer({
  video,
  className,
  aspect = "video",
}: ShowreelPlayerProps) {
  const { openVideo } = useShowreel();

  return (
    <button
      type="button"
      data-cursor="play"
      onClick={() => openVideo(video)}
      className={cn(
        "group relative w-full overflow-hidden border border-border-subtle bg-[#0B0B0D] text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-crimson",
        aspect === "video" ? "aspect-video" : "aspect-[21/9]",
        className
      )}
      aria-label={`Play ${video.title}`}
    >
      <Image
        src={video.thumbnail}
        alt={video.thumbnailAlt}
        fill
        sizes="(max-width: 768px) 100vw, 65vw"
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/25 to-transparent transition-opacity group-hover:from-[#09090B]/80" />

      {/* Center Play Cue */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="inline-flex h-16 w-16 items-center justify-center border border-white/40 bg-black/55 text-white transition-all duration-300 group-hover:border-crimson group-hover:bg-crimson">
          <Play className="h-5 w-5 translate-x-0.5 fill-current" aria-hidden="true" />
        </span>
      </div>

      {/* Bottom Caption */}
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="meta-label text-[#F0445E] mb-1.5">
            {video.year ? `${video.year} · ` : ""}
            {video.provider === "youtube" ? "Official DigiBricks Reel" : "Studio Reel"}
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[#F4F3EF] truncate">
            {video.title}
          </h3>
          {video.subtitle ? (
            <p className="mt-1 text-xs sm:text-sm text-[#B4B4BC] line-clamp-1">
              {video.subtitle}
            </p>
          ) : null}
        </div>
        {video.duration ? (
          <span className="shrink-0 border border-white/20 bg-black/70 px-2.5 py-1 meta-label text-[#F4F3EF]">
            {video.duration}
          </span>
        ) : null}
      </div>
    </button>
  );
}
