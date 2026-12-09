# Local Development & Deployment Guide

## 1. Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

### Quality Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```

---

## 2. Environment Variables

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Sets canonical URLs, Open Graph URLs, `sitemap.xml`, and `robots.txt` base URL |
| `ALLOW_INDEXING` | Optional | Set `"false"` in preview/staging to enforce `noindex, nofollow` and `Disallow: /` |
| `RESEND_API_KEY` | For live email form | Enables server-side email delivery in `POST /api/contact` |
| `CONTACT_FROM_EMAIL` | For live email form | Verified Resend sender identity (e.g. `DigiBricks Website <no-reply@digitalbricksvfx.com>`) |
| `CONTACT_TO_EMAIL` | Optional | Recipient address for project enquiries (defaults to `official@digitalbricksvfx.com`) |

*Note:* When `RESEND_API_KEY` is unset, `POST /api/contact` returns HTTP `503` with `configured: false` and prompts users to send via their email client (`mailto:official@digitalbricksvfx.com`) or direct phone rather than simulating delivery.

---

## 3. Deploying to Vercel

1. Connect the repository to a Vercel project (do **not** deploy publicly until client sign-off on `docs/client-verification.md`).
2. Add the environment variables above in **Project Settings → Environment Variables**.
   - Keep `ALLOW_INDEXING=false` on **Preview** deployments (note: `VERCEL_ENV === "preview"` also automatically disables indexing in `lib/metadata.ts`).
   - Set `ALLOW_INDEXING=true` and `NEXT_PUBLIC_SITE_URL=https://www.digitalbricksvfx.com` on **Production** once approved.
3. Verify your sending domain (`digitalbricksvfx.com`) in Resend before enabling `RESEND_API_KEY` in production.

---

## 4. Future Media Enhancements (Optional)

- **Hero MP4/WebM Loop:** Place approved `hero-desktop.mp4` (2–4MB), `hero-mobile.mp4` (1–2MB), and `hero.webm` in `public/videos/` and wire into `components/sections/HeroSection.tsx` with `prefers-reduced-motion` and connection checks.
- **Mux Adaptive Streaming:** Populate `VideoAsset` entries with `provider: "mux"` and the Mux `playbackId`; `components/media/VideoModal.tsx` already dynamically loads `@mux/mux-player-react`.
- **Before/After Breakdowns:** Populate `VfxBreakdownSlider` (`components/media/VfxBreakdownSlider.tsx`) once matched clean-plate and final-composite still pairs are supplied.
