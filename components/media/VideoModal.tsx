"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { ExternalLink, X } from "lucide-react";
import {
  getVimeoEmbedUrl,
  getYouTubeEmbedUrl,
  type VideoAsset,
} from "@/lib/media";

const MuxPlayer = dynamic(() => import("@mux/mux-player-react"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#09090B] text-sm text-[#A1A1AA]">
      Loading stream player…
    </div>
  ),
});

interface VideoModalProps {
  video: VideoAsset | null;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!video) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frameId = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(frameId);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/95 p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-5xl bg-[#131316] border border-[#26262B] overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#26262B]">
          <div className="min-w-0">
            <h2
              id="video-modal-title"
              className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#F4F3EF] truncate"
            >
              {video.title}
            </h2>
            {video.subtitle ? (
              <p className="text-xs text-[#A1A1AA] truncate mt-0.5">{video.subtitle}</p>
            ) : null}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {video.externalUrl ? (
              <a
                href={video.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 px-3 meta-label text-[#B4B4BC] hover:text-white border border-[#26262B] transition-colors"
              >
                <span>Source</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close video player"
              className="inline-flex h-9 w-9 items-center justify-center border border-[#26262B] text-[#F4F3EF] hover:bg-crimson hover:border-crimson transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative w-full aspect-video bg-black">
          {video.provider === "youtube" ? (
            <iframe
              src={getYouTubeEmbedUrl(video.sourceId, true)}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          ) : video.provider === "vimeo" ? (
            <iframe
              src={getVimeoEmbedUrl(video.sourceId, true)}
              title={video.title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          ) : video.provider === "mux" ? (
            <MuxPlayer
              playbackId={video.sourceId}
              metadata={{ video_title: video.title }}
              streamType="on-demand"
              autoPlay="muted"
              className="h-full w-full"
            />
          ) : (
            <video
              src={video.sourceId}
              poster={video.thumbnail}
              controls
              autoPlay
              playsInline
              className="h-full w-full object-contain"
            />
          )}
        </div>
      </div>
    </div>
  );
}
