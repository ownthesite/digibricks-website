export interface LeaderProfile {
  id: string;
  name: string;
  initials: string;
  verifiedRole: string;
  clientSuppliedTitleNote: string;
  bio: string;
  careerMilestones: string[];
  creditsHighlight: string[];
  portrait: string;
  portraitAlt: string;
}

export const LEADERSHIP: LeaderProfile[] = [
  {
    id: "anish-dayanandan",
    name: "Anish Dayanandan",
    initials: "AD",
    verifiedRole: "Co-Founder & Managing Director · VFX Supervisor",
    clientSuppliedTitleNote:
      "Career timeline and roles verified against DigiBricks Entertainment 2026 Portfolio Brochure (p. 3), Kerala State Film Awards stage credentials, and trade interviews.",
    bio: "Anish Dayanandan began his career between 2006 and 2009 working across leading animation and visual effects pipelines including Gemini, Rhythm & Hues, and Green Gold in Malayalam and Bollywood cinema. Returning to Kerala to build regional feature film craft, he founded Digital Carving in 2009, expanded into Digital Bricks in 2015, and incorporated Digibricks Entertainment Pvt. Ltd. in 2019.",
    careerMilestones: [
      "Gemini, Rhythm & Hues, and Green Gold (2006–2009)",
      "Founder, Digital Carving (2009) & Digital Bricks (2015)",
      "Director, Digibricks Entertainment Pvt. Ltd. (2019–Present)",
    ],
    creditsHighlight: [
      "51st Kerala State Film Award — Best VFX (Love, 2020)",
      "53rd Kerala State Film Award — Best VFX (Vazhakku, 2022)",
      "Raayan (2024) — VFX Supervision",
      "Bramayugam, Thallumaala & Lucifer",
    ],
    portrait: "/images/team/anish-dayanandan.webp",
    portraitAlt:
      "Studio portrait of Anish Dayanandan, Co-Founder and Managing Director of DigiBricks Entertainment",
  },
  {
    id: "sumesh-gopal",
    name: "Sumesh Gopal",
    initials: "SG",
    verifiedRole: "Co-Founder & VFX Supervisor",
    clientSuppliedTitleNote:
      "Career timeline and roles verified against DigiBricks Entertainment 2026 Portfolio Brochure (p. 3), Kerala State Film Awards citations, and feature film end credits.",
    bio: "Active as a visual effects director and supervisor since 2008, Sumesh Gopal started his industry journey at Reliance Media Works (2008–2009) before co-founding Digital Carving in 2009 alongside Anish Dayanandan. Through Digital Bricks (2015–2019) and Digibricks Entertainment Pvt. Ltd. (2019–present), he leads script-to-screen supervision and on-set VFX pipelines across Malayalam, Tamil, Hindi, and Kannada cinema.",
    careerMilestones: [
      "Reliance Media Works (2008–2009)",
      "Co-Founder, Digital Carving (2009–2014) & Digital Bricks (2015–2019)",
      "VFX Director & Supervisor, Digibricks Entertainment Pvt. Ltd. (2019–Present)",
    ],
    creditsHighlight: [
      "51st Kerala State Film Award — Best VFX (Love, 2020)",
      "53rd Kerala State Film Award — Best VFX (Vazhakku, 2022)",
      "Raayan (2024) & Dies Irae (2025)",
      "2018 – Everyone Is A Hero & Bramayugam",
    ],
    portrait: "/images/team/sumesh-gopal.webp",
    portraitAlt:
      "Studio portrait of Sumesh Gopal, Co-Founder and VFX Supervisor at DigiBricks Entertainment",
  },
];
