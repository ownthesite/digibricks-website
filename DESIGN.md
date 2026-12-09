---
name: DigiBricks VFX Studio & Academy
description: Cinematic screening-black and warm silver-paper editorial system pairing bold condensed display typography with crisp hairline structure.
colors:
  primary: "#d81e3e"
  primary-deep: "#b91e30"
  primary-ink: "#b11b2e"
  primary-signal: "#f0445e"
  screening-black: "#09090b"
  charcoal-ash: "#131316"
  gallery-paper: "#f7f5f1"
  warm-linen: "#eae8e2"
  pure-white: "#ffffff"
  ink-black: "#0b0b0d"
  slate-body: "#3f3f46"
  silver-body: "#b4b4bc"
  muted-light: "#5c5c64"
  muted-dark: "#84848e"
  hairline-light: "#d4d1c8"
  hairline-dark: "#26262b"
typography:
  display:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "clamp(3rem, 6vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "clamp(2.125rem, 3.6vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "clamp(1.5rem, 2vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "0.01em"
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.72rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.14em"
rounded:
  none: "0px"
spacing:
  sm: "16px"
  md: "32px"
  lg: "56px"
  xl: "96px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.none}"
    height: "48px"
    padding: "0 28px"
  button-primary-hover:
    backgroundColor: "{colors.primary-deep}"
  button-outline-paper:
    backgroundColor: "transparent"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.none}"
    height: "48px"
    padding: "0 24px"
  input-field:
    backgroundColor: "{colors.gallery-paper}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.none}"
    height: "44px"
    padding: "0 14px"
---

# Design System: DigiBricks VFX Studio & Academy

## Overview

**Creative North Star: "The Screening Room Monograph"**

DigiBricks pairs the stark tonal contrast of a theatrical screening room and carbonized studio craft with bold condensed cinematic display typography and clean editorial spacing. Full-bleed motion footage leads with lightened edge scrims for clarity, while alternating dark and warm-white chapters give uncropped film posters, production pipelines, Kerala State Award recognition, and Kochi VFX Academy mentorship generous breathing room.

The system preserves the official DigiBricks geometric emblem (`public/brand/digibricks-mark.png`) alongside bold uppercase condensed wordmarks, while refusing rounded SaaS card grids, glowing borders, purple gradients, pill badges, eyebrow labels above headings, and distressed textures.

**Key Characteristics:**
- Unframed `100svh` showreel canvas with lightened scrims and zero card shells
- Alternating screening-black and warm silver-paper editorial spreads
- Bold upright `Barlow Condensed` (600–800) headings anchored by `Manrope` body prose and tabular `JetBrains Mono` metadata
- Restrained crimson (`primary`) reserved strictly for primary conversions, live playback cues, and active route underlines

## Colors

A dual-polarity neutral foundation contrasts matte theatrical blacks with warm gallery papers, punctuated by a single crimson editorial signal.

### Primary
- **Crimson Projection** (`#d81e3e`): Primary CTA fills, active state badges on dark media plates, and live playback indicators.
- **Crimson Deep Hover** (`#b91e30`): Hover and active state on primary crimson buttons.
- **Crimson Ink** (`#b11b2e`): Accessible crimson text and underlined links on warm-white paper surfaces.
- **Crimson Signal** (`#f0445e`): Accessible crimson text and active index numerals on screening-black surfaces.

### Neutral
- **Screening Black** (`#09090b`): Primary dark ground for the opening hero, showreel stage, award spread, and footer.
- **Charcoal Ash** (`#131316`): Secondary dark surface for studio history and typographic poster plates pending clearance.
- **Gallery Paper** (`#f7f5f1`): Primary warm-white ground for filmography, sequential pipeline chapters, and Academy spreads.
- **Warm Linen** (`#eae8e2`): Secondary warm paper surface for collaborator rosters and light-mode secondary bands.
- **Ink Black / Slate Body** (`#0b0b0d`, `#3f3f46`, `#5c5c64`): Primary headings, body copy (capped around 54–65ch), and metadata on light grounds.
- **Silver Body / Muted Dark** (`#b4b4bc`, `#84848e`): Body copy and tabular labels on dark grounds.
- **Hairline Rules** (`#d4d1c8` light, `#26262b` dark): 1px structural borders dividing columns, rows, and exhibition plates.

**The Single Signal Rule.** Crimson never serves as a decorative wash or background gradient; it marks only the primary action, the active route underline, and live media states.

## Typography

**Display Font:** `Barlow Condensed` (weights `600`, `700`, `800`, uppercase upright, sans fallback)
**Body Font:** `Manrope` (with system-ui sans fallback)
**Label/Mono Font:** `JetBrains Mono` (tabular numerals enforced)

