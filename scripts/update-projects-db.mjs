import fs from "node:fs";

// Preserve existing specialized metadata for the 46 baseline records by matching by id
const EXISTING_SPECIAL = {
  vazhakku: {
    director: "Sanal Kumar Sasidharan",
    productionCompany: "Parrot Mount Pictures & Tovino Thomas Productions",
    contribution: "Visual Effects — 53rd Kerala State Film Award (Best Visual Effects)",
    overview:
      "Malayalam independent drama whose visual effects earned Best Visual Effects recognition at the 53rd Kerala State Film Awards (award year 2022, announced July 2023) for Sumesh Gopal and Anish Dayanandan.",
    featured: true,
    featuredOrder: 1,
    awardBadge: "Kerala State Award · Best VFX",
    researchSources: [
      "https://www.digitalbricksvfx.com/",
      "https://www.cinemaexpress.com/malayalam/news/2023/Jul/21/53rd-kerala-state-film-awards-announced-heres-the-full-list-of-winners-45841.html",
    ],
    verificationStatus: "Verified — Official Brochure",
  },
  raayan: {
    contribution: "Principal Visual Effects Studio & VFX Supervision (Sumesh Gopal & Anish Dayanandan)",
    overview:
      "Tamil neo-noir action thriller directed by Dhanush and produced by Sun Pictures, featuring visual effects supervision by Sumesh Gopal and Anish Dayanandan under Digital Bricks.",
    featured: true,
    featuredOrder: 2,
    researchSources: ["https://en.wikipedia.org/wiki/Raayan"],
    verificationStatus: "Verified — Press & Film Credits",
  },
  bramayugam: {
    contribution: "Visual Effects Production",
    overview:
      "Black-and-white period folk-horror feature starring Mammootty and directed by Rahul Sadasivan, prominently featured in DigiBricks' 2026 portfolio brochure and Times of India studio interview.",
    featured: true,
    featuredOrder: 3,
    researchSources: [
      "https://timesofindia.indiatimes.com/entertainment/malayalam/movies/news/kerala-vfx-studio-excited-about-their-work-in-malayalam-tamil-and-hindi/amp_articleshow/105874141.cms",
    ],
    verificationStatus: "Verified — Official Brochure",
  },
  thallumaala: {
    contribution: "Visual Effects & Post-Production Support",
    overview:
      "High-energy Malayalam action comedy directed by Khalid Rahman, showcased in DigiBricks' 2026 studio portfolio and theatrical credits.",
    featured: true,
    featuredOrder: 4,
    researchSources: ["https://www.digitalbricksvfx.com/"],
    verificationStatus: "Verified — Official Brochure",
  },
  "bheeshma-parvam": {
    contribution: "Visual Effects",
    overview:
      "Malayalam crime drama directed by Amal Neerad, listed in DigiBricks' featured theatrical works and 2026 studio portfolio brochure.",
    featured: true,
    featuredOrder: 5,
    researchSources: ["https://www.digitalbricksvfx.com/"],
    verificationStatus: "Verified — Official Brochure",
  },
  lucifer: {
    contribution: "Visual Effects",
    overview:
      "Blockbuster Malayalam political action thriller directed by Prithviraj Sukumaran, featured in DigiBricks' 2026 portfolio brochure and official studio showcase.",
    featured: true,
    featuredOrder: 6,
    researchSources: [
      "https://www.digitalbricksvfx.com/",
      "https://www.digitalbricksvfx.com/downloads/db_brochure%20v01.pdf",
    ],
    verificationStatus: "Verified — Official Brochure",
  },
  "maari-2": {
    contribution: "Visual Effects (including sequences in the hit song 'Rowdy Baby')",
    overview:
      "Tamil action comedy starring Dhanush, with dedicated VFX breakdown footage published on DigiBricks' official YouTube channel and featured in the 2026 portfolio brochure.",
    coverImage: "/videos/maari-2-reel.webp",
    videoId: "maari-2-reel",
    featured: true,
    featuredOrder: 7,
    researchSources: [
      "https://www.digitalbricksvfx.com/",
      "https://www.youtube.com/watch?v=Yi8Zk2hoXug",
      "https://timesofindia.indiatimes.com/entertainment/malayalam/movies/news/kerala-vfx-studio-excited-about-their-work-in-malayalam-tamil-and-hindi/amp_articleshow/105874141.cms",
    ],
    verificationStatus: "Verified — Official YouTube",
  },
  "many-many-happy-returns": {
    productionCompany: "Monkey Business",
    contribution: "Visual Effects (featured on Team Digibricks VFX FDFS showcase)",
    overview:
      "2026 Malayalam theatrical release shared by Team Digibricks VFX on their official YouTube channel upon release.",
    featured: true,
    featuredOrder: 8,
    researchSources: ["https://www.youtube.com/shorts/KG7cTylCgb8"],
    verificationStatus: "Verified — Official YouTube",
  },
  "cosmic-samson": {
    productionCompany: "Weekend Blockbusters & D Group",
    contribution: "Visual Effects (featured on Team Digibricks VFX FDFS showcase)",
    overview:
      "2026 Malayalam release directed by Abhijith Joseph and highlighted by Team Digibricks VFX on their official YouTube channel.",
    featured: false,
    researchSources: ["https://www.youtube.com/shorts/eVYMx4ec1yo"],
    verificationStatus: "Verified — Official YouTube",
  },
  "hail-mary": {
    productionCompany: "Martin Prakkat Films & Green Room Cinemas",
    contribution: "Visual Effects (featured on Team Digibricks VFX FDFS showcase)",
    overview:
      "2026 Malayalam crime drama directed by Vishnu Revikumar, shared by Team Digibricks VFX upon theatrical debut.",
    featured: false,
    researchSources: ["https://www.youtube.com/shorts/_2ipDTgDLDQ"],
    verificationStatus: "Verified — Official YouTube",
  },
  "bachelor-party-deux": {
    productionCompany: "Amal Neerad Productions & Anwar Rasheed Entertainment",
    contribution: "Visual Effects (featured on Team Digibricks VFX FDFS showcase)",
    overview:
      "2026 Malayalam release directed by Amal Neerad, celebrated by Team Digibricks VFX on their official studio channel.",
    featured: false,
    researchSources: ["https://www.youtube.com/shorts/4kvys8y8_G4"],
    verificationStatus: "Verified — Official YouTube",
  },
  "mollywood-times": {
    contribution: "Set Extensions, Architectural Matte Extensions & Blue-Screen Ocean Compositing",
    overview:
      "2026 Malayalam dark comedy directed by Abhinav Sunder Nayak and starring Naslen; featured as a dedicated VFX breakdown case study inside DigiBricks' 2026 Portfolio Brochure (architectural building extensions and blue-screen ocean wave compositing).",
    featured: false,
    researchSources: ["https://www.digitalbricksvfx.com/"],
    verificationStatus: "Verified — Official Brochure",
  },
  "2018-everyone-is-a-hero": {
    contribution: "Visual Effects — India's Official Entry to the 96th Academy Awards",
    overview:
      "Acclaimed Malayalam survival drama directed by Jude Anthany Joseph and selected as India's official submission to the Academy Awards; highlighted as a milestone collaboration in DigiBricks' 2026 Portfolio Brochure.",
    featured: false,
    researchSources: ["https://www.digitalbricksvfx.com/"],
    verificationStatus: "Verified — Official Brochure",
  },
  love: {
    director: "Khalid Rahman",
    productionCompany: "Ashiq Usman Productions",
    contribution: "Visual Effects — 51st Kerala State Film Award Recognition & Official VFX Working Reel",
    overview:
      "Malayalam psychological thriller directed by Khalid Rahman. Recognized at the 51st Kerala State Film Awards (award year 2020), marking the DigiBricks team's first state honour for Visual Effects alongside an official VFX working reel on YouTube.",
    coverImage: "/videos/love-reel.webp",
    videoId: "love-reel",
    featured: false,
    awardBadge: "Kerala State Award · Best VFX",
    researchSources: [
      "https://www.digitalbricksvfx.com/",
      "https://www.youtube.com/watch?v=9x7c7pF9p_0",
    ],
    verificationStatus: "Verified — Official Brochure",
  },
  "por-dange": {
    language: "Tamil & Hindi",
    contribution: "Visual Effects (bilingual Tamil/Hindi release)",
    overview:
      "Bilingual action drama directed by Bejoy Nambiar (released as Por in Tamil and Dange in Hindi), included in DigiBricks' 2026 portfolio brochure and December 2023 press feature.",
    featured: false,
    researchSources: [
      "https://timesofindia.indiatimes.com/entertainment/malayalam/movies/news/kerala-vfx-studio-excited-about-their-work-in-malayalam-tamil-and-hindi/amp_articleshow/105874141.cms",
    ],
    verificationStatus: "Verified — Official Brochure",
  },
  "kaala-series": {
    contribution: "Visual Effects (credited alongside partner studios)",
    overview:
      "Hindi crime thriller series created and directed by Bejoy Nambiar for Disney+ Hotstar, carrying verified studio VFX credits for Digibricks Entertainment.",
    featured: false,
    researchSources: ["https://www.bollywoodhungama.com/"],
    verificationStatus: "Verified — Press & Film Credits",
  },
  "vaayai-moodi-pesavum": {
    title: "Vaayai Moodi Pesavum",
    language: "Tamil & Malayalam",
    productionCompany: "YNOT Studios & Radiance Media",
    contribution: "Visual Effects",
    overview:
      "Bilingual comedy directed by Balaji Mohan (released in Malayalam as Samsaram Aarogyathinu Haanikaram), featured in DigiBricks' 2026 portfolio brochure and official studio credits.",
    featured: false,
    researchSources: ["https://www.digitalbricksvfx.com/"],
    verificationStatus: "Verified — Official Brochure",
  },
};

