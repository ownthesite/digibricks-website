import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import {
  HISTORICAL_ARCHIVE_TITLES,
  HISTORICAL_COMMERCIAL_ARCHIVE,
  PROJECTS,
} from "@/content/projects";
import { PortfolioExplorer } from "@/components/portfolio/PortfolioExplorer";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Work — Filmography & Commercial Portfolio",
  description:
    "Explore verified feature films, commercials, and AR/VR immersive media crafted by DigiBricks Entertainment across Malayalam, Tamil, and Hindi cinema.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <section className="bg-bg-primary pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end pb-12">
            <div className="lg:col-span-8">
              <h1 className="text-page-title text-text-heading">
                Stories &amp; frames crafted across Indian cinema.
              </h1>
            </div>
            <p className="lg:col-span-4 text-sm sm:text-base leading-relaxed text-text-body">
              From Kerala State Award–recognized visual effects on <span className="font-semibold text-text-heading">Vazhakku</span> to pan-Indian features, commercials, and AR/VR installations.
            </p>
          </div>

          <PortfolioExplorer projects={PROJECTS} />

          {/* Historical Studio Archive */}
          <div className="mt-24 border-t border-border-subtle pt-16">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4 space-y-3">
                <h2 className="text-section-title text-text-heading">
                  Historical studio archive.
                </h2>
                <p className="text-sm leading-relaxed text-text-body">
                  Additional verified feature films and commercial brand engagements documented in DigiBricks&apos; historical roster and corporate brochure.
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 gap-10 md:grid-cols-12 lg:border-l lg:border-border-subtle lg:pl-10">
                <div className="md:col-span-8 space-y-4">
                  <h3 className="meta-label text-crimson-text">
                    Feature Film Credits
                  </h3>
                  <p className="border-t border-border-subtle pt-4 text-sm sm:text-base leading-loose text-text-heading">
                    {HISTORICAL_ARCHIVE_TITLES.join(" · ")}
                  </p>
                </div>

                <div className="md:col-span-4 space-y-4">
                  <h3 className="meta-label text-crimson-text">
                    Brand Archive
                  </h3>
                  <p className="border-t border-border-subtle pt-4 text-sm leading-loose text-text-body">
                    {HISTORICAL_COMMERCIAL_ARCHIVE.join(" · ")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <FinalCtaSection />
    </>
  );
}
