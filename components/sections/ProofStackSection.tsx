"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { PROJECTS, getPortfolioStats, type ProjectItem } from "@/content/projects";
import { MaskedTextReveal } from "@/components/motion/CinematicText";

const SIGNATURE_PROJECT_IDS = [
  "vazhakku",
  "love",
  "2018-everyone-is-a-hero",
  "thallumaala",
  "bramayugam",
];

function buildCardKeyframes(index: number, totalCards: number) {
  const steps: number[] = [];
  const yValues: number[] = [];
  const scaleValues: number[] = [];
  const numTransitions = Math.max(totalCards - 1, 1);

  for (let step = 0; step <= numTransitions; step++) {
    const progress = step / numTransitions;
    steps.push(progress);

    if (step < index) {
      yValues.push(920);
      scaleValues.push(1);
    } else if (step === index) {
      yValues.push(0);
      scaleValues.push(1);
    } else {
      const stackDepth = step - index;
      yValues.push(-stackDepth * 22);
      scaleValues.push(Math.max(0.86, 1 - stackDepth * 0.04));
    }
  }

  if (index === 0) {
    return { steps, y: yValues, scale: scaleValues };
  }

  const entryStart = Math.max(0, (index - 0.9) / numTransitions);
  const entryEnd = index / numTransitions;
  const fullSteps: number[] = [];
  const fullY: number[] = [];
  const fullScale: number[] = [];

  for (let i = 0; i < steps.length; i++) {
    if (steps[i] < entryStart) {
      fullSteps.push(steps[i]);
      fullY.push(920);
      fullScale.push(1);
    }
  }

  fullSteps.push(entryStart);
  fullY.push(920);
  fullScale.push(1);

  for (let i = 0; i < steps.length; i++) {
    if (steps[i] >= entryEnd) {
      fullSteps.push(steps[i]);
      fullY.push(yValues[i]);
      fullScale.push(scaleValues[i]);
    }
  }

  return { steps: fullSteps, y: fullY, scale: fullScale };
}

function ProofDeckCard({
  project,
  index,
  totalCards,
  smoothProgress,
}: {
  project: ProjectItem;
  index: number;
  totalCards: number;
  smoothProgress: MotionValue<number>;
}) {
  const kf = buildCardKeyframes(index, totalCards);
  const y = useTransform(smoothProgress, kf.steps, kf.y);
  const scale = useTransform(smoothProgress, kf.steps, kf.scale);

  return (
    <motion.div
      style={{
        y,
        scale,
        zIndex: 10 + index * 10,
        transformOrigin: "center top",
        willChange: "transform",
      }}
      className="absolute inset-x-0 top-0 w-full"
    >
      <ProofCardInner project={project} index={index} total={totalCards} />
    </motion.div>
  );
}

