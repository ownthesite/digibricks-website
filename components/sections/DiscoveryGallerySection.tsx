"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECTS, getPortfolioStats, type ProjectItem } from "@/content/projects";
import { PosterCard } from "@/components/portfolio/PosterCard";
import { MaskedTextReveal } from "@/components/motion/CinematicText";
import { cn } from "@/lib/utils";

type CollectionKey = "recent" | "pan-indian" | "landmarks";

const COLLECTIONS: {
  key: CollectionKey;
  label: string;
  ids: string[];
}[] = [
  {
    key: "recent",
    label: "2024–2026 Slate",
    ids: [
      "mollywood-times",
      "dies-irae",
      "khalifa",
      "athimanoharam",
      "alappuzha-gymkhana",
      "many-many-happy-returns",
      "anomie",
      "pani",
    ],
  },
  {
    key: "pan-indian",
    label: "Pan-Indian & Action",
    ids: [
      "raayan",
      "maari-2",
      "lucifer",
      "bheeshma-parvam",
      "marakkar",
      "pathonpatham-noottandu",
      "turbo",
      "kannur-squad",
    ],
  },
  {
    key: "landmarks",
    label: "Studio Milestones",
    ids: [
      "2018-everyone-is-a-hero",
      "vazhakku",
      "love",
      "thallumaala",
      "bramayugam",
      "minnal-murali",
      "iyobinte-pusthakam",
      "amen",
    ],
  },
];

/**
 * ACT 03 — THE DISCOVERY: Curated horizontal filmstrip explorer with collection filters
 * leading seamlessly into the full /work archive without cluttering posters with walls of text.
 */
export function DiscoveryGallerySection() {
  const [activeCollection, setActiveCollection] = useState<CollectionKey>("recent");
  const railRef = useRef<HTMLDivElement>(null);
  const stats = getPortfolioStats();

  const currentSet =
    COLLECTIONS.find((c) => c.key === activeCollection) ?? COLLECTIONS[0];

  const displayFilms = currentSet.ids
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is ProjectItem => Boolean(p));

  const scrollRail = (direction: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * Math.max(320, el.clientWidth * 0.65),
      behavior: "smooth",
    });
  };

  return (
    <section
      id="discovery"
      aria-label="Act 03 — Filmography Discovery"
      className="scroll-mt-[84px] border-t border-border-subtle bg-bg-secondary py-20 sm:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end pb-10 border-b border-border-subtle">
          <div className="lg:col-span-6">
            <MaskedTextReveal>
              <p className="meta-label text-crimson-text mb-3">
                Act 03 · Progressive Discovery
              </p>
              <h2 className="text-section-title text-text-heading">
                Every frame has a story.
              </h2>
            </MaskedTextReveal>
          </div>

          <div className="lg:col-span-6 flex flex-col sm:flex-row sm:items-center lg:justify-end gap-4">
            <div
              role="tablist"
              aria-label="Filter curated film collections"
              className="flex flex-wrap gap-2"
            >
              {COLLECTIONS.map((col) => {
                const active = col.key === activeCollection;
                return (
                  <button
                    key={col.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveCollection(col.key);
                      if (railRef.current) railRef.current.scrollTo({ left: 0, behavior: "smooth" });
                    }}
                    className={cn(
                      "px-4 py-2 border meta-label transition-colors cursor-pointer",
                      active
                        ? "border-crimson bg-crimson text-white"
                        : "border-border-subtle bg-bg-card text-text-body hover:border-text-heading hover:text-text-heading"
                    )}
                  >
                    {col.label}
                  </button>
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                aria-label="Scroll films left"
                className="inline-flex h-9 w-9 items-center justify-center border border-border-subtle bg-bg-card text-text-heading hover:border-crimson hover:text-crimson transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                aria-label="Scroll films right"
                className="inline-flex h-9 w-9 items-center justify-center border border-border-subtle bg-bg-card text-text-heading hover:border-crimson hover:text-crimson transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Interactive Poster Strip */}
        <div
          ref={railRef}
          data-cursor="drag"
          className="mt-10 flex gap-5 sm:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar"
        >
          {displayFilms.map((project, idx) => (
            <div
              key={project.id}
              className="w-[62vw] sm:w-[240px] lg:w-[270px] shrink-0 snap-start"
            >
              <PosterCard
                project={project}
                priority={idx < 3}
                tone="theme"
              />
            </div>
          ))}
        </div>

        {/* Archive Entry Link */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-t border-border-subtle pt-7">
          <p className="text-sm text-text-muted">
            Spanning {stats.featureFilmsCount} documented feature films, plus commercials and VR attractions ({stats.archiveSpan}).
          </p>
          <Link
            href="/work"
            className="inline-flex items-center gap-2.5 bg-text-heading px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-bg-primary hover:bg-crimson hover:text-white transition-colors self-start sm:self-auto"
          >
            <span>Explore Full Archive ({stats.totalCredits} Projects)</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
