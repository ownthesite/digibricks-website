import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { COMPANY } from "@/content/company";
import { Reveal } from "./Reveal";

export function FinalCtaSection() {
  return (
    <section className="border-t border-[#26262B] bg-[#09090B] py-20 sm:py-28 lg:py-32 text-[#F4F3EF]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h2 className="text-page-title text-[#F4F3EF]">
                Bring your next frame or career into the pipeline.
              </h2>
              <p className="mt-5 max-w-[54ch] text-base sm:text-[17px] leading-relaxed text-[#B4B4BC]">
                Connect directly with our Kochi production desk for feature films and commercials, or reach DigiBricks VFX Academy for mentorship details.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-between bg-crimson px-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-crimson-deep"
              >
                <span>Start a Production Brief</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/academy"
                className="inline-flex h-12 items-center justify-between border border-white/25 px-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F4F3EF] transition-colors hover:border-white"
              >
                <span>Request Academy Info</span>
                <ArrowRight className="h-4 w-4 text-crimson" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[#26262B] pt-8 sm:grid-cols-2">
            <a
              href={`mailto:${COMPANY.contacts.production.email}`}
              className="group flex items-center justify-between border-b border-[#26262B] pb-4 text-sm text-[#B4B4BC] hover:text-[#F4F3EF] transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-crimson" aria-hidden="true" />
                <span>{COMPANY.contacts.production.email}</span>
              </span>
              <span className="meta-label text-[#84848E] group-hover:text-[#F0445E]">
                Production
              </span>
            </a>

            <a
              href={`tel:${COMPANY.contacts.academy.phoneRaw}`}
              className="group flex items-center justify-between border-b border-[#26262B] pb-4 text-sm tabular-nums text-[#B4B4BC] hover:text-[#F4F3EF] transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-crimson" aria-hidden="true" />
                <span>{COMPANY.contacts.academy.phoneDisplay}</span>
              </span>
              <span className="meta-label text-[#84848E] group-hover:text-[#F0445E]">
                VFX Academy
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
