"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { AWARDS } from "@/content/awards";
import { MaskedTextReveal } from "@/components/motion/CinematicText";
import { Reveal } from "./Reveal";

/**
 * ACT 06 — THE RECOGNITION: Verified Kerala State Film Awards showcase
 * with authentic stage ceremony photos and progressive archive expansion.
 */
export function AwardsSection() {
  const [showGallery, setShowGallery] = useState(false);
  const latestAward = AWARDS[0];
  const inauguralAward = AWARDS[1];

  const allExtraPhotos = AWARDS.flatMap((award) =>
    award.galleryImages.map((img) => ({
      ...img,
      awardTitle: `${award.filmTitle} (${award.awardYear})`,
    }))
  );

  return (
    <section
      id="awards"
      aria-label="Act 06 — Kerala State Film Award Recognition"
      className="scroll-mt-[84px] border-t border-border-subtle bg-bg-secondary text-text-body py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0 lg:items-start">
          {/* Left: Official Recognition Copy & Dual Award Ledger */}
          <div className="lg:col-span-6 lg:pr-14 space-y-8">
            <div className="space-y-4">
              <MaskedTextReveal>
                <p className="meta-label text-crimson-text mb-3">
                  Act 06 · Two-Time State Honours
                </p>
                <h2 className="text-section-title text-text-heading">
                  Excellence, recognized.
                </h2>
              </MaskedTextReveal>
              <p className="max-w-[54ch] text-base sm:text-[17px] leading-relaxed text-text-body">
                Honoured twice with the{" "}
                <strong className="font-semibold text-text-heading">
                  Kerala State Film Award for Best Visual Effects
                </strong>{" "}
                — for <span className="font-medium text-text-heading">Love (2020)</span>{" "}
                and <span className="font-medium text-text-heading">Vazhakku (2022)</span>{" "}
                — recognizing invisible artistry crafted in Kochi.
              </p>
            </div>

            <div className="divide-y divide-border-subtle border-y border-border-subtle">
              {[latestAward, inauguralAward].filter(Boolean).map((award) => (
                <div key={award.id} className="py-5 space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="meta-label text-crimson-text">
                      {award.ceremony}
                    </span>
                    <span className="meta-label text-text-muted tabular-nums">
                      Award Year {award.awardYear}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <Link
                      href={`/work/${award.filmSlug}`}
                      data-cursor="view"
                      className="font-display text-3xl sm:text-4xl font-bold uppercase text-text-heading hover:text-crimson transition-colors"
                    >
                      {award.filmTitle}
                    </Link>
                    <span className="text-xs font-medium text-text-muted">
                      {award.category}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-text-body">
                    {award.recipientsCited}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setShowGallery((prev) => !prev)}
                aria-expanded={showGallery}
                className="inline-flex h-12 items-center gap-2 bg-crimson px-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-crimson-deep cursor-pointer"
              >
                <span>
                  {showGallery
                    ? "Hide Ceremony Photos"
                    : "Explore Ceremony Gallery"}
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${showGallery ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              <Link
                href="/about#recognition"
                className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-text-heading editorial-link hover:text-crimson transition-colors"
              >
                <span>Full Citations &amp; Press Records</span>
                <ArrowRight className="h-4 w-4 text-crimson" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right: Authentic Ceremony Photography */}
          <Reveal
            variant="curtain"
            delay={0.08}
            className="lg:col-span-6 lg:border-l lg:border-border-subtle lg:pl-14 space-y-6"
          >
            <div className="border border-border-subtle bg-bg-card">
              <div className="relative aspect-[3/2] w-full overflow-hidden">
                <Image
                  src={latestAward.ceremonyImage}
                  alt={latestAward.ceremonyImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-border-subtle px-4 py-3">
                <span className="meta-label text-text-heading">
                  Anish Dayanandan &amp; Sumesh Gopal · 53rd State Awards
                </span>
                <span className="meta-label text-crimson-text">
                  Vazhakku (2022)
                </span>
              </div>
            </div>

            {inauguralAward ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center border border-border-subtle bg-bg-card p-3">
                <div className="sm:col-span-6 relative aspect-[3/2] w-full overflow-hidden border border-border-subtle">
                  <Image
                    src={inauguralAward.ceremonyImage}
                    alt={inauguralAward.ceremonyImageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 24vw"
                    className="object-cover"
                  />
                </div>
                <div className="sm:col-span-6 space-y-2 px-2">
                  <p className="meta-label text-crimson-text">
                    {inauguralAward.ceremony}
                  </p>
                  <h3 className="font-display text-2xl font-bold uppercase text-text-heading">
                    {inauguralAward.filmTitle} ({inauguralAward.awardYear})
                  </h3>
                  <p className="text-xs leading-relaxed text-text-body">
                    Inaugural Kerala State Film Award earned for invisible locked-room architectural VFX.
                  </p>
                </div>
              </div>
            ) : null}
          </Reveal>
        </div>

        {/* Progressive Disclosure Ceremony Photo Archive */}
        {showGallery ? (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 border-t border-border-subtle pt-10">
            {allExtraPhotos.map((photo) => (
              <figure
                key={photo.src}
                className="border border-border-subtle bg-bg-card"
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="border-t border-border-subtle px-4 py-3 space-y-1">
                  <span className="meta-label text-crimson-text block">
                    {photo.awardTitle}
                  </span>
                  <span className="text-xs text-text-body block">
                    {photo.caption}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
