import Link from "next/link";
import { ArrowRight, GraduationCap, Mail, Phone } from "lucide-react";
import { COMPANY } from "@/content/company";
import { PerspectiveScrollStatement } from "@/components/motion/CinematicText";
import { StickyLink } from "@/components/ui/evil-buttons/StickyButton";

/**
 * ACT 08 — THE CONVERSION: Dramatic scroll-linked typography finale
 * with magnetic Start a Project CTA and separated Production & Academy desks.
 */
export function FinalCtaSection() {
  return (
    <section
      aria-label="Act 08 — Start a VFX Project"
      data-surface="dark"
      className="border-t border-white/15 bg-[#0B0B0D] text-[#F5F4F0] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 space-y-6">
            <PerspectiveScrollStatement
              sublabel="Act 08 · Ready for Script & Bid"
              text="Your vision. Our next frame."
            />
            <p className="max-w-[52ch] text-base sm:text-lg leading-relaxed text-[#B8B8C2]">
              Share scripts, storyboards, rough edits, or commercial campaign briefs with DigiBricks&apos; Kochi VFX supervision team.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <StickyLink href="/contact" className="h-12 px-8">
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </StickyLink>

              <Link
                href="/academy"
                className="inline-flex h-12 items-center gap-2 border border-white/25 px-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F5F4F0] hover:border-crimson hover:text-[#F0445E] transition-colors"
              >
                <GraduationCap className="h-4 w-4 text-crimson" aria-hidden="true" />
                <span>Academy Enquiries</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 border-t border-white/15 pt-8 lg:border-t-0 lg:border-l lg:border-white/15 lg:pl-12 lg:pt-0 space-y-6">
            <div>
              <p className="meta-label text-[#F0445E]">
                Production &amp; Business Enquiries
              </p>
              <a
                href={`mailto:${COMPANY.contacts.production.email}`}
                className="mt-2 inline-flex items-center gap-2 text-lg font-medium text-[#F5F4F0] editorial-link hover:text-[#F0445E] transition-colors"
              >
                <Mail className="h-4 w-4 text-crimson" aria-hidden="true" />
                <span>{COMPANY.contacts.production.email}</span>
              </a>
              <p className="mt-2 flex items-center gap-2 text-sm text-[#B8B8C2]">
                <Phone className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                <a
                  href={`tel:${COMPANY.contacts.production.phoneRaw}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY.contacts.production.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="border-t border-white/15 pt-6">
              <p className="meta-label text-[#848490]">
                {COMPANY.contacts.academy.label}
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm text-[#D6D6DF]">
                <Phone className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                <a
                  href={`tel:${COMPANY.contacts.academy.phoneRaw}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY.contacts.academy.phoneDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
