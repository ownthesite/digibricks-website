import type { BreakdownComparisonPair } from "@/components/media/VfxBreakdownSlider";

export interface BreakdownPlateItem extends BreakdownComparisonPair {
  filmTitle: string;
  filmSlug: string;
  releaseYear: number;
  technique: string;
}

export const VERIFIED_BREAKDOWNS: BreakdownPlateItem[] = [
  {
    id: "mollywood-times-wave",
    filmTitle: "Mollywood Times",
    filmSlug: "mollywood-times",
    releaseYear: 2026,
    technique: "Bluescreen Extraction, Crew Removal & Ocean Simulation Comp",
    title: "Ocean Storm — Bluescreen Environment Replacement",
    beforeImage: "/images/breakdowns/mollywood-times-wave-before.webp",
    afterImage: "/images/breakdowns/mollywood-times-wave-after.webp",
    beforeLabel: "Raw Beach Plate",
    afterLabel: "Final VFX Composite",
    description:
      "Filmed on location against a portable bluescreen rig with wind fans and crew. DigiBricks keyed the subject cleanly, painted out equipment and crew, and composited towering breaking surf matched to natural daylight.",
  },
  {
    id: "mollywood-times-mansion",
    filmTitle: "Mollywood Times",
    filmSlug: "mollywood-times",
    releaseYear: 2026,
    technique: "3D Architectural Set Extension, Look-Dev & Aerial Atmospheric Integration",
    title: "Heritage Mansion — Upper-Storey Architectural Extension",
    beforeImage: "/images/breakdowns/mollywood-times-mansion-before.webp",
    afterImage: "/images/breakdowns/mollywood-times-mansion-after.webp",
    beforeLabel: "Practical Single-Storey Set",
    afterLabel: "Extended 3D Mansion Frame",
    description:
      "Blue markers draped over the practical single-storey veranda guided camera tracking before 3D modeling added colonial gables, chimneys, dormers, and pitched slate roofing graded seamlessly into lens flare and foliage.",
  },
];
