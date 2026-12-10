"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useReducedMotion } from "motion/react";
import { HERO_BACKGROUND_VIDEO, OFFICIAL_SHOWREELS } from "@/lib/media";
import { useShowreel } from "@/components/media/ShowreelContext";
import { FrameButton } from "@/components/ui/evil-buttons/FrameButton";
import { MaskedTextReveal } from "@/components/motion/CinematicText";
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

/**
 * ACT 01 — THE HOOK: Full-viewport showreel hero with masked typography,
 * Evil Buttons corner-reticle CTAs, and native video playback controls.
 */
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
      aria-label="Act 01 — DigiBricks Showreel Hook"
      data-surface="dark"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#0B0B0D] text-[#F5F4F0] flex flex-col justify-end"
    >
      {/* Background Showreel Video & Poster Layer */}
      <div className="pointer-events-none select-none absolute inset-0 overflow-hidden">
        <Image
          src={HERO_BACKGROUND_VIDEO.posterImage}
          alt={HERO_BACKGROUND_VIDEO.posterAlt}
          fill
          preload
          sizes="100vw"
          className="object-cover object-center opacity-90 scale-[1.01]"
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
            preload="auto"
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

        {/* Balanced cinema atmospheric gradients: rich contrast without drowning footage */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/90 via-[#0B0B0D]/25 to-[#0B0B0D]/40" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0B0D]/75 via-[#0B0B0D]/20 to-transparent" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-crimson/15 blur-[120px]" />
      </div>

      {/* Editorial Foreground */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-8 pt-28 sm:px-6 sm:pb-12 lg:px-10 lg:pb-14">
        <div className="max-w-4xl">
          <MaskedTextReveal immediate delay={0.04}>
            <p className="meta-label text-[#F0445E] mb-4 flex items-center gap-3">
              <span className="h-[1px] w-7 bg-crimson" aria-hidden="true" />
              <span>Act 01 · DigiBricks VFX · Kochi, Est. 2009</span>
            </p>
          </MaskedTextReveal>

          <h1 className="text-hero text-[#F5F4F0]">
            <MaskedTextReveal immediate delay={0.08}>
              <span>Making the</span>
            </MaskedTextReveal>
            <MaskedTextReveal immediate delay={0.14}>
              <span className="text-crimson">impossible</span>{" "}
              <span>believable.</span>
            </MaskedTextReveal>
          </h1>

          <MaskedTextReveal immediate delay={0.2}>
            <p className="mt-5 max-w-[48ch] text-base sm:text-lg leading-relaxed text-[#D6D6DF]">
              Visual effects, CGI, and on-set supervision forged in Kerala across Indian theatrical cinema.
            </p>
          </MaskedTextReveal>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <FrameButton
              variant="crimson"
              glow
              data-cursor="play"
              data-primary-action="true"
              onClick={() => openVideo(mainShowreel)}
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>Watch Showreel</span>
            </FrameButton>

            <FrameButton
              as="link"
              href="/work"
              variant="outline"
            >
              <span>Explore Our Work</span>
              <ArrowUpRight className="h-4 w-4 text-crimson" aria-hidden="true" />
            </FrameButton>
          </div>
        </div>

        {/* Bottom Telemetry Rule: Credentials + Custom Video Playback Controls */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 meta-label text-[#C4C4CE]">
            <span>2× Kerala State Film Award · Best VFX</span>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <span>125+ Film, Brand &amp; Immersive Credits</span>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            {showLiveVideo ? (
              <>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={paused ? "Play background showreel" : "Pause background showreel"}
                  className="inline-flex h-9 items-center gap-1.5 border border-white/25 bg-black/45 px-3 meta-label text-[#F5F4F0] hover:border-white/60 transition-colors cursor-pointer"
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
                  className="inline-flex h-9 items-center gap-1.5 border border-white/25 bg-black/45 px-3 meta-label text-[#F5F4F0] hover:border-white/60 transition-colors cursor-pointer"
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
              href="#proof-stack"
              className="inline-flex h-9 items-center gap-2 pl-2 meta-label text-[#D6D6DF] hover:text-white transition-colors"
            >
              <span>Scroll</span>
              <ArrowDown className="h-3.5 w-3.5 text-crimson animate-bounce motion-reduce:animate-none" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
