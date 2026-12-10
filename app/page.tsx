import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProofStackSection } from "@/components/sections/ProofStackSection";
import { DiscoveryGallerySection } from "@/components/sections/DiscoveryGallerySection";
import { BreakdownsSection } from "@/components/sections/BreakdownsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { AwardsSection } from "@/components/sections/AwardsSection";
import { StudioIntroSection } from "@/components/sections/StudioIntroSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = buildPageMetadata({
  title: "DigiBricks — Award-Winning Visual Effects Studio & VFX Academy | Kochi",
  description:
    "DigiBricks Entertainment Pvt. Ltd. is an award-recognized visual effects, CGI, animation, immersive media studio, and practical VFX Academy in Kochi, Kerala, active since 2009.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProofStackSection />
      <DiscoveryGallerySection />
      <BreakdownsSection />
      <ServicesSection />
      <AwardsSection />
      <StudioIntroSection />
      <FinalCtaSection />
    </>
  );
}
