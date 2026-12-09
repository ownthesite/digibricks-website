# DigiBricks Entertainment Pvt. Ltd. — Studio & VFX Academy Website

Production **Next.js 16** (App Router) website for **DigiBricks Entertainment Pvt. Ltd.**, a two-time Kerala State Film Award–winning visual effects, CGI, animation, immersive media studio, and practical VFX Academy operating in Kochi, Kerala, India since 2009.

## Tech Stack & Design System

- **Framework:** Next.js 16.5 (App Router, Turbopack, React 19, TypeScript)
- **Styling:** Tailwind CSS v4 with Screening Black (`#09090B`) & Gallery Paper (`#F7F5F1`) dual themes (`next-themes`) and crimson accents
- **Typography (`next/font/google`):**
  - **Display:** `Barlow Condensed` (600, 700, 800)
  - **Body & UI:** `Manrope` (400, 500, 600, 700)
  - **Technical Metadata:** `JetBrains Mono` (400, 500, 600)
- **Motion:** `framer-motion` (curtain reveals & restrained transitions)
- **Validation & Email:** Zod + Resend (`POST /api/contact`)
- **Video Player:** Lazy-loaded cinema player supporting Mux (`@mux/mux-player-react`), privacy-enhanced YouTube (`youtube-nocookie.com`), Vimeo, and direct MP4
- **Asset Optimization:** Sharp-based WebP conversion pipeline (`scripts/reconcile-and-optimize.mjs`)

## Routes

- `/` — Homepage featuring full-viewport looping showreel, flagship *Vazhakku* spread, recent theatrical slate (`2024–2026`), dual Kerala State Film Awards recognition (*Love* 2020 & *Vazhakku* 2022), end-to-end VFX pipeline, and DigiBricks VFX Academy overview
- `/work` — Searchable, filterable (category, language, release year), and sortable (`Newest First`, `Oldest First`, `Title A–Z`) archive covering **125** verified entries (**119** feature films & series spanning `2012–2026` plus commercial & AR/VR projects)
- `/work/[slug]` — Individual statically generated project pages (`125` routes) with credit ledgers, official posters, VFX reels, and external references
- `/services` — Three-stage production capabilities (Pre-Production, Production, Post-Production & AR/VR)
- `/about` — Studio history (`Digital Carving` 2009 → `Digital Bricks` 2015 → `DigiBricks Entertainment Pvt. Ltd.` 2019), founder profiles & portraits (Anish Dayanandan & Sumesh Gopal), twin Kerala State Film Awards ceremony archives, and Kochi/Palakkad offices
- `/academy` — DigiBricks VFX Academy mentorship tracks, core disciplines, FAQs, brochure access, and Course Information enquiry form
- `/contact` — Dedicated Production, Academy, and Careers enquiry channels & validated contact API
- `/careers` — Recruitment and artist reel submission guide
- `/privacy-policy` — Studio privacy notice
- `/sitemap.xml` & `/robots.txt` — Dynamically generated SEO routes covering all 125 portfolio pages

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables (optional for transactional emails via Resend):**
   ```bash
   cp .env.example .env.local
   ```
   Fill in `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` as needed. Do not commit `.env.local` or any secrets.

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Quality & Production Checks:**
   ```bash
   npm run lint
   npx tsc --noEmit
   npm run build
   npm start
   ```

## Project Documentation

- [PRODUCT.md](./PRODUCT.md) — Product scope and verified studio/academy structure
- [DESIGN.md](./DESIGN.md) — Visual tokens, typography scale, dark/light surfaces, and animation rules
- [docs/research.md](./docs/research.md) — Verified leadership, filmography, and academy records
- [docs/content-sources.md](./docs/content-sources.md) — Source URLs and verification log
- [docs/asset-sources.md](./docs/asset-sources.md) — Optimized WebP inventory and licensing notes
- [docs/deployment.md](./docs/deployment.md) — Deployment checklist and environment configuration
