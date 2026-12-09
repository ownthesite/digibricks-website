import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AWARDS } from "@/content/awards";
import { Reveal } from "./Reveal";

export function AwardsSection() {
  const latestAward = AWARDS[0];
  const inauguralAward = AWARDS[1];

  return (
    <section
      id="awards"
      className="border-t border-[#26262B] bg-[#09090B] text-[#F4F3EF] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0 lg:items-start">
          {/* Left: Official Recognition Copy & Dual Award Ledger */}
          <Reveal className="lg:col-span-6 lg:pr-14 space-y-8">
            <div className="space-y-4">
              <p className="meta-label text-[#F0445E]">
                Two-Time State Honours · Best Visual Effects
              </p>
              <h2 className="text-section-title text-[#F4F3EF]">
                State recognition for invisible film craft.
              </h2>
              <p className="max-w-[58ch] text-base sm:text-[17px] leading-relaxed text-[#B4B4BC]">
                Recognized twice at the Kerala State Film Awards within three editions — first for <span className="text-[#F4F3EF] font-medium">Love (2020)</span> and again for <span className="text-[#F4F3EF] font-medium">Vazhakku (2022)</span> — honouring seamless compositing and atmospheric storytelling crafted in Kochi.
              </p>
            </div>

            <div className="divide-y divide-[#26262B] border-y border-[#26262B]">
              {[latestAward, inauguralAward].filter(Boolean).map((award) => (
                <div key={award.id} className="py-5 space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="meta-label text-[#F0445E]">
                      {award.ceremony}
                    </span>
                    <span className="meta-label text-[#84848E] tabular-nums">
                      Award Year {award.awardYear}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <Link
                      href={`/work/${award.filmSlug}`}
                      className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#F4F3EF] hover:text-[#F0445E] transition-colors"
                    >
                      {award.filmTitle}
                    </Link>
                    <span className="text-xs text-[#D4D4DC]">
                      {award.category}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#A1A1AA]">
                    {award.recipientsCited}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <Link
                href="/about#recognition"
                className="inline-flex h-12 items-center gap-2 bg-crimson px-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-crimson-deep"
              >
                <span>View Ceremony Archive</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={`/work/${latestAward.filmSlug}`}
                className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F4F3EF] editorial-link hover:text-[#F0445E] transition-colors"
              >
                Inspect {latestAward.filmTitle}
              </Link>
              {inauguralAward ? (
                <Link
                  href={`/work/${inauguralAward.filmSlug}`}
                  className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F4F3EF] editorial-link hover:text-[#F0445E] transition-colors"
                >
                  Inspect {inauguralAward.filmTitle}
                </Link>
              ) : null}
            </div>
          </Reveal>

          {/* Right: Authentic Ceremony Photography & State Award Plates */}
          <Reveal
            variant="curtain"
            delay={0.1}
            className="lg:col-span-6 lg:border-l lg:border-[#26262B] lg:pl-14 space-y-6"
          >
            <div className="space-y-2 border border-[#26262B] bg-[#131316]">
              <div className="relative aspect-[3/2] w-full overflow-hidden">
                <Image
                  src={latestAward.ceremonyImage}
                  alt={latestAward.ceremonyImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-[#26262B] px-4 py-3">
                <span className="meta-label text-[#F4F3EF]">
                  Anish Dayanandan &amp; Sumesh Gopal · 53rd State Film Awards
                </span>
                <span className="meta-label text-[#F0445E]">Vazhakku (2022)</span>
              </div>
            </div>

            {inauguralAward ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center border border-[#26262B] bg-[#131316] p-3">
                <div className="sm:col-span-6 relative aspect-[3/2] w-full overflow-hidden border border-[#26262B]">
                  <Image
                    src={inauguralAward.ceremonyImage}
                    alt={inauguralAward.ceremonyImageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 24vw"
                    className="object-cover"
                  />
                </div>
                <div className="sm:col-span-6 space-y-2 px-2">
                  <p className="meta-label text-[#F0445E]">
                    {inauguralAward.ceremony}
                  </p>
                  <h3 className="font-display text-2xl font-bold uppercase text-[#F4F3EF]">
                    {inauguralAward.filmTitle} ({inauguralAward.awardYear})
                  </h3>
                  <p className="text-xs leading-relaxed text-[#A1A1AA]">
                    First Kerala State Film Award for Best Visual Effects earned by the DigiBricks co-founders.
                  </p>
                </div>
              </div>
            ) : null}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
