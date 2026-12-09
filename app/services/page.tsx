import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import { PIPELINE_PHASES, SERVICE_CATEGORIES } from "@/content/services";
import { OFFICIAL_SHOWREELS } from "@/lib/media";
import { ShowreelPlayer } from "@/components/media/ShowreelPlayer";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Services & Production Pipeline",
  description:
    "Explore DigiBricks' end-to-end VFX capabilities: pre-production storyboarding, 2D/3D CGI, matte painting, rotoscoping, matchmoving, compositing, and AR/VR immersive media.",
  path: "/services",
});

export default function ServicesPage() {
  const showreel = OFFICIAL_SHOWREELS[1] ?? OFFICIAL_SHOWREELS[0];

  return (
    <>
      <section className="bg-bg-primary pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end pb-14 border-b border-border-subtle">
            <div className="lg:col-span-8">
              <h1 className="text-page-title text-text-heading">
                Pre-production to final frame delivery.
              </h1>
              <p className="mt-5 max-w-[60ch] text-base sm:text-[17px] leading-relaxed text-text-body">
                DigiBricks structures every film, commercial, and immersive engagement around a disciplined three-stage pipeline—pairing early creative planning with technical shot execution in Kochi.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center gap-2 bg-crimson px-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-crimson-deep transition-colors"
              >
                <span>Request Production Bid</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* 3-Stage Pipeline */}
          <div className="divide-y divide-border-subtle border-b border-border-subtle">
            {PIPELINE_PHASES.map((stage) => (
              <article
                key={stage.phase}
                className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:items-start lg:py-12"
              >
                <div className="lg:col-span-2">
                  <span className="meta-label text-crimson-text">{stage.step}</span>
                  <p className="mt-1 meta-label text-text-muted">{stage.phase}</p>
                </div>

                <div className="lg:col-span-5 lg:pr-8">
                  <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-text-heading">
                    {stage.headline}
                  </h2>
                  <p className="mt-3 max-w-[50ch] text-sm leading-relaxed text-text-body">
                    {stage.summary}
                  </p>
                </div>

                <ul className="lg:col-span-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 border-t border-border-subtle pt-4 lg:border-t-0 lg:pt-0">
                  {stage.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-text-heading">
                      <span
                        className="mt-2 h-1.5 w-1.5 bg-crimson shrink-0"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Detailed Capability Directory */}
          <div className="mt-20 space-y-10">
            <h2 className="text-section-title text-text-heading">
              Specialized departments under one roof.
            </h2>

            <div className="divide-y divide-border-subtle border-y border-border-subtle">
              {SERVICE_CATEGORIES.map((service) => (
                <div
                  key={service.id}
                  className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:items-start"
                >
                  <div className="lg:col-span-4">
                    <span className="meta-label text-crimson-text">
                      {service.number} · {service.phase}
                    </span>
                    <h3 className="mt-2 font-display text-3xl font-bold uppercase text-text-heading">
                      {service.title}
                    </h3>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="max-w-[56ch] text-[15px] leading-relaxed text-text-body">
                      {service.detailedDescription}
                    </p>
                  </div>

                  <ul className="lg:col-span-3 space-y-1.5 text-xs font-medium text-text-heading">
                    {service.deliverables.map((del) => (
                      <li key={del} className="border-b border-border-subtle pb-1.5">
                        {del}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Reel Showcase */}
          <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center border-t border-border-subtle pt-16">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="text-section-title text-text-heading">
                See our pipeline on screen.
              </h2>
              <p className="max-w-[48ch] text-[15px] leading-relaxed text-text-body">
                Watch DigiBricks&apos; studio showreel highlighting compositing, set extensions, clean-plate restoration, and 3D integration across South Indian cinema.
              </p>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center gap-2 border border-border-subtle px-6 meta-label text-text-heading hover:border-crimson hover:text-crimson-text transition-colors"
              >
                <span>Discuss Your Script or Bid</span>
                <ArrowRight className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-7">
              <ShowreelPlayer video={showreel} />
            </div>
          </div>
        </div>
      </section>
      <FinalCtaSection />
    </>
  );
}
