import { COMPANY } from "@/content/company";
import { Reveal } from "./Reveal";

export function CollaboratorsSection() {
  return (
    <section className="border-t border-[#D4D1C8] bg-[#EAE8E2] text-[#0B0B0D] py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end pb-10 border-b border-[#D4D1C8]">
            <div className="lg:col-span-7">
              <h2 className="text-section-title text-[#0B0B0D]">
                Production banners &amp; brand partners.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm leading-relaxed text-[#3F3F46]">
              Film production houses and commercial brands connected to DigiBricks&apos; verified theatrical filmography and experiential archive.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-4">
            <h3 className="meta-label text-[#B11B2E]">Cinema Production Banners</h3>
            <div className="flex flex-wrap gap-x-6 gap-y-3 border-t border-[#D4D1C8] pt-4">
              {COMPANY.collaborators.productionHouses.map((banner) => (
                <span
                  key={banner}
                  className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#0B0B0D]"
                >
                  {banner}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 lg:border-l lg:border-[#D4D1C8] lg:pl-10 space-y-4">
            <h3 className="meta-label text-[#B11B2E]">Commercial &amp; Experiential</h3>
            <div className="flex flex-wrap gap-x-5 gap-y-2.5 border-t border-[#D4D1C8] pt-4">
              {COMPANY.collaborators.brands.map((brand) => (
                <span
                  key={brand}
                  className="text-sm font-semibold uppercase tracking-[0.08em] text-[#3F3F46]"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
