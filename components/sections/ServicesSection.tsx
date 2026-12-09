import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PIPELINE_PHASES } from "@/content/services";
import { Reveal } from "./Reveal";

export function ServicesSection() {
  return (
    <section className="border-t border-[#D4D1C8] bg-[#F7F5F1] text-[#0B0B0D] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end pb-12 border-b border-[#D4D1C8]">
            <div className="lg:col-span-8">
              <h2 className="text-section-title text-[#0B0B0D]">
                End-to-end visual effects across every stage of production.
              </h2>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0B0B0D] editorial-link hover:text-[#B11B2E] transition-colors"
              >
                <span>Explore Full Capabilities</span>
                <ArrowRight className="h-4 w-4 text-crimson" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Sequential Production Pipeline Rows (No Cards) */}
        <div className="divide-y divide-[#D4D1C8] border-b border-[#D4D1C8]">
          {PIPELINE_PHASES.map((stage, idx) => (
            <Reveal key={stage.phase} delay={idx * 0.05}>
              <article className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:items-start lg:py-12">
                <div className="lg:col-span-2 flex items-baseline justify-between lg:block">
                  <span className="meta-label text-[#B11B2E]">{stage.step}</span>
                  <p className="mt-1 meta-label text-[#5C5C64]">{stage.phase}</p>
                </div>

                <div className="lg:col-span-5 lg:pr-8">
                  <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase leading-[0.98] text-[#0B0B0D]">
                    {stage.headline}
                  </h3>
                  <p className="mt-3 max-w-[50ch] text-[15px] leading-relaxed text-[#3F3F46]">
                    {stage.summary}
                  </p>
                </div>

                <ul className="lg:col-span-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 border-t border-[#D4D1C8] pt-4 lg:border-t-0 lg:pt-0">
                  {stage.capabilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#0B0B0D]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 bg-crimson shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
