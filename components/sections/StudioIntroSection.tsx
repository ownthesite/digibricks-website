import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, GraduationCap, Phone } from "lucide-react";
import { COMPANY } from "@/content/company";
import { LEADERSHIP } from "@/content/team";
import { ACADEMY } from "@/content/academy";
import { MaskedTextReveal } from "@/components/motion/CinematicText";

/**
 * ACT 07 — THE PEOPLE & ACADEMY: Co-Founders, Kochi-born studio legacy,
 * production collaborators, and a dedicated DigiBricks VFX Academy journey.
 */
export function StudioIntroSection() {
  const collaborators = [
    ...COMPANY.collaborators.productionHouses.slice(0, 8),
    ...COMPANY.collaborators.brands.slice(0, 4),
  ];

  return (
    <section
      id="people"
      aria-label="Act 07 — Leadership, Collaborators, and VFX Academy"
      className="scroll-mt-[84px] border-t border-border-subtle bg-bg-primary text-text-body py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-16">
        {/* Studio Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end border-b border-border-subtle pb-10">
          <div className="lg:col-span-7">
            <MaskedTextReveal>
              <p className="meta-label text-crimson-text mb-3">
                Act 07 · Studio &amp; Mentorship
              </p>
              <h2 className="text-section-title text-text-heading">
                Artists behind the illusion.
              </h2>
            </MaskedTextReveal>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-4 lg:items-end">
            <p className="text-sm sm:text-base leading-relaxed text-text-body lg:text-right max-w-[48ch]">
              {COMPANY.introSummary}
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-text-heading editorial-link hover:text-crimson transition-colors"
            >
              <span>Studio Story &amp; Offices (Est. 2009)</span>
              <ArrowRight className="h-4 w-4 text-crimson" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Founders + Academy Split */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Leadership Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {LEADERSHIP.map((leader) => (
              <article
                key={leader.id}
                className="border border-border-subtle bg-bg-card flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border-subtle bg-[#0B0B0D]">
                  <Image
                    src={leader.portrait}
                    alt={leader.portraitAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="meta-label text-crimson-text">
                      {leader.verifiedRole}
                    </p>
                    <h3 className="mt-1.5 font-display text-3xl font-bold uppercase text-text-heading">
                      {leader.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-text-body line-clamp-3">
                      {leader.bio}
                    </p>
                  </div>
                  <div className="border-t border-border-subtle pt-3">
                    <p className="meta-label text-text-muted">
                      {leader.careerMilestones[0]}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Distinct VFX Academy Card (Separate from Production Conversion) */}
          <aside className="lg:col-span-5 border border-border-subtle bg-bg-secondary p-7 sm:p-9 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 border border-crimson/35 bg-crimson/10 px-3 py-1.5 text-crimson-text">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span className="meta-label">{ACADEMY.name}</span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase leading-[0.98] text-text-heading">
                {ACADEMY.headline}
              </h3>

              <p className="text-sm leading-relaxed text-text-body">
                {ACADEMY.subheadline}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {ACADEMY.focusDisciplines.slice(0, 4).map((disc) => (
                  <span
                    key={disc}
                    className="border border-border-subtle bg-bg-card px-2.5 py-1 text-[11px] font-mono uppercase tracking-[0.1em] text-text-heading"
                  >
                    {disc}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4 border-t border-border-subtle pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/academy"
                  className="inline-flex h-11 items-center gap-2 bg-text-heading px-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-bg-primary hover:bg-crimson hover:text-white transition-colors"
                >
                  <span>Explore Academy &amp; Syllabus</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={`tel:${ACADEMY.phoneRaw}`}
                  className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-text-heading hover:text-crimson transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                  <span>{ACADEMY.phoneDisplay}</span>
                </a>
              </div>
              <p className="text-[11px] text-text-muted">
                Admissions desk operates separately from studio production enquiries.
              </p>
            </div>
          </aside>
        </div>

        {/* Clean Collaborators Band */}
        <div className="border-t border-border-subtle pt-10">
          <p className="meta-label text-text-muted mb-5">
            Trusted by Leading Production Houses &amp; Brands
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-3 items-baseline">
            {collaborators.map((name) => (
              <span
                key={name}
                className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-text-heading/80 hover:text-crimson transition-colors"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
