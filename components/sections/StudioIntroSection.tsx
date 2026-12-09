import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COMPANY } from "@/content/company";
import { getPortfolioStats } from "@/content/projects";
import { Reveal } from "./Reveal";

export function StudioIntroSection() {
  const stats = getPortfolioStats();

  return (
    <section className="border-t border-[#26262B] bg-[#131316] text-[#F4F3EF] py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0">
          <Reveal className="lg:col-span-6 lg:pr-12 space-y-6">
            <h2 className="text-section-title text-[#F4F3EF]">
              Cinema-first craft, engineered in Kerala since 2009.
            </h2>
            <p className="max-w-[58ch] text-base sm:text-[17px] leading-relaxed text-[#D4D4DC]">
              {COMPANY.introSummary}
            </p>
            <p className="max-w-[58ch] text-[15px] leading-relaxed text-[#A1A1AA]">
              Spanning {stats.featureFilmsCount} documented feature films and series ({stats.archiveSpan}) across pre-production, 2D/3D animation, AR/VR, and compositing, DigiBricks partners closely with directors and producers to keep ambitious visual storytelling grounded in Kochi.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex h-11 items-center gap-2 border border-white/30 px-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F4F3EF] transition-colors hover:border-crimson hover:bg-crimson"
              >
                <span>Discover Our Studio</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal
            delay={0.08}
            className="lg:col-span-6 lg:border-l lg:border-[#26262B] lg:pl-12"
          >
            <dl className="divide-y divide-[#26262B] border-y border-[#26262B]">
              {COMPANY.qualitativeHighlights.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline"
                >
                  <dt className="sm:col-span-4 meta-label text-[#F0445E]">
                    {item.label}
                  </dt>
                  <dd className="sm:col-span-8">
                    <p className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#F4F3EF]">
                      {item.value}
                    </p>
                    <p className="mt-1 text-sm text-[#A1A1AA]">{item.detail}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
