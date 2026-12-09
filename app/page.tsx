import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedWorksSection } from "@/components/sections/FeaturedWorksSection";
import { StudioIntroSection } from "@/components/sections/StudioIntroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { BreakdownsSection } from "@/components/sections/BreakdownsSection";
import { AwardsSection } from "@/components/sections/AwardsSection";
import { CollaboratorsSection } from "@/components/sections/CollaboratorsSection";
import { AcademyPromoSection } from "@/components/sections/AcademyPromoSection";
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
      <FeaturedWorksSection />
      <BreakdownsSection />
      <ServicesSection />
      <AwardsSection />
      <AcademyPromoSection />
      <StudioIntroSection />
      <CollaboratorsSection />
      <FinalCtaSection />
    </>
  );
}