**Character:** Bold, upright condensed uppercase titles deliver theatrical poster presence without decorative italics, paired with clean Manrope navigation and prose and monospaced tabular production metadata.

### Hierarchy
- **Display** (`800`, `clamp(3rem, 6vw, 6rem)`, `0.92` line-height, `-0.015em` tracking, uppercase): Homepage hero thesis only.
- **Page Title** (`700`, `clamp(2.5rem, 4.8vw, 4.75rem)`, `0.94` line-height, `-0.01em` tracking, uppercase): Interior route openers.
- **Headline** (`700`, `clamp(2.125rem, 3.6vw, 3.75rem)`, `0.98` line-height, `-0.005em` tracking, uppercase): Alternating section headings, always speaking directly without an eyebrow label above them.
- **Title** (`700`, `clamp(1.5rem, 2vw, 2rem)`, `1.04` line-height, `0.01em` tracking, uppercase): Film titles, pipeline stage headlines, and Academy pillar titles.
- **Body** (`400`, `1rem`, `1.625` line-height): Narrative copy constrained between 50ch and 65ch for comfortable reading.
- **Label** (`500`, `0.72rem`, `0.14em` tracking, uppercase): Release years, languages, director credits, durations, and form field labels.

**The No-Eyebrow Rule.** Headings stand unencumbered; supporting metadata belongs beside the heading, inside a hairline specification ledger, or beneath poster plates.

## Layout

Content spans a `1440px` max-width container with horizontal gutters of `16px` (`<640px`), `24px` (`640px–1023px`), and `40px` (`1024px+`). Asymmetric 12-column editorial spreads split across a center or 7/5 vertical 1px hairline seam on desktop and stack cleanly into sequential horizontal-rule chapters on tablet and mobile.

Vertical section spacing ranges from `80px` (`py-20`) on compact bands to `128px` (`lg:py-32`) on primary alternating spreads, leaving generous whitespace around uncropped `2:3` movie posters.

## Elevation & Depth

Surfaces are completely flat (`box-shadow: none`, zero blur/glassmorphism). Visual hierarchy and separation rely strictly on alternating matte dark and warm-white fields, 1px hairline dividers, and generous spacing.

**The Zero-Shadow Rule.** Never add drop shadows, frosted glass backdrops, or glowing halos to cards, headers, or navigation controls.

## Shapes

All architectural containers, buttons, form inputs, video players, and poster plates use crisp `0px` corners. Only uncropped `2:3` poster plates and `16:9` showreel frames introduce rectangular visual density.

## Components

### Buttons
- **Shape:** Sharp rectangular (`0px` radius).
- **Primary:** Solid crimson fill with white uppercase tracked Manrope label (`13px`, `0.14em` tracking, `48px` height, `0 28px` padding).
- **Hover / Focus:** Transitions to deep crimson; `:focus-visible` renders a `2px` crimson outline with `3px` offset.
- **Secondary:** Hairline `1px` border in ink/white or crisp underlined editorial text link (`text-underline-offset: 0.3em`).

### Poster & Cinema Plates
- **Corner Style:** `0px` border-radius with `1px` hairline border.
- **Aspect:** Strictly `2:3` uncropped (`object-cover`) with zero dark gradients masking poster art; billing metadata sits below the plate beneath a `1px` rule.
- **Pending Poster Fallback:** Charcoal ash plate displaying year, language, film title, and director without fake imagery.

### Inputs / Fields
- **Style:** `0px` radius, `1px` hairline border (`44px` height on inputs/selects), matte primary ground.
- **Focus:** Border shifts cleanly to crimson; validation errors render inline below the field.

### Navigation
- **Desktop:** Fixed `72px` header, transparent with subtle top gradient over the opening showreel video and solid matte primary ground with `1px` bottom hairline on scroll and interior pages. Active route carries a `2px` crimson bottom rule.
- **Mobile:** Full-height (`calc(100svh - 72px)`) drawer with hairline-ruled Barlow Condensed route rows and direct Production and Academy phone links.

## Do's and Don'ts

### Do:
- **Do** keep hero video full-viewport with static poster fallback, lightened edge scrims, Pause/Play and Mute/Unmute controls, and `prefers-reduced-motion` static-still handling.
- **Do** preserve `1px` hairline divisions between columns and sequential rows instead of enclosing items in rounded boxes.
- **Do** keep uncropped film posters free of overlaid paragraphs or gradient washes.

### Don't:
- **Don't** place rounded cards (`rounded-lg`), pill badges (`rounded-full`), or bento grids anywhere in the layout.
- **Don't** place small uppercase eyebrow kickers above `h1`, `h2`, or `h3` headings or add decorative italic styling to headings.
- **Don't** fabricate unverified film credits, Academy syllabi/fees, project counters, or stock imagery.
