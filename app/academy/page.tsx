import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, Phone } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import { ACADEMY } from "@/content/academy";
import { COMPANY } from "@/content/company";
import { ProjectEnquiryForm } from "@/components/forms/ProjectEnquiryForm";

export const metadata: Metadata = buildPageMetadata({
  title: "DigiBricks VFX Academy — Practical VFX Mentorship in Kochi",
  description:
    "Learn practical visual effects workflows and studio production pipelines from working artists at DigiBricks VFX Academy in Kochi, Kerala. Call +91 90378 71227 for course details.",
  path: "/academy",
});

export default function AcademyPage() {
  return (
    <>
      {/* Screening-Black Opening Spread */}
      <section className="bg-[#09090B] text-[#F4F3EF] pt-32 pb-20 sm:pt-40 sm:pb-28 border-b border-[#26262B]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="text-page-title text-[#F4F3EF]">
                Learn from the artists behind award-winning cinema.
              </h1>
              <p className="mt-6 max-w-[58ch] text-base sm:text-lg leading-relaxed text-[#B4B4BC]">
                {ACADEMY.subheadline}
              </p>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-[#26262B] lg:pl-10 space-y-5">
              <p className="meta-label text-[#F0445E]">
                {ACADEMY.name} · {ACADEMY.location}
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="#academy-enquiry"
                  className="inline-flex h-12 items-center justify-between bg-crimson px-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-crimson-deep transition-colors"
                >
                  <span>Request Course Information</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={`tel:${ACADEMY.phoneRaw}`}
                  className="inline-flex h-12 items-center justify-between border border-white/25 px-6 text-[13px] font-semibold uppercase tracking-[0.12em] tabular-nums text-[#F4F3EF] hover:border-white transition-colors"
                >
                  <span>Admissions Desk</span>
                  <span className="inline-flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                    {ACADEMY.phoneDisplay}
                  </span>
                </a>
                <a
                  href={COMPANY.brochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-between border border-white/15 px-6 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#B4B4BC] hover:border-white/40 hover:text-white transition-colors"
                >
                  <span>Official Studio Brochure (PDF)</span>
                  <ExternalLink className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hairline-Ruled Academy Pillars */}
      <section className="bg-bg-primary py-20 sm:py-24 border-b border-border-subtle">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-section-title text-text-heading">
                Mentorship inside live pipelines.
              </h2>
              <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-text-body">
                {ACADEMY.admissionsStatusNote}
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-border-subtle border-y border-border-subtle">
              {ACADEMY.pillars.map((pillar) => (
                <article
                  key={pillar.number}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="sm:col-span-2 meta-label text-crimson-text">
                    {pillar.number}
                  </span>
                  <h3 className="sm:col-span-4 font-display text-2xl sm:text-3xl font-bold uppercase text-text-heading">
                    {pillar.title}
                  </h3>
                  <p className="sm:col-span-6 text-sm leading-relaxed text-text-body">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Focus Disciplines & Course Enquiry Form */}
      <section className="bg-bg-secondary py-20 sm:py-24 border-b border-border-subtle">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-section-title text-text-heading">
                Craft grounded in real post-production work.
              </h2>
              <p className="max-w-[50ch] text-[15px] leading-relaxed text-text-body">
                Rather than disconnected software tutorials, DigiBricks VFX Academy centers on the core technical disciplines required inside active post-production houses.
              </p>

              <ul className="divide-y divide-border-subtle border-y border-border-subtle">
                {ACADEMY.focusDisciplines.map((disc, idx) => (
                  <li
                    key={disc}
                    className="flex items-center justify-between py-3.5 text-sm font-medium text-text-heading"
                  >
                    <span>{disc}</span>
                    <span className="meta-label text-text-muted">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="border-t border-border-subtle pt-4 text-xs leading-relaxed text-text-muted">
                {ACADEMY.admissionsStatusNote}
              </p>
            </div>

            <div id="academy-enquiry" className="lg:col-span-7">
              <ProjectEnquiryForm
                defaultProjectType="DigiBricks VFX Academy Enquiry"
                heading="Request Course Information"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Verified Admissions FAQs */}
      <section className="bg-bg-primary py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-4">
              <h2 className="text-section-title text-text-heading">
                Academy admissions questions.
              </h2>
              <p className="text-sm text-text-body">
                Hiring DigiBricks for a film or commercial production instead?{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-crimson-text editorial-link"
                >
                  Visit the Production Desk
                </Link>
                .
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-border-subtle border-y border-border-subtle">
              {ACADEMY.faqs.map((faq) => (
                <div key={faq.question} className="py-6 space-y-2">
                  <h3 className="font-display text-2xl font-bold uppercase text-text-heading">
                    {faq.question}
                  </h3>
                  <p className="max-w-[65ch] text-sm leading-relaxed text-text-body">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
