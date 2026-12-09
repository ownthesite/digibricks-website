import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import { COMPANY } from "@/content/company";
import { LEADERSHIP } from "@/content/team";
import { AWARDS } from "@/content/awards";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = buildPageMetadata({
  title: "About DigiBricks — Studio Story, Leadership & Recognition",
  description:
    "Discover DigiBricks Entertainment Pvt. Ltd., founded in 2009 in Kerala, led by Anish Dayanandan and Sumesh Gopal, with two Kerala State Film Awards for Best Visual Effects.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="bg-bg-primary pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          {/* Opening Spread */}
          <div className="max-w-4xl pb-14 border-b border-border-subtle">
            <h1 className="text-page-title text-text-heading">
              Bringing visual effects craft home to Kerala since 2009.
            </h1>
            <p className="mt-6 max-w-[60ch] text-base sm:text-[17px] leading-relaxed text-text-body">
              {COMPANY.introSummary}
            </p>
          </div>

          {/* Studio Story */}
          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-section-title text-text-heading">
                Independent craft built for theatrical scale.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6 text-[15px] sm:text-base leading-relaxed text-text-body">
              {COMPANY.longStory.map((paragraph, i) => (
                <p key={i} className="max-w-[65ch]">
                  {paragraph}
                </p>
              ))}

              <dl className="divide-y divide-border-subtle border-y border-border-subtle pt-2">
                {COMPANY.qualitativeHighlights.map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-baseline"
                  >
                    <dt className="sm:col-span-4 meta-label text-crimson-text">
                      {item.label}
                    </dt>
                    <dd className="sm:col-span-8">
                      <p className="font-display text-2xl font-bold uppercase text-text-heading">
                        {item.value}
                      </p>
                      <p className="mt-0.5 text-xs text-text-body">{item.detail}</p>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Leadership */}
          <div className="mt-24 border-t border-border-subtle pt-16">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4 space-y-3">
                <h2 className="text-section-title text-text-heading">
                  Artists leading the pipeline.
                </h2>
                <p className="text-sm leading-relaxed text-text-body">
                  Meet the studio co-founders guiding DigiBricks&apos; evolution from Digital Carving (2009) and Digital Bricks (2015) into Digibricks Entertainment Pvt. Ltd.
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-border-subtle border-y border-border-subtle lg:border-l lg:border-border-subtle lg:pl-12">
                {LEADERSHIP.map((leader) => (
                  <article key={leader.id} className="py-10 grid grid-cols-1 gap-8 sm:grid-cols-12 sm:items-start">
                    <div className="sm:col-span-4 relative aspect-[4/5] w-full overflow-hidden border border-border-subtle bg-[#131316]">
                      <Image
                        src={leader.portrait}
                        alt={leader.portraitAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, 240px"
                        className="object-cover object-top"
                      />
                    </div>

                    <div className="sm:col-span-8 space-y-5">
                      <div>
                        <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-text-heading">
                          {leader.name}
                        </h3>
                        <p className="mt-1 meta-label text-crimson-text">
                          {leader.verifiedRole}
                        </p>
                      </div>

                      <p className="max-w-[62ch] text-[15px] leading-relaxed text-text-body">
                        {leader.bio}
                      </p>

                      <div className="border-t border-border-subtle pt-4">
                        <p className="meta-label text-text-muted mb-2">Studio Milestones</p>
                        <ul className="space-y-1.5 text-xs text-text-body">
                          {leader.careerMilestones.map((step) => (
                            <li key={step} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 bg-crimson shrink-0" aria-hidden="true" />
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs text-text-heading pt-1">
                        {leader.creditsHighlight.map((credit) => (
                          <li key={credit} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 bg-crimson shrink-0" aria-hidden="true" />
                            <span>{credit}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="text-[11px] text-text-muted">
                        {leader.clientSuppliedTitleNote}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Award Recognition */}
          <div
            id="recognition"
            className="mt-24 border-t border-border-subtle pt-16 space-y-8"
          >
            {AWARDS.map((award) => (
              <div
                key={award.id}
                className="bg-[#09090B] text-[#F4F3EF] border border-[#26262B] p-6 sm:p-10 lg:p-14"
              >
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-7 space-y-5">
                    <p className="meta-label text-[#F0445E]">
                      {award.ceremony} · {award.category}
                    </p>
                    <h2 className="text-section-title text-[#F4F3EF]">
                      State recognition for {award.filmTitle} ({award.awardYear}).
                    </h2>
                    <p className="max-w-[62ch] text-[15px] leading-relaxed text-[#B4B4BC]">
                      {award.summary}
                    </p>

                    <dl className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3 border-y border-[#26262B] py-5 text-sm">
                      <div>
                        <dt className="meta-label text-[#84848E]">Film</dt>
                        <dd className="mt-1.5 font-medium text-[#F4F3EF]">
                          <Link href={`/work/${award.filmSlug}`} className="hover:text-[#F0445E] transition-colors">
                            {award.filmTitle} ({award.awardYear})
                          </Link>
                        </dd>
                      </div>
                      <div>
                        <dt className="meta-label text-[#84848E]">Credited Recipients</dt>
                        <dd className="mt-1.5 font-medium text-[#F4F3EF]">
                          {award.recipientsCited}
                        </dd>
                      </div>
                      <div>
                        <dt className="meta-label text-[#84848E]">Ceremony</dt>
                        <dd className="mt-1.5 font-medium text-[#F4F3EF]">
                          {award.announcedDate} · {award.ceremonyDate}
                        </dd>
                      </div>
                    </dl>

                    <p className="max-w-[65ch] text-xs text-[#84848E]">
                      {award.recipientClarification}
                    </p>
                  </div>

                  <div className="lg:col-span-5 space-y-4">
                    <div className="relative aspect-[3/2] w-full overflow-hidden border border-[#26262B] bg-[#131316]">
                      <Image
                        src={award.ceremonyImage}
                        alt={award.ceremonyImageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {award.galleryImages.slice(0, 2).map((photo) => (
                        <div
                          key={photo.src}
                          className="relative aspect-[3/2] overflow-hidden border border-[#26262B] bg-[#131316]"
                        >
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            sizes="(max-width: 1024px) 50vw, 20vw"
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Locations & Careers */}
          <div className="mt-20 border-t border-border-subtle pt-14 grid grid-cols-1 gap-10 lg:grid-cols-3">
            <div className="space-y-2 border-b border-border-subtle pb-6 lg:border-b-0 lg:pb-0">
              <p className="meta-label text-crimson-text">Operational Studio</p>
              <h3 className="font-display text-2xl font-bold uppercase text-text-heading">
                {COMPANY.offices.kochi.label}
              </h3>
              <p className="text-sm leading-relaxed text-text-body">
                {COMPANY.offices.kochi.street}, {COMPANY.offices.kochi.city}
              </p>
              <p className="text-xs text-text-muted pt-1">
                {COMPANY.offices.kochi.corporateNote}
              </p>
              <p className="text-xs text-text-muted pt-0.5">
                {COMPANY.offices.kochiHiringNote}
              </p>
            </div>

            <div className="space-y-2 border-b border-border-subtle pb-6 lg:border-b-0 lg:border-l lg:border-border-subtle lg:pl-8 lg:pb-0">
              <p className="meta-label text-crimson-text">Registered Office</p>
              <h3 className="font-display text-2xl font-bold uppercase text-text-heading">
                {COMPANY.offices.palakkad.label}
              </h3>
              <p className="text-sm leading-relaxed text-text-body">
                {COMPANY.offices.palakkad.street}, {COMPANY.offices.palakkad.city}
              </p>
            </div>

            <div className="space-y-4 lg:border-l lg:border-border-subtle lg:pl-8 flex flex-col justify-between">
              <div className="space-y-2">
                <p className="meta-label text-crimson-text">Join The Team</p>
                <h3 className="font-display text-2xl font-bold uppercase text-text-heading">
                  Careers at DigiBricks
                </h3>
                <p className="text-sm leading-relaxed text-text-body">
                  Compositors, CG generalists, FX artists, and coordinators are welcome to share their showreels.
                </p>
              </div>
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 text-sm font-semibold text-crimson-text editorial-link"
              >
                <span>Explore Careers</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <FinalCtaSection />
    </>
  );
}