// Brochure p.17-21 confirmed slugs
const BROCHURE_SLUGS = new Set([
  "bramayugam", "khalifa", "mollywood-times", "athimanoharam", "alappuzha-gymkhana",
  "adios-amigo", "dies-irae", "kondal", "rdx", "thallumaala", "2018-everyone-is-a-hero",
  "thundu", "cbi-5-the-brain", "aaraattu", "anweshippin-kandethum", "lucifer",
  "bheeshma-parvam", "maari-2", "christopher", "how-old-are-you", "kayamkulam-kochunni",
  "iyobinte-pusthakam", "charlie", "vaayai-moodi-pesavum", "maari", "nna-thaan-case-kodu",
  "mumbai-saga", "salute", "oru-thekkan-thallu-case", "kaashmora", "idhu-enna-maayam",
  "love", "varnyathil-aashanka", "vazhakku", "por-dange",
]);

const stats = JSON.parse(fs.readFileSync("_reports/optimization-stats.json", "utf8"));
const optBySlug = new Map(stats.movieOptimizations.map((m) => [m.slug, m]));

// Pull the GROUPS definitions by reading reconcile script metadata + CSV or embedding direct verified film list from movie-reconciliation.csv
const csvText = fs.readFileSync("_reports/movie-reconciliation.csv", "utf8").split("\n").slice(1);
// Parse simple CSV row respecting quotes
function parseCsvRow(line) {
  const out = [];
  let cur = "", inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
    else if (ch === '"') inQ = !inQ;
    else if (ch === ',' && !inQ) { out.push(cur); cur = ""; }
    else cur += ch;
  }
  out.push(cur);
  return out;
}

