import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import {
  PROJECTS,
  getProjectBySlug,
  getRelatedProjects,
} from "@/content/projects";
import { buildPageMetadata } from "@/lib/metadata";
import { PosterCard } from "@/components/portfolio/PosterCard";
import { ShowreelPlayer } from "@/components/media/ShowreelPlayer";
import { VfxBreakdownSlider } from "@/components/media/VfxBreakdownSlider";
import { VERIFIED_BREAKDOWNS } from "@/content/breakdowns";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return buildPageMetadata({
      title: "Project Not Found",
      description: "The requested DigiBricks portfolio project could not be located.",
      path: `/work/${slug}`,
    });
  }

  return buildPageMetadata({
    title: `${project.title}${project.releaseYear ? ` (${project.releaseYear})` : ""} — Project Details`,
    description: project.overview,
    path: `/work/${project.slug}`,
    image: project.coverImage ?? project.posterImage ?? "/videos/showreel-2022.webp",
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project, 3);

  return (
    <>
      <article className="bg-bg-primary pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 meta-label text-text-body hover:text-crimson-text transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
            <span>Back to Filmography</span>
          </Link>

          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Poster Plate */}
            <div className="lg:col-span-4">
              <div className="relative aspect-[2/3] w-full overflow-hidden border border-border-subtle bg-[#131316]">
                {project.posterImage ? (
                  <Image
                    src={project.posterImage}
                    alt={project.posterAlt ?? `${project.title} poster`}
                    fill
                    preload
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col justify-between bg-[#131316] p-7 text-[#F4F3EF]">
                    <div className="flex items-center justify-between meta-label text-[#84848E]">
                      <span>{project.category}</span>
                      <span>{project.releaseYear ?? "VFX"}</span>
                    </div>
                    <div className="space-y-3">
                      <div className="h-[1px] w-10 bg-crimson" aria-hidden="true" />
                      {project.language ? (
                        <p className="meta-label text-[#F0445E]">{project.language}</p>
                      ) : null}
                      <p className="font-display text-4xl font-bold uppercase leading-[0.95]">
                        {project.title}
                      </p>
                    </div>
                    <p className="border-t border-[#26262B] pt-3 meta-label text-[#84848E]">
                      Official poster pending clearance
                    </p>
                  </div>
                )}

                {project.awardBadge ? (
                  <div className="absolute left-0 top-0 bg-crimson px-3 py-1.5 meta-label text-white">
                    {project.awardBadge}
                  </div>
                ) : null}
              </div>
            </div>

            {/* Editorial Details & Breakdown */}
            <div className="lg:col-span-8 lg:border-l lg:border-border-subtle lg:pl-12 space-y-8">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 meta-label text-text-muted">
                  <span className="text-crimson-text">{project.category}</span>
                  <span>/</span>
                  <span>{project.verificationStatus}</span>
                </div>

                <h1 className="text-page-title text-text-heading">
                  {project.title}
                </h1>

                <p className="max-w-[62ch] text-base sm:text-[17px] leading-relaxed text-text-body">
                  {project.overview}
                </p>
              </div>

              {/* Verified Credit Ledger */}
              <dl className="divide-y divide-border-subtle border-y border-border-subtle">
                {project.releaseYear ? (
                  <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12">
                    <dt className="sm:col-span-4 meta-label text-text-muted">
                      Release Year
                    </dt>
                    <dd className="sm:col-span-8 text-base font-medium text-text-heading tabular-nums">
                      {project.releaseYear}
                    </dd>
                  </div>
                ) : null}
                {project.language ? (
                  <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12">
                    <dt className="sm:col-span-4 meta-label text-text-muted">
                      Language
                    </dt>
                    <dd className="sm:col-span-8 text-base font-medium text-text-heading">
                      {project.language}
                    </dd>
                  </div>
                ) : null}
                {project.director ? (
                  <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12">
                    <dt className="sm:col-span-4 meta-label text-text-muted">
                      Director
                    </dt>
                    <dd className="sm:col-span-8 text-base font-medium text-text-heading">
                      {project.director}
                    </dd>
                  </div>
                ) : null}
                {project.productionCompany ? (
                  <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12">
                    <dt className="sm:col-span-4 meta-label text-text-muted">
                      Production Banner / Client
                    </dt>
                    <dd className="sm:col-span-8 text-base font-medium text-text-heading">
                      {project.productionCompany}
                    </dd>
                  </div>
                ) : null}
                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12">
                  <dt className="sm:col-span-4 meta-label text-text-muted">
                    DigiBricks Contribution
                  </dt>
                  <dd className="sm:col-span-8 text-base font-medium text-text-heading">
                    {project.contribution}
                  </dd>
                </div>
              </dl>

              {project.video ? (
                <div className="space-y-4">
                  <h2 className="font-display text-3xl font-bold uppercase text-text-heading">
                    Official VFX Breakdown &amp; Reel
                  </h2>
                  <ShowreelPlayer video={project.video} />
                </div>
              ) : null}

              {VERIFIED_BREAKDOWNS.filter((b) => b.filmSlug === project.slug).length > 0 ? (
                <div className="space-y-6 pt-2">
                  <div className="border-t border-border-subtle pt-6">
                    <p className="meta-label text-crimson-text mb-1">
                      Interactive Frame Reveal
                    </p>
                    <h2 className="font-display text-3xl font-bold uppercase text-text-heading">
                      Before &amp; After Plate Comparisons
                    </h2>
                  </div>
                  <div className="space-y-10">
                    {VERIFIED_BREAKDOWNS.filter((b) => b.filmSlug === project.slug).map(
                      (pair) => (
                        <VfxBreakdownSlider key={pair.id} pair={pair} />
                      )
                    )}
                  </div>
                </div>
              ) : null}

              <div className="border-t border-border-subtle pt-5 space-y-2.5">
                <p className="meta-label text-text-heading">
                  Verified Reference Sources
                </p>
                <ul className="space-y-1.5 text-xs text-text-body">
                  {project.researchSources.map((src) => (
                    <li key={src}>
                      <a
                        href={src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-crimson-text break-all transition-colors"
                      >
                        <ExternalLink className="h-3 w-3 shrink-0 text-crimson" aria-hidden="true" />
                        <span>{src}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Related Credits */}
          {related.length > 0 ? (
            <div className="mt-24 border-t border-border-subtle pt-14">
              <div className="flex items-end justify-between gap-4">
                <h2 className="text-section-title text-text-heading">
                  Related credits.
                </h2>
                <Link
                  href="/work"
                  className="meta-label text-crimson-text editorial-link"
                >
                  View All
                </Link>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3">
                {related.map((item) => (
                  <PosterCard key={item.id} project={item} />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </article>
      <FinalCtaSection />
    </>
  );
}
