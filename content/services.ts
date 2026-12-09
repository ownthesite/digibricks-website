export type PipelinePhase = "Pre-Production" | "Production" | "Post-Production";

export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  phase: PipelinePhase;
  shortDescription: string;
  detailedDescription: string;
  deliverables: string[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "visual-effects",
    number: "01",
    title: "Visual Effects",
    phase: "Post-Production",
    shortDescription:
      "Invisible set extensions, atmospheric enhancements, and high-impact sequences engineered for feature films and broadcast commercials.",
    detailedDescription:
      "From script-level VFX supervision to final theatrical frames, our team integrates digital environments, atmospheric simulations, and seamless visual storytelling into live-action cinema and brand spots.",
    deliverables: [
      "On-Set VFX Supervision",
      "Feature Film & Commercial VFX",
      "Set Extensions & Sky Replacements",
      "Matte Extraction & Integration",
    ],
  },
  {
    id: "cgi-3d-animation",
    number: "02",
    title: "CGI & 3D Animation",
    phase: "Production",
    shortDescription:
      "Photorealistic 3D assets, stylized animation, and custom motion graphics designed for cinematic and commercial pipelines.",
    detailedDescription:
      "Our 2D and 3D production specialists build realistic props, environments, and animated sequences tailored for live-action integration or standalone animated storytelling.",
    deliverables: [
      "3D Modeling & Asset Creation",
      "3D & 2D Animation",
      "Motion Graphics & Title Design",
      "Photorealistic Lighting & Shading",
    ],
  },
  {
    id: "compositing-matchmoving",
    number: "03",
    title: "Compositing & Matchmoving",
    phase: "Post-Production",
    shortDescription:
      "Multi-layer 2D and 3D compositing paired with precision camera tracking to lock digital elements seamlessly into live plates.",
    detailedDescription:
      "We combine live-action photography, CG renders, and matte paintings into cohesive frames while preserving natural lens distortion, grain, and downstream DI color fidelity.",
    deliverables: [
      "2D & 3D Live-Action Compositing",
      "2D & 3D Camera Tracking",
      "Matchmoving & Object Tracking",
      "Color-Space Consistent Delivery",
    ],
  },
  {
    id: "roto-paint-cleanup",
    number: "04",
    title: "Rotoscoping, Paint & Cleanup",
    phase: "Post-Production",
    shortDescription:
      "Frame-accurate rotoscoping, clean-plate generation, and rig, wire, and marker removal preserving original plate integrity.",
    detailedDescription:
      "Our background prep specialists meticulously reconstruct occluded regions, extract crisp mattes, and clear modern rigs, wires, dust, and tracking markers for colorists and compositors.",
    deliverables: [
      "Precision Rotoscoping",
      "Clean-Plate Generation",
      "Wire, Rig & Marker Removal",
      "Dust & Scratch Restoration",
    ],
  },
  {
    id: "pre-production-concept",
    number: "05",
    title: "Pre-Production & Concept Development",
    phase: "Pre-Production",
    shortDescription:
      "Early script collaboration, storyboarding, concept art, and character evolution that align creative ambition with production budgets.",
    detailedDescription:
      "Before cameras roll, we partner with directors and agencies to visualize complex sequences through storyboards, character development, and contemporary visual concepts.",
    deliverables: [
      "Concept Cultivation",
      "Storyboard Creation",
      "Character Evolution & Mascot Design",
      "VFX Breakdown & Script Planning",
    ],
  },
  {
    id: "commercial-immersive-media",
    number: "06",
    title: "Commercial & Immersive Media",
    phase: "Production",
    shortDescription:
      "Matte painting, 3D stereoscopy, Augmented Reality, and Virtual Reality installations for brands, expos, and specialty venues.",
    detailedDescription:
      "Extending beyond theatrical screens, DigiBricks builds interactive AR/VR experiences, stereoscopic 3D attractions, and 360-degree media for live events and commercial campaigns.",
    deliverables: [
      "Digital Matte Painting",
      "3D Stereoscopy & 4D Venue Media",
      "Augmented Reality (AR) Experiences",
      "Interactive Virtual Reality (VR) & 360°",
    ],
  },
];

export const PIPELINE_PHASES: {
  phase: PipelinePhase;
  step: string;
  headline: string;
  summary: string;
  capabilities: string[];
}[] = [
  {
    phase: "Pre-Production",
    step: "Stage 01",
    headline: "Visualizing Before Frame One",
    summary:
      "Directors and producers engage DigiBricks early in scripting to map shot complexity, build storyboards, and establish concept art and character designs.",
    capabilities: [
      "Concept Development & Visual Lookbooks",
      "Director & Commercial Storyboarding",
      "Character Evolution & Brand Mascot Design",
      "Script-Stage Shot Planning & Supervision",
    ],
  },
  {
    phase: "Production",
    step: "Stage 02",
    headline: "Assets, Animation & Immersive Craft",
    summary:
      "Our Kochi production team executes 2D/3D digital assets, matte paintings, stereoscopic depth passes, and real-time AR/VR installations.",
    capabilities: [
      "2D Production & Image Manipulation",
      "3D Modeling, Rigging & Animation",
      "Digital Matte Painting & Set Extensions",
      "3D Stereoscopy, Augmented Reality & Virtual Reality",
    ],
  },
  {
    phase: "Post-Production",
    step: "Stage 03",
    headline: "Precision Prep, Tracking & Final Comp",
    summary:
      "From clean plates and wire removal to complex multi-pass compositing, every frame is engineered to survive downstream DI grading and big-screen projection.",
    capabilities: [
      "BG Prep, Rotoscoping & Matte Extraction",
      "Clean-Plate Generation, Marker & Wire Removal",
      "2D & 3D Camera Tracking / Matchmoving",
      "Film & Commercial 2D/3D Compositing",
    ],
  },
];