// Re-import GROUPS directly by evaluating array slice from scripts/reconcile-and-optimize.mjs
const scriptSrc = fs.readFileSync("scripts/reconcile-and-optimize.mjs", "utf8");
const mGroups = scriptSrc.match(/const GROUPS = (\[[\s\S]*?\n\]);/);
if (!mGroups) throw new Error("Could not extract GROUPS");
const GROUPS = new Function("return " + mGroups[1])();

const filmItems = [];
for (const g of GROUPS) {
  if (g.best === null || g.status.startsWith("excluded-")) continue;
  const opt = optBySlug.get(g.slug);
  if (!opt) throw new Error("Missing optimized image for " + g.slug);
  const publicPosterPath = "/" + opt.dest.replace(/^public\//, "");
  if (!fs.existsSync(opt.dest)) throw new Error("Missing file " + opt.dest);

  const sp = EXISTING_SPECIAL[g.slug] || {};
  const isBrochure = BROCHURE_SLUGS.has(g.slug);

  let verificationStatus = sp.verificationStatus;
  if (!verificationStatus) {
    if (isBrochure) verificationStatus = "Verified — Official Brochure";
    else if (g.status.startsWith("verified-site") || g.status.startsWith("existing-")) verificationStatus = "Verified — Official Website";
    else if (g.status === "verified-external") verificationStatus = "Verified — Press & Film Credits";
    else verificationStatus = "Verified — Official Studio Archive";
  }

  const baseSources = ["https://www.digitalbricksvfx.com/"];
  const researchSources = sp.researchSources ?? baseSources;

  const overview =
    sp.overview ??
    `${g.lang} feature film directed by ${g.director} (${g.year}), documented in DigiBricks' ${isBrochure ? "2026 official portfolio brochure and " : ""}verified studio production archive.`;

  const item = {
    id: g.slug,
    slug: g.slug,
    title: sp.title ?? g.title,
    releaseYear: g.year,
    category: "Feature Films",
    language: sp.language ?? g.lang,
    director: sp.director ?? g.director,
    productionCompany: sp.productionCompany ?? g.prod,
    contribution: sp.contribution ?? "Visual Effects",
    overview,
    posterImage: publicPosterPath,
    posterAlt: `${sp.title ?? g.title} (${g.year}) official theatrical poster — Visual Effects by DigiBricks`,
    ...(sp.coverImage ? { coverImage: sp.coverImage } : {}),
    ...(sp.videoId ? { videoId: sp.videoId } : {}),
    featured: Boolean(sp.featured),
    ...(sp.featuredOrder ? { featuredOrder: sp.featuredOrder } : {}),
    ...(sp.awardBadge ? { awardBadge: sp.awardBadge } : {}),
    researchSources,
    verificationStatus,
    assetPermissionStatus: isBrochure
      ? "Official 2026 Studio Brochure & Asset Archive (WebP optimized)"
      : "Official DigiBricks Asset Archive (WebP optimized)",
  };
  filmItems.push(item);
}

// Add Varnyathil Aashanka (2017) — verified in Brochure p.21 and existing /posters/varnyathil-aashanka.webp
filmItems.push({
  id: "varnyathil-aashanka",
  slug: "varnyathil-aashanka",
  title: "Varnyathil Aashanka",
  releaseYear: 2017,
  category: "Feature Films",
  language: "Malayalam",
  director: "Sidharth Bharathan",
  productionCompany: "Ashiq Usman Productions",
  contribution: "Visual Effects",
  overview:
    "Malayalam heist comedy directed by Sidharth Bharathan and featured in DigiBricks' 2026 Portfolio Brochure and official poster showcase.",
  posterImage: "/posters/varnyathil-aashanka.webp",
  posterAlt: "Varnyathil Aashanka (2017) official theatrical poster — Visual Effects by DigiBricks",
  featured: false,
  researchSources: ["https://www.digitalbricksvfx.com/"],
  verificationStatus: "Verified — Official Brochure",
  assetPermissionStatus: "Official DigiBricks Website & 2026 Brochure",
});

// Sort feature films: newest releaseYear first, then featured first, then alphabetical
filmItems.sort((a, b) => {
  if ((b.releaseYear ?? 0) !== (a.releaseYear ?? 0)) {
    return (b.releaseYear ?? 0) - (a.releaseYear ?? 0);
  }
  if (a.featured !== b.featured) return a.featured ? -1 : 1;
  return a.title.localeCompare(b.title);
});

function formatItem(it) {
  const lines = ["  {"];
  const pushStr = (k, v) => {
    if (v !== undefined) lines.push(`    ${k}: ${JSON.stringify(v)},`);
  };
  const pushRaw = (k, v) => {
    if (v !== undefined) lines.push(`    ${k}: ${v},`);
  };
  pushStr("id", it.id);
  pushStr("slug", it.slug);
  pushStr("title", it.title);
  pushRaw("releaseYear", it.releaseYear);
  pushStr("category", it.category);
  pushStr("language", it.language);
  pushStr("director", it.director);
  pushStr("productionCompany", it.productionCompany);
  pushStr("contribution", it.contribution);
  pushStr("overview", it.overview);
  pushStr("posterImage", it.posterImage);
  pushStr("posterAlt", it.posterAlt);
  pushStr("coverImage", it.coverImage);
  if (it.videoId) pushRaw("video", `showreelById(${JSON.stringify(it.videoId)})`);
  pushRaw("featured", it.featured);
  pushRaw("featuredOrder", it.featuredOrder);
  pushStr("awardBadge", it.awardBadge);
  pushRaw("researchSources", JSON.stringify(it.researchSources));
  pushStr("verificationStatus", it.verificationStatus);
  pushStr("assetPermissionStatus", it.assetPermissionStatus);
  lines.push("  },");
  return lines.join("\n");
}

// Keep exact existing 6 Commercials & Immersive Media blocks verbatim
const existingTs = fs.readFileSync("content/projects.ts", "utf8");
const nonFilmMatch = existingTs.match(/  \/\/ --- IMMERSIVE MEDIA & COMMERCIALS ---[\s\S]*?\];/);
if (!nonFilmMatch) throw new Error("Could not find non-film section");

