"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { ProjectCategory, ProjectItem } from "@/content/projects";
import { PosterCard } from "./PosterCard";
import { cn } from "@/lib/utils";

type SortOption = "newest" | "oldest" | "title";

interface PortfolioExplorerProps {
  projects: ProjectItem[];
}

export function PortfolioExplorer({ projects }: PortfolioExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("All");
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [sortOrder, setSortOrder] = useState<SortOption>("newest");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const present = new Set(projects.map((p) => p.category));
    const ordered: ("All" | ProjectCategory)[] = ["All"];
    (["Feature Films", "Commercials", "Immersive Media"] as ProjectCategory[]).forEach((c) => {
      if (present.has(c)) ordered.push(c);
    });
    return ordered;
  }, [projects]);

  const languages = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => {
      if (p.language) set.add(p.language);
    });
    return ["All", ...Array.from(set).sort()];
  }, [projects]);

  const years = useMemo(() => {
    const set = new Set<number>();
    projects.forEach((p) => {
      if (p.releaseYear) set.add(p.releaseYear);
    });
    return ["All", ...Array.from(set).sort((a, b) => b - a).map(String)];
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects
      .filter((p) => {
        if (selectedCategory !== "All" && p.category !== selectedCategory) return false;
        if (selectedLanguage !== "All" && p.language !== selectedLanguage) return false;
        if (selectedYear !== "All" && String(p.releaseYear ?? "") !== selectedYear) return false;
        if (!q) return true;
        return (
          p.title.toLowerCase().includes(q) ||
          (p.director?.toLowerCase().includes(q) ?? false) ||
          (p.productionCompany?.toLowerCase().includes(q) ?? false) ||
          (p.language?.toLowerCase().includes(q) ?? false) ||
          p.contribution.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sortOrder === "title") {
          return a.title.localeCompare(b.title);
        }
        if (sortOrder === "oldest") {
          const yrDiff = (a.releaseYear ?? 9999) - (b.releaseYear ?? 9999);
          return yrDiff !== 0 ? yrDiff : a.title.localeCompare(b.title);
        }
        // Prioritize projects with authentic poster artwork in the default unfiltered archive view
        if (selectedYear === "All" && !q) {
          const aHasPoster = Boolean(a.posterImage);
          const bHasPoster = Boolean(b.posterImage);
          if (aHasPoster !== bHasPoster) return aHasPoster ? -1 : 1;
        }
        const yrDiff = (b.releaseYear ?? 0) - (a.releaseYear ?? 0);
        return yrDiff !== 0 ? yrDiff : a.title.localeCompare(b.title);
      });
  }, [projects, selectedCategory, selectedLanguage, selectedYear, sortOrder, query]);

  const hasFilters =
    selectedCategory !== "All" ||
    selectedLanguage !== "All" ||
    selectedYear !== "All" ||
    sortOrder !== "newest" ||
    query.trim().length > 0;

  const resetFilters = () => {
    setSelectedCategory("All");
    setSelectedLanguage("All");
    setSelectedYear("All");
    setSortOrder("newest");
    setQuery("");
  };

  return (
    <div className="space-y-10">
      {/* Hairline-Ruled Filter Controls */}
      <div className="border-y border-border-subtle py-6 space-y-5">
        <div
          className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-border-subtle pb-4"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "relative py-1.5 meta-label transition-colors cursor-pointer",
                  active
                    ? "text-text-heading border-b-2 border-crimson"
                    : "text-text-muted hover:text-text-heading"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="relative sm:col-span-5">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search film, director, banner, or language…"
              aria-label="Search portfolio projects"
              className="h-11 w-full border border-border-subtle bg-bg-card pl-10 pr-3 text-sm text-text-heading placeholder:text-text-muted focus:border-crimson focus:outline-none"
            />
          </div>

          <div className="sm:col-span-3">
            <label htmlFor="language-filter" className="sr-only">
              Filter by language
            </label>
            <select
              id="language-filter"
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="h-11 w-full border border-border-subtle bg-bg-card px-3 text-sm text-text-heading focus:border-crimson focus:outline-none"
            >
              {languages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang === "All" ? "All Languages" : lang}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="year-filter" className="sr-only">
              Filter by release year
            </label>
            <select
              id="year-filter"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="h-11 w-full border border-border-subtle bg-bg-card px-3 text-sm text-text-heading focus:border-crimson focus:outline-none"
            >
              {years.map((yr) => (
                <option key={yr} value={yr}>
                  {yr === "All" ? "All Years" : yr}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="sort-order" className="sr-only">
              Sort credits
            </label>
            <select
              id="sort-order"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as SortOption)}
              className="h-11 w-full border border-border-subtle bg-bg-card px-3 text-sm text-text-heading focus:border-crimson focus:outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="title">Title (A–Z)</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between meta-label text-text-muted">
          <p>
            Showing <span className="text-text-heading">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "credit" : "credits"}
          </p>
          {hasFilters ? (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-crimson-text hover:underline cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear Filters</span>
            </button>
          ) : null}
        </div>
      </div>

      {/* Results Exhibition */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((project, index) => (
            <PosterCard
              key={project.id}
              project={project}
              priority={index < 4}
            />
          ))}
        </div>
      ) : (
        <div className="border border-border-subtle bg-bg-secondary px-6 py-16 text-center">
          <p className="font-display text-3xl font-bold uppercase text-text-heading">
            No matching credits found
          </p>
          <p className="mt-2 text-sm text-text-body">
            Adjust your search keywords, category, or release year filter.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex h-11 items-center bg-crimson px-6 meta-label text-white hover:bg-crimson-deep transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
