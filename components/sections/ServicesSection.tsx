"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/content/services";
import { ChromaBlurTransition } from "@/components/ui/podie/ChromaBlurTransition";
import { MaskedTextReveal } from "@/components/motion/CinematicText";
import { cn } from "@/lib/utils";

const DISCIPLINE_VISUALS: Record<
  string,
  { src: string; alt: string; frameLabel: string }
> = {
  "visual-effects": {
    src: "/images/breakdowns/mollywood-times-wave-after.webp",
    alt: "Mollywood Times composited storm sequence by DigiBricks",
    frameLabel: "Bluescreen Extraction & Ocean Storm Comp · Mollywood Times",
  },
  "cgi-3d-animation": {
    src: "/images/breakdowns/mollywood-times-mansion-after.webp",
    alt: "3D architectural mansion extension for Mollywood Times",
    frameLabel: "3D Modeling, Look-Dev & Lighting · Heritage Set Extension",
  },
  "compositing-matchmoving": {
    src: "/videos/love-reel.webp",
    alt: "Love Malayalam film compositing and split-frame working frame",
    frameLabel: "51st State Award Winner · Multi-Layer Invisible Comp",
  },
  "roto-paint-cleanup": {
    src: "/images/breakdowns/mollywood-times-wave-before.webp",
    alt: "Original onset plate showing crew, bluescreen, and wind fans before cleanup",
    frameLabel: "Frame-Accurate Rig, Fan & Crew Paint Cleanup",
  },
  "pre-production-concept": {
    src: "/videos/maari-2-reel.webp",
    alt: "Maari 2 VFX sequence concept and set planning frame",
    frameLabel: "Pre-Production Sequence Planning · Feature Film Scope",
  },
  "commercial-immersive-media": {
    src: "/videos/vr-360-reel.webp",
    alt: "360 degree Virtual Reality showcase frame",
    frameLabel: "360° VR, Stereoscopy & Commercial Installations",
  },
};

/**
 * ACT 05 — THE CAPABILITIES: Typographic interactive service explorer with reactive
 * visual frame preview (ChromaBlurTransition) and progressive inline deliverables.
 */
export function ServicesSection() {
  const [activeId, setActiveId] = useState(SERVICE_CATEGORIES[0].id);

  const activeService =
    SERVICE_CATEGORIES.find((s) => s.id === activeId) ?? SERVICE_CATEGORIES[0];
  const activeVisual =
    DISCIPLINE_VISUALS[activeService.id] ??
    DISCIPLINE_VISUALS["visual-effects"];

  return (
    <section
      id="capabilities"
      aria-label="Act 05 — Studio VFX Capabilities"
      className="scroll-mt-[84px] border-t border-border-subtle bg-bg-primary text-text-body py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end pb-10 border-b border-border-subtle">
          <div className="lg:col-span-8">
            <MaskedTextReveal>
              <p className="meta-label text-crimson-text mb-3">
                Act 05 · Studio Capabilities
              </p>
              <h2 className="text-section-title text-text-heading">
                Imagination. Engineered.
              </h2>
            </MaskedTextReveal>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-text-heading editorial-link hover:text-crimson transition-colors"
            >
              <span>Full 3-Stage Pipeline &amp; Specs</span>
              <ArrowRight className="h-4 w-4 text-crimson" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Interactive Discipline List */}
          <div className="lg:col-span-7 divide-y divide-border-subtle border-y border-border-subtle">
            {SERVICE_CATEGORIES.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <div key={service.id} className="transition-colors">
                  <button
                    type="button"
                    data-cursor="link"
                    onClick={() => setActiveId(service.id)}
                    onMouseEnter={() => setActiveId(service.id)}
                    aria-expanded={isSelected}
                    className={cn(
                      "w-full py-5 sm:py-6 text-left flex items-center justify-between gap-4 cursor-pointer transition-colors group",
                      isSelected ? "text-text-heading" : "text-text-body"
                    )}
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                      <span
                        className={cn(
                          "meta-label shrink-0 transition-colors",
                          isSelected ? "text-crimson" : "text-text-muted"
                        )}
                      >
                        {service.number}
                      </span>
                      <h3
                        className={cn(
                          "font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase leading-[0.94] tracking-tight transition-colors",
                          isSelected
                            ? "text-crimson"
                            : "text-text-heading group-hover:text-crimson"
                        )}
                      >
                        {service.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:inline meta-label text-text-muted">
                        {service.phase}
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-300",
                          isSelected
                            ? "rotate-180 text-crimson"
                            : "text-text-muted"
                        )}
                        aria-hidden="true"
                      />
                    </div>
                  </button>

                  {isSelected ? (
                    <div className="pb-6 pl-9 sm:pl-12 space-y-4">
                      <p className="max-w-[54ch] text-sm sm:text-[15px] leading-relaxed text-text-body">
                        {service.shortDescription}
                      </p>
                      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-xs font-medium text-text-heading"
                          >
                            <span
                              className="h-1.5 w-1.5 bg-crimson shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Reactive Visual Frame Viewport */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <div className="border border-border-subtle bg-[#0B0B0D] overflow-hidden">
              <ChromaBlurTransition transitionKey={activeService.id}>
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={activeVisual.src}
                    alt={activeVisual.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="meta-label text-[#F5F4F0]">
                      {activeVisual.frameLabel}
                    </span>
                  </div>
                </div>
              </ChromaBlurTransition>

              <div className="p-5 bg-bg-card border-t border-border-subtle space-y-3">
                <p className="meta-label text-crimson-text">
                  {activeService.phase} · Scope {activeService.number}
                </p>
                <p className="text-sm leading-relaxed text-text-body">
                  {activeService.detailedDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