const output = `import { OFFICIAL_SHOWREELS, type VideoAsset } from "@/lib/media";

export type ProjectCategory =
  | "Feature Films"
  | "Commercials"
  | "Immersive Media";

export type VerificationStatus =
  | "Verified — Official Website"
  | "Verified — Official Brochure"
  | "Verified — Official YouTube"
  | "Verified — Press & Film Credits"
  | "Verified — Official Studio Archive";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  releaseYear?: number;
  category: ProjectCategory;
  language?: string;
  director?: string;
  productionCompany?: string;
  contribution: string;
  overview: string;
  posterImage?: string;
  posterAlt?: string;
  coverImage?: string;
  galleryImages?: string[];
  video?: VideoAsset;
  featured: boolean;
  featuredOrder?: number;
  awardBadge?: string;
  researchSources: string[];
  verificationStatus: VerificationStatus;
  assetPermissionStatus: string;
}

const showreelById = (id: string) => OFFICIAL_SHOWREELS.find((v) => v.id === id);

export const PROJECTS: ProjectItem[] = [
  // --- VERIFIED FEATURE FILMS & SERIES (2026 -> 2012) ---
${filmItems.map(formatItem).join("\n")}

${nonFilmMatch[0]}

/** Historical filmography titles listed on digitalbricksvfx.com without poster assets in the archive */
export const HISTORICAL_ARCHIVE_TITLES = [
  "Raghuvinte Swantham Raziya",
  "Narumugi",
  "Isaac Newton",
] as const;

export const HISTORICAL_COMMERCIAL_ARCHIVE = [
  "Pavithra Gold",
  "Dubai Gold",
  "KLM",
  "Mathrubhoomi",
  "Manorama Award Night",
  "Elite Food Products",
  "Labonito",
  "Hi Life",
  "Vydya Aswas Anti Acid",
  "Al Majal",
  "Sichermove",
  "R.G. Oil",
  "KIFF 2012 Signature Film",
  "Mamasian Movies 2D",
  "Maxdent 3D",
  "Edappalli Church",
] as const;

export function getFeaturedProjects(): ProjectItem[] {
  return PROJECTS.filter((p) => p.featured).sort(
    (a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99)
  );
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getRelatedProjects(current: ProjectItem, limit = 3): ProjectItem[] {
  return PROJECTS.filter(
    (p) => p.slug !== current.slug && (p.category === current.category || p.language === current.language)
  ).slice(0, limit);
}

export function getPortfolioStats() {
  const films = PROJECTS.filter((p) => p.category === "Feature Films");
  const years = films
    .map((p) => p.releaseYear)
    .filter((y): y is number => typeof y === "number");
  return {
    totalCredits: PROJECTS.length,
    featureFilmsCount: films.length,
    posterBackedCount: PROJECTS.filter((p) => Boolean(p.posterImage)).length,
    earliestYear: Math.min(...years),
    latestYear: Math.max(...years),
    archiveSpan: \`\${Math.min(...years)}–\${Math.max(...years)}\`,
  };
}
`;

// Sanity check unique ids & slugs
const seenId = new Set(), seenSlug = new Set();
for (const f of filmItems) {
  if (seenId.has(f.id)) throw new Error("Dup ID: " + f.id);
  if (seenSlug.has(f.slug)) throw new Error("Dup Slug: " + f.slug);
  seenId.add(f.id);
  seenSlug.add(f.slug);
}

fs.writeFileSync("content/projects.ts", output);
console.log("Wrote content/projects.ts with", filmItems.length, "Feature Films + 6 Commercials/Immersive =", filmItems.length + 6, "total PROJECTS.");