function ProofCardInner({
  project,
  index,
  total,
}: {
  project: ProjectItem;
  index: number;
  total: number;
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      data-cursor="view"
      className="group block border border-border-subtle bg-[#FFFFFF] dark:bg-[#17171C] text-text-body shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)] transition-colors hover:border-crimson/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
        {/* Left: Metadata & Film Title */}
        <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
              <span className="meta-label text-crimson-text">
                Frame {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
              <span className="meta-label text-text-muted">
                {project.releaseYear} · {project.language ?? "Feature Film"}
              </span>
            </div>

            {project.awardBadge ? (
              <div className="inline-flex items-center gap-2 bg-crimson/10 border border-crimson/35 px-3 py-1.5 text-crimson-text">
                <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="meta-label">{project.awardBadge}</span>
              </div>
            ) : null}

            <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[0.9] tracking-tight text-text-heading group-hover:text-crimson transition-colors">
              {project.title}
            </h3>

            <p className="max-w-[46ch] text-sm sm:text-base leading-relaxed text-text-body">
              {project.overview}
            </p>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-border-subtle pt-4">
            <dl className="space-y-1 text-xs">
              {project.director ? (
                <div className="flex gap-2">
                  <dt className="meta-label text-text-muted">Director:</dt>
                  <dd className="font-medium text-text-heading">{project.director}</dd>
                </div>
              ) : null}
              {project.productionCompany ? (
                <div className="flex gap-2">
                  <dt className="meta-label text-text-muted">Banner:</dt>
                  <dd className="text-text-body">{project.productionCompany}</dd>
                </div>
              ) : null}
            </dl>

            <span className="inline-flex items-center gap-1.5 meta-label text-text-heading group-hover:text-crimson transition-colors">
              <span>Inspect Film Credit</span>
              <ArrowUpRight className="h-4 w-4 text-crimson transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </div>
        </div>

        {/* Right: Theatrical Poster Plate with Cinematic Backdrop */}
        <div className="md:col-span-5 relative min-h-[260px] md:min-h-[410px] overflow-hidden border-t md:border-t-0 md:border-l border-border-subtle bg-[#0B0B0D] flex items-center justify-center p-5 sm:p-6">
          {project.posterImage ? (
            <>
              <Image
                src={project.posterImage}
                alt=""
                fill
                aria-hidden="true"
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover scale-110 opacity-25 blur-xl"
              />
              <div className="relative aspect-[2/3] w-44 sm:w-52 md:w-56 overflow-hidden border border-white/15 shadow-2xl">
                <Image
                  src={project.posterImage}
                  alt={
                    project.posterAlt ??
                    `${project.title} (${project.releaseYear}) theatrical poster`
                  }
                  fill
                  sizes="(max-width: 768px) 220px, 240px"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
              </div>
            </>
          ) : null}
        </div>
      </div>
    </Link>
  );
}

/**
 * ACT 02 — THE PROOF: Scroll-driven stacking film cards adapted from useLayouts ScrollStackDeck (MIT).
 * Preserves native scroll and renders clean vertical cards on mobile or reduced-motion.
 */
export function ProofStackSection() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const stats = getPortfolioStats();

  const landmarkFilms = SIGNATURE_PROJECT_IDS.map((id) =>
    PROJECTS.find((p) => p.id === id)
  ).filter((p): p is ProjectItem => Boolean(p));

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="proof-stack"
      aria-label="Act 02 — Selected Feature Film Proof"
      className="scroll-mt-[84px] border-t border-border-subtle bg-bg-primary text-text-body"
    >
      {/* Header Intro */}
      <div className="mx-auto max-w-[1440px] px-4 pt-20 pb-8 sm:px-6 lg:px-10 lg:pt-28">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end border-b border-border-subtle pb-10">
          <div className="lg:col-span-7">
            <MaskedTextReveal>
              <p className="meta-label text-crimson-text mb-3">
                Act 02 · Theatrical Proof
              </p>
              <h2 className="text-section-title text-text-heading">
                You&apos;ve seen our work.
              </h2>
            </MaskedTextReveal>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row lg:items-end justify-between gap-4">
            <p className="max-w-[44ch] text-sm sm:text-base leading-relaxed text-text-body">
              Five defining theatrical milestones — from Kerala State Award–winning independent drama to blockbusters across India.
            </p>
            <Link
              href="/work"
              className="inline-flex shrink-0 items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-text-heading editorial-link hover:text-crimson transition-colors"
            >
              <span>All {stats.totalCredits} Credits</span>
              <ArrowRight className="h-4 w-4 text-crimson" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Desktop Scroll-Driven Stacking Deck */}
      {!prefersReducedMotion ? (
        <div
          ref={containerRef}
          className="hidden md:block relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10"
          style={{ height: `${Math.max(landmarkFilms.length * 64, 280)}vh` }}
        >
          <div className="sticky top-[72px] h-[calc(100vh-72px)] flex items-center justify-center overflow-hidden py-8">
            <div className="relative w-full max-w-5xl h-[450px]">
              {landmarkFilms.map((project, index) => (
                <ProofDeckCard
                  key={project.id}
                  project={project}
                  index={index}
                  totalCards={landmarkFilms.length}
                  smoothProgress={smoothProgress}
                />
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {/* Mobile / Reduced-Motion Clean Card List */}
      <div
        className={
          prefersReducedMotion
            ? "mx-auto max-w-5xl px-4 pb-20 sm:px-6 space-y-6"
            : "md:hidden mx-auto max-w-5xl px-4 pb-16 sm:px-6 space-y-6"
        }
      >
        {landmarkFilms.map((project, index) => (
          <ProofCardInner
            key={project.id}
            project={project}
            index={index}
            total={landmarkFilms.length}
          />
        ))}
      </div>
    </section>
  );
}
