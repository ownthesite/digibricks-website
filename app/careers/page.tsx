import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, Mail, Phone } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import { COMPANY } from "@/content/company";

export const metadata: Metadata = buildPageMetadata({
  title: "Careers — Join DigiBricks VFX Studio in Kochi",
  description:
    "Explore career opportunities and submit your VFX showreel or portfolio to DigiBricks Entertainment Pvt. Ltd. in Kochi, Kerala.",
  path: "/careers",
});

const DISCIPLINE_AREAS = [
  {
    title: "2D / 3D Compositing",
    detail: "Multi-pass live-action integration, keying, clean plates, and final color-consistent shot delivery.",
  },
  {
    title: "Rotoscoping, Paint & Matchmove",
    detail: "Frame-accurate roto, wire/marker removal, clean-plate generation, and 3D camera tracking.",
  },
  {
    title: "3D Generalist, FX & Modeling",
    detail: "Hard-surface/organic asset builds, lighting, simulations, and look development for film & commercial work.",
  },
  {
    title: "Production & Pipeline Coordination",
    detail: "Shot bidding, artist scheduling, client delivery tracking, and creative department coordination.",
  },
];

export default function CareersPage() {
  return (
    <section className="bg-bg-primary pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-4xl pb-12 border-b border-border-subtle">
          <h1 className="text-page-title text-text-heading">
            Build memorable cinema frames from Kochi.
          </h1>
          <p className="mt-5 max-w-[60ch] text-base sm:text-[17px] leading-relaxed text-text-body">
            DigiBricks brings together compositors, CG artists, prep specialists, and technical supervisors working across Malayalam, Tamil, Hindi, and commercial productions.
          </p>
        </div>

        {/* HR Desk & LinkedIn */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-3xl font-bold uppercase text-text-heading">
              Showreel &amp; resume submissions
            </h2>
            <p className="max-w-[60ch] text-[15px] leading-relaxed text-text-body">
              Send your updated CV along with a concise online showreel link (YouTube, Vimeo, or ArtStation) clearly stating your specific role and shot breakdown in each clip.
            </p>

            <ul className="divide-y divide-border-subtle border-y border-border-subtle text-sm text-text-body">
              <li className="py-3.5 flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 bg-crimson shrink-0" aria-hidden="true" />
                <span>Include your primary discipline and years of studio experience in the email subject line.</span>
              </li>
              <li className="py-3.5 flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 bg-crimson shrink-0" aria-hidden="true" />
                <span>Attach a PDF resume and link to a breakdown-annotated reel rather than large raw video files.</span>
              </li>
              <li className="py-3.5 flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 bg-crimson shrink-0" aria-hidden="true" />
                <span>Studio operations &amp; hiring take place in Kochi, Kerala (Chembumukku &amp; Vazhakkala).</span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`mailto:${COMPANY.contacts.careers.email}?subject=${encodeURIComponent("Application & Showreel — DigiBricks VFX")}`}
                className="inline-flex h-12 items-center gap-2 bg-crimson px-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-crimson-deep transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email {COMPANY.contacts.careers.email}</span>
              </a>

              <a
                href={`tel:${COMPANY.contacts.careers.phoneRaw}`}
                className="inline-flex h-12 items-center gap-2 border border-border-subtle px-5 text-[13px] font-semibold tabular-nums text-text-heading hover:border-crimson transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                <span>HR Desk: {COMPANY.contacts.careers.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-border-subtle lg:pl-12 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="meta-label text-crimson-text">Active Hiring Channel</p>
              <h2 className="font-display text-3xl font-bold uppercase text-text-heading">
                Live role updates on LinkedIn
              </h2>
              <p className="text-sm leading-relaxed text-text-body">
                DigiBricks regularly posts current openings (such as Compositors, AI Artists, Creative Leads, and Recruiters in Kochi) directly on the official company LinkedIn page.
              </p>
            </div>

            <div className="space-y-4 border-t border-border-subtle pt-5">
              <a
                href={COMPANY.socials.find((s) => s.name === "LinkedIn")?.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-full items-center justify-between border border-border-subtle px-5 text-[13px] font-semibold uppercase tracking-[0.14em] text-text-heading hover:border-crimson hover:text-crimson-text transition-colors"
              >
                <span>View DigiBricks on LinkedIn</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/academy"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-crimson-text editorial-link"
              >
                <span>Looking to train before applying? Explore DigiBricks VFX Academy</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Disciplines */}
        <div className="mt-20 border-t border-border-subtle pt-12 divide-y divide-border-subtle border-b">
          {DISCIPLINE_AREAS.map((area) => (
            <div
              key={area.title}
              className="grid grid-cols-1 gap-2 py-6 md:grid-cols-12 md:items-baseline"
            >
              <h3 className="md:col-span-5 font-display text-2xl font-bold uppercase text-text-heading">
                {area.title}
              </h3>
              <p className="md:col-span-7 text-sm leading-relaxed text-text-body">
                {area.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
