"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  HERO_BACKGROUND_VIDEO,
  OFFICIAL_SHOWREELS,
} from "@/lib/media";
import { useShowreel } from "@/components/media/ShowreelContext";
import { cn } from "@/lib/utils";

interface NetworkConnection {
  saveData?: boolean;
}

const emptySubscribe = () => () => {};

function getEmbedCapabilitySnapshot(): boolean {
  const nav = navigator as Navigator & { connection?: NetworkConnection };
  return !nav.connection?.saveData;
}

function getEmbedServerSnapshot(): boolean {
  return false;
}

function subscribeMobileQuery(callback: () => void): () => void {
  const mq = window.matchMedia("(max-width: 767px)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getMobileSnapshot(): boolean {
  return window.matchMedia("(max-width: 767px)").matches;
}

function getMobileServerSnapshot(): boolean {
  return false;
}

export function HeroSection() {
  const { openVideo } = useShowreel();
  const prefersReducedMotion = useReducedMotion();

  const videoRef = useRef<HTMLVideoElement>(null);

  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  const [videoReady, setVideoReady] = useState(false);

  const networkAllowsEmbed = useSyncExternalStore(
    emptySubscribe,
    getEmbedCapabilitySnapshot,
    getEmbedServerSnapshot
  );

  const isMobileViewport = useSyncExternalStore(
    subscribeMobileQuery,
    getMobileSnapshot,
    getMobileServerSnapshot
  );

  const mainShowreel =
    OFFICIAL_SHOWREELS.find((v) => v.id === "showreel-2022") ??
    OFFICIAL_SHOWREELS[0];
  const latestShowreel =
    OFFICIAL_SHOWREELS.find((v) => v.id === "showreel-2025") ?? mainShowreel;

  const showLiveVideo = networkAllowsEmbed && !prefersReducedMotion;

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !showLiveVideo) return;
    el.muted = muted;
    el.playsInline = true;
    if (!paused && el.paused) {
      void el.play().catch(() => {
        // Fallback still poster remains visible if browser strictly blocks autoplay
      });
    }
  }, [showLiveVideo, paused, muted, isMobileViewport]);

  const togglePlay = () => {
    const el = videoRef.current;
    const nextPaused = !paused;
    setPaused(nextPaused);
    if (!el) return;
    if (nextPaused) {
      el.pause();
    } else {
      void el.play().catch(() => {});
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (el) {
      el.muted = nextMuted;
    }
  };

  return (
    <section
      aria-label="DigiBricks VFX Studio Showreel Hero"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#09090B] text-[#F4F3EF] flex flex-col justify-end"
    >
      {/* Background Video & Static Poster Fallback Layer (non-interactive, zero provider chrome) */}
      <div className="pointer-events-none select-none absolute inset-0 overflow-hidden">
        <Image
          src={HERO_BACKGROUND_VIDEO.posterImage}
          alt={HERO_BACKGROUND_VIDEO.posterAlt}
          fill
          preload
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />

        {showLiveVideo ? (
          <video
            key={isMobileViewport ? "hero-mobile" : "hero-desktop"}
            ref={videoRef}
            data-hero-bg-video="true"
            autoPlay
            muted={muted}
            loop
            playsInline
            controls={false}
            disablePictureInPicture
            disableRemotePlayback
            controlsList="nodownload noplaybackrate noremoteplayback"
            aria-hidden="true"
            tabIndex={-1}
            preload="metadata"
            poster={HERO_BACKGROUND_VIDEO.posterImage}
            onLoadedData={() => setVideoReady(true)}
            onCanPlay={() => setVideoReady(true)}
            className={cn(
              "pointer-events-none select-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700",
              videoReady ? "opacity-95" : "opacity-0"
            )}
          >
            {isMobileViewport && HERO_BACKGROUND_VIDEO.mobileMp4Url ? (
              <source
                src={HERO_BACKGROUND_VIDEO.mobileMp4Url}
                type="video/mp4"
              />
            ) : (
              <>
                {HERO_BACKGROUND_VIDEO.webmUrl ? (
                  <source
                    src={HERO_BACKGROUND_VIDEO.webmUrl}
                    type="video/webm"
                  />
                ) : null}
                {HERO_BACKGROUND_VIDEO.mp4Url ? (
                  <source
                    src={HERO_BACKGROUND_VIDEO.mp4Url}
                    type="video/mp4"
                  />
                ) : null}
              </>
            )}
          </video>
        ) : null}

        {/* Lightened cinema scrims keeping showreel bright while preserving contrast */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-[#09090B]/15 to-[#09090B]/35" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#09090B]/65 via-[#09090B]/15 to-transparent" />
      </div>

      {/* Editorial Foreground */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-8 pt-28 sm:px-6 sm:pb-12 lg:px-10 lg:pb-14">
        <div className="max-w-4xl">
          <h1 className="text-hero text-[#F4F3EF]">
            Cinema illusion,
            <br />
            <span className="text-crimson">forged in Kerala.</span>
          </h1>

          <p className="mt-5 max-w-[54ch] text-base sm:text-lg leading-relaxed text-[#D4D4DC]">
            Visual effects, CGI, and studio-embedded VFX mentorship crafted in Kochi across Malayalam, Tamil, Hindi, and Kannada cinema since 2009.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              data-primary-action="true"
              onClick={() => openVideo(mainShowreel)}
              className="inline-flex h-12 items-center gap-2.5 bg-crimson px-7 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-crimson-deep cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>Watch Showreel</span>
            </button>

            <Link
              href="/academy"
              className="inline-flex h-12 items-center gap-2 border border-white/35 bg-black/30 px-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F4F3EF] transition-colors hover:border-white hover:bg-black/50"
            >
              <span>VFX Academy</span>
              <ArrowUpRight className="h-4 w-4 text-crimson" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => openVideo(latestShowreel)}
              className="inline-flex h-12 items-center gap-1.5 px-2 text-[13px] font-medium uppercase tracking-[0.14em] text-[#D4D4DC] editorial-link hover:text-white transition-colors cursor-pointer"
            >
              <span>2025 Reel</span>
            </button>
          </div>
        </div>

        {/* Bottom Cinema Rule: Metadata + Custom Background Video Controls */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 meta-label text-[#B4B4BC]">
            <span>Kochi, Kerala · Est. 2009</span>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <span>2× Kerala State Award · Love (2020) &amp; Vazhakku (2022)</span>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            {showLiveVideo ? (
              <>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={paused ? "Play background showreel" : "Pause background showreel"}
                  className="inline-flex h-9 items-center gap-1.5 border border-white/25 bg-black/40 px-3 meta-label text-[#F4F3EF] hover:border-white/60 transition-colors cursor-pointer"
                >
                  {paused ? (
                    <Play className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                  ) : (
                    <Pause className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                  )}
                  <span>{paused ? "Play" : "Pause"}</span>
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={muted ? "Unmute background showreel" : "Mute background showreel"}
                  className="inline-flex h-9 items-center gap-1.5 border border-white/25 bg-black/40 px-3 meta-label text-[#F4F3EF] hover:border-white/60 transition-colors cursor-pointer"
                >
                  {muted ? (
                    <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                  )}
                  <span>{muted ? "Muted" : "Sound"}</span>
                </button>
              </>
            ) : (
              <span className="meta-label text-[#A1A1AA]">
                Static Frame Active
              </span>
            )}

            <a
              href="#featured-works"
              className="inline-flex h-9 items-center gap-2 pl-2 meta-label text-[#D4D4DC] hover:text-white transition-colors"
            >
              <span>Scroll</span>
              <ArrowDown className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
