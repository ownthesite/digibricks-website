# Third-Party Component Notices

Selected UI and motion primitives in `components/ui/` are adapted from open-source registries in accordance with their respective licenses:

1. **useLayouts (`uselayouts.com`)**
   - License: MIT License
   - Components adapted: `scroll-stack-deck`, `overlapping-slider`, `perspective-text-scroll`
   - Usage: Customized with DigiBricks typography, dark/light theme tokens, native scroll preservation, and `prefers-reduced-motion` fallbacks.

2. **Evil Buttons (`evilbuttons.com`)**
   - License: Apache License 2.0
   - Components adapted: `frame-button`, `sticky`
   - Usage: Customized in `components/ui/evil-buttons/` with DigiBricks crimson (`#D81E3E` / `#B91E30`), Next.js `Link` typing, and WCAG focus/reduced-motion compatibility.

3. **Smooth UI via PODIE (`podie.dev`)**
   - License: MIT License — Copyright (c) 2025 EDUARDO CALVO CORNEJO (`smoothui.dev`)
   - Components adapted: `smooth--chroma-blur-transition`
   - Usage: Re-graded in `components/ui/podie/ChromaBlurTransition.tsx` to match DigiBricks crimson/silver-halide visual accents, with automatic idle `requestAnimationFrame` pausing.
