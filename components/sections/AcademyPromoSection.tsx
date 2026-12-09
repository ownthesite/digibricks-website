import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { ACADEMY } from "@/content/academy";
import { Reveal } from "./Reveal";

export function AcademyPromoSection() {
  return (
    <section
      id="academy"
      className="border-t border-[#D4D1C8] bg-[#F7F5F1] text-[#0B0B0D] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0">
          {/* Left: Academy Proposition & Conversion */}
          <Reveal className="lg:col-span-6 lg:pr-14 flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <h2 className="text-section-title text-[#0B0B0D]">
                {ACADEMY.name}: learn inside active cinema pipelines.
              </h2>

              <p className="max-w-[54ch] text-base sm:text-[17px] leading-relaxed text-[#3F3F46]">
                {ACADEMY.subheadline} Built around real shot-review workflows, industry toolsets, and mentorship from working artists in Kochi.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/academy"
                  className="inline-flex h-12 items-center gap-2 bg-[#0B0B0D] px-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F7F5F1] transition-colors hover:bg-crimson"
                >
                  <span>Explore the Academy</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={`tel:${ACADEMY.phoneRaw}`}
                  className="inline-flex h-12 items-center gap-2 border border-[#0B0B0D] px-5 text-[13px] font-semibold uppercase tracking-[0.12em] tabular-nums text-[#0B0B0D] transition-colors hover:border-crimson hover:text-[#B11B2E]"
                >
                  <Phone className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                  <span>{ACADEMY.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="border-t border-[#D4D1C8] pt-6">
              <p className="meta-label text-[#5C5C64] mb-3">
                Core Studio Training Focus
              </p>
              <p className="text-sm leading-relaxed text-[#3F3F46]">
                {ACADEMY.focusDisciplines.join(" · ")}
              </p>
            </div>
          </Reveal>

          {/* Right: Hairline-Ruled Academy Pillars */}
          <Reveal
            delay={0.08}
            className="lg:col-span-6 lg:border-l lg:border-[#D4D1C8] lg:pl-14"
          >
            <div className="divide-y divide-[#D4D1C8] border-y border-[#D4D1C8]">
              {ACADEMY.pillars.map((pillar) => (
                <div
                  key={pillar.number}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="sm:col-span-2 meta-label text-[#B11B2E]">
                    {pillar.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#0B0B0D]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#3F3F46]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
