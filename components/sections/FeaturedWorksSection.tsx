import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, getPortfolioStats } from "@/content/projects";
import { PosterCard } from "@/components/portfolio/PosterCard";
import { Reveal } from "./Reveal";

export function FeaturedWorksSection() {
  const stats = getPortfolioStats();
  const leadFilm = PROJECTS.find((p) => p.id === "vazhakku") ?? PROJECTS[0];
  const posterShowcase = ["thallumaala", "bheeshma-parvam", "lucifer", "maari-2"]
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const recentSlate = [
    "mollywood-times",
    "khalifa",
    "athimanoharam",
    "dies-irae",
    "alappuzha-gymkhana",
    "bramayugam",
    "raayan",
  ]
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section
      id="featured-works"
      className="bg-[#F7F5F1] text-[#0B0B0D] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Brodovitch Two-Column Lead Spread: Editorial Manifesto + Vazhakku Flagship Plate */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0 border-b border-[#D4D1C8] pb-16 lg:pb-24">
          <Reveal className="lg:col-span-6 lg:pr-12 flex flex-col justify-between gap-10">
            <div>
              <h2 className="text-section-title text-[#0B0B0D]">
                Selected filmography across Indian cinema.
              </h2>
              <p className="mt-6 max-w-[54ch] text-base sm:text-[17px] leading-relaxed text-[#3F3F46]">
                From invisible atmospheric enhancement on Kerala State Award–winning independent drama to full-scale action sequences for Malayalam, Tamil, and Hindi theatrical releases.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-4">
              <Link
                href="/work"
                className="inline-flex h-12 items-center gap-2.5 bg-[#0B0B0D] px-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F7F5F1] hover:bg-crimson transition-colors"
              >
                <span>View Complete Archive ({stats.totalCredits} Credits)</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0B0B0D] editorial-link hover:text-[#B11B2E] transition-colors"
              >
                Production Scope
              </Link>
            </div>
          </Reveal>

          <Reveal
            variant="curtain"
            delay={0.08}
            className="lg:col-span-6 lg:border-l lg:border-[#D4D1C8] lg:pl-12"
          >
            <Link
              href={`/work/${leadFilm.slug}`}
              className="group grid grid-cols-1 gap-6 sm:grid-cols-12 items-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
            >
              <div className="sm:col-span-6 relative aspect-[2/3] overflow-hidden border border-[#D4D1C8] bg-[#131316]">
                {leadFilm.posterImage ? (
                  <Image
                    src={leadFilm.posterImage}
                    alt={`${leadFilm.title} (${leadFilm.releaseYear}) official film poster`}
                    fill
                    preload
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                ) : null}
                <div className="absolute left-0 top-0 bg-crimson px-2.5 py-1 meta-label text-white">
                  53rd State Award
                </div>
              </div>

              <div className="sm:col-span-6 space-y-4">
                <p className="meta-label text-[#B11B2E]">
                  Lead Recognition · {leadFilm.releaseYear}
                </p>
                <h3 className="font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.94] tracking-tight text-[#0B0B0D] group-hover:text-crimson transition-colors">
                  {leadFilm.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#3F3F46]">
                  {leadFilm.overview}
                </p>
                <div className="border-t border-[#D4D1C8] pt-3 space-y-1 meta-label text-[#5C5C64]">
                  <p>Dir. {leadFilm.director}</p>
                  <p>{leadFilm.productionCompany}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0D] group-hover:text-[#B11B2E]">
                  <span>Inspect Credit</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>

        {/* Uncropped Poster Exhibition Strip */}
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {posterShowcase.map((project, idx) => (
            <PosterCard
              key={project.id}
              project={project}
              priority={idx < 2}
              tone="paper"
            />
          ))}
        </div>

        {/* 2024-2026 Verified Slate Index */}
        <div className="mt-16 border-t border-[#D4D1C8] pt-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#0B0B0D]">
              Recent &amp; Upcoming Theatrical Slate <span className="font-semibold text-[#5C5C64]">(2024–2026)</span>
            </h3>
            <p className="meta-label text-[#5C5C64]">
              {stats.featureFilmsCount} feature credits · Official posters verified ({stats.archiveSpan})
            </p>
          </div>

          <div className="mt-6 divide-y divide-[#D4D1C8] border-y border-[#D4D1C8]">
            {recentSlate.map((film) => (
              <Link
                key={film.id}
                href={`/work/${film.slug}`}
                className="group grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-center transition-colors hover:bg-[#EAE8E2]/60 px-2 -mx-2"
              >
                <span className="sm:col-span-1 meta-label text-[#B11B2E]">
                  {film.releaseYear}
                </span>
                <span className="sm:col-span-4 font-display text-2xl font-bold uppercase tracking-wide text-[#0B0B0D] group-hover:text-crimson transition-colors">
                  {film.title}
                </span>
                <span className="sm:col-span-3 text-sm text-[#3F3F46]">
                  {film.language} · Dir. {film.director}
                </span>
                <span className="sm:col-span-3 text-xs text-[#5C5C64]">
                  {film.productionCompany}
                </span>
                <span className="sm:col-span-1 flex sm:justify-end">
                  <ArrowUpRight className="h-4 w-4 text-crimson" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
