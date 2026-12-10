import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/content/projects";
import { cn } from "@/lib/utils";

interface PosterCardProps {
  project: ProjectItem;
  priority?: boolean;
  tone?: "paper" | "ink" | "theme";
}

export function PosterCard({
  project,
  priority = false,
  tone = "theme",
}: PosterCardProps) {
  const headingClass =
    tone === "paper"
      ? "text-[#0B0B0D]"
      : tone === "ink"
        ? "text-[#F4F3EF]"
        : "text-text-heading";
  const mutedClass =
    tone === "paper"
      ? "text-[#5C5C64]"
      : tone === "ink"
        ? "text-[#84848E]"
        : "text-text-muted";
  const borderClass =
    tone === "paper"
      ? "border-[#D4D1C8]"
      : tone === "ink"
        ? "border-[#26262B]"
        : "border-border-subtle";

  return (
    <Link
      href={`/work/${project.slug}`}
      data-cursor="view"
      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
    >
      {/* Sharp 2:3 Uncropped Poster Plate */}
      <div
        className={cn(
          "relative aspect-[2/3] w-full overflow-hidden border bg-[#131316]",
          borderClass
        )}
      >
        {project.posterImage ? (
          <Image
            src={project.posterImage}
            alt={project.posterAlt ?? `${project.title}${project.releaseYear ? ` (${project.releaseYear})` : ""} official poster`}
            fill
            preload={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 24vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
          />
        ) : (
          <div className="flex h-full flex-col justify-between bg-[#131316] p-5 sm:p-6 text-[#F4F3EF]">
            <div className="flex items-center justify-between meta-label text-[#84848E]">
              <span>{project.releaseYear ?? project.category}</span>
              <span>{project.language ?? "Cinema"}</span>
            </div>

            <div className="my-auto space-y-3">
              <div className="h-[1px] w-8 bg-crimson" aria-hidden="true" />
              <p className="font-display text-3xl sm:text-4xl font-bold uppercase leading-[0.96] text-[#F4F3EF]">
                {project.title}
              </p>
              {project.director ? (
                <p className="text-xs text-[#B4B4BC]">
                  Dir. {project.director}
                </p>
              ) : null}
            </div>

            <p className="border-t border-[#26262B] pt-3 meta-label text-[#84848E]">
              {project.productionCompany ?? "Official Credit"}
            </p>
          </div>
        )}

        {project.awardBadge ? (
          <div className="absolute left-0 top-0 bg-crimson px-2.5 py-1 meta-label text-white">
            State Award
          </div>
        ) : null}
      </div>

      {/* Editorial Billing Caption Below Plate */}
      <div className={cn("mt-3.5 border-t pt-3", borderClass)}>
        <div className="flex items-baseline justify-between gap-2">
          <h3
            className={cn(
              "text-project-title transition-colors group-hover:text-crimson",
              headingClass
            )}
          >
            {project.title}
          </h3>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-crimson opacity-70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
            aria-hidden="true"
          />
        </div>

        <p className={cn("mt-1 meta-label", mutedClass)}>
          {[project.releaseYear, project.language, project.director]
            .filter(Boolean)
            .join(" · ")}
        </p>
      </div>
    </Link>
  );
}
