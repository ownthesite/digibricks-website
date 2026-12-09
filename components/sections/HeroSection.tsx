"use client";

import { useCallback, useMemo, useRef, useState, useSyncExternalStore } from "react";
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
  getYouTubeBackgroundEmbedUrl,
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

export function HeroSection() {
  const { openVideo } = useShowreel();
  const prefersReducedMotion = useReducedMotion();

  const videoRef = useRef<HTMLVideoElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const networkAllowsEmbed = useSyncExternalStore(
    emptySubscribe,
    getEmbedCapabilitySnapshot,
    getEmbedServerSnapshot
  );

  const hasNativeStream = Boolean(
    HERO_BACKGROUND_VIDEO.mp4Url || HERO_BACKGROUND_VIDEO.webmUrl
  );

  const mainShowreel =
    OFFICIAL_SHOWREELS.find((v) => v.id === "showreel-2022") ??
    OFFICIAL_SHOWREELS[0];
  const latestShowreel =
    OFFICIAL_SHOWREELS.find((v) => v.id === "showreel-2025") ?? mainShowreel;

  const youtubeBgUrl = useMemo(
    () =>
      getYouTubeBackgroundEmbedUrl(HERO_BACKGROUND_VIDEO.youtubeFallbackId),
    []
  );

  const sendYouTubeCommand = useCallback((func: string) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({ event: "command", func, args: [] }),
      "*"
    );
  }, []);

  const togglePlay = () => {
    const nextPaused = !paused;
    setPaused(nextPaused);
    if (hasNativeStream && videoRef.current) {
      if (nextPaused) {
        videoRef.current.pause();
      } else {
        void videoRef.current.play();
      }
    } else {
      sendYouTubeCommand(nextPaused ? "pauseVideo" : "playVideo");
    }
  };

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (hasNativeStream && videoRef.current) {
      videoRef.current.muted = nextMuted;
    } else {
      sendYouTubeCommand(nextMuted ? "mute" : "unMute");
    }
  };

  const showLiveVideo = networkAllowsEmbed && !prefersReducedMotion;

  return (
    <section
      aria-label="DigiBricks VFX Studio Showreel Hero"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#09090B] text-[#F4F3EF] flex flex-col justify-end"
    >
      {/* Static high-res showreel poster fallback (immediate LCP & reduced-motion frame) */}
      <div className="absolute inset-0">
        <Image
          src={HERO_BACKGROUND_VIDEO.posterImage}
          alt={HERO_BACKGROUND_VIDEO.posterAlt}
          fill
          preload
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />

        {/* Native MP4/WebM background loop when client media is configured */}
        {showLiveVideo && hasNativeStream ? (
          <video
            ref={videoRef}
            autoPlay
            muted={muted}
            loop
            playsInline
            preload="metadata"
            poster={HERO_BACKGROUND_VIDEO.posterImage}
            onCanPlay={() => setVideoReady(true)}
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
              videoReady ? "opacity-95" : "opacity-0"
            )}
          >
            {HERO_BACKGROUND_VIDEO.webmUrl ? (
              <source src={HERO_BACKGROUND_VIDEO.webmUrl} type="video/webm" />
            ) : null}
            {HERO_BACKGROUND_VIDEO.mp4Url ? (
              <source src={HERO_BACKGROUND_VIDEO.mp4Url} type="video/mp4" />
            ) : null}
          </video>
        ) : null}

        {/* Official DigiBricks YouTube ShowReel muted background canvas */}
        {showLiveVideo && !hasNativeStream ? (
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-1000",
              videoReady ? "opacity-95" : "opacity-0"
            )}
          >
            <iframe
              ref={iframeRef}
              src={youtubeBgUrl}
              title="DigiBricks Official VFX Showreel Background"
              allow="autoplay; encrypted-media"
              tabIndex={-1}
              onLoad={() => setVideoReady(true)}
              className="absolute left-1/2 top-1/2 h-[56.25vw] min-h-[115%] w-[177.78vh] min-w-[115%] -translate-x-1/2 -translate-y-1/2 border-0"
            />
          </div>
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

        {/* Bottom Cinema Rule: Metadata + Background Video Controls */}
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
