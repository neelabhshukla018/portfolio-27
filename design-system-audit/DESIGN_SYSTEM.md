# Design System Documentation

> **Source of Truth:** `src/app/globals.css`, `src/app/layout.tsx`, `src/lib/animations.ts`, and component-level Tailwind classes inside `src/components/`.
> **Theme Mode:** Light mode default (`:root`) with class-based dark mode toggle (`html.dark`, persisted in `localStorage` key `"theme"`).

---

## 1. Complete Color System

### 1.1 Core Semantic Palette — Light Mode (`:root`)

| Color Name | Token | HEX | RGB | Usage | Components |
|---|---|---|---|---|---|
| Warm Blush-Cream | `--background` | `#F8F0ED` | `rgb(248, 240, 237)` | Primary page background, alternating section bands, pills/inputs on surface | `body`, `Hero`, `EducationTimeline`, `Skills`, `Projects`, `CertificatesGallery`, `StatsSection`, `Footer` |
| Warm Ivory | `--surface` | `#FFF9F6` | `rgb(255, 249, 246)` | Elevated card surfaces, alternating section bands, floating dock, form inputs | `Dock`, `About`, `Experience`, `ContactForm`, `EducationTimeline`, `Projects`, `StatsSection` |
| Soft Rose Tint | `--surface-secondary` | `#F1E2DE` | `rgb(241, 226, 222)` | Subtle hover fills, skeleton loaders, secondary button hover | `Dock`, `Hero`, `Projects`, `StatsSection` |
| Deep Espresso Ink | `--foreground` | `#302326` | `rgb(48, 35, 38)` | Primary headings, body emphasis, dark tooltips, signature ink | Global, `PenAnimator`, `Hero`, `Dock`, `Projects`, `ContactForm` |
| Mauve-Brown | `--secondary` / `--text-secondary` | `#76646A` | `rgb(118, 100, 106)` | Body copy, subtitles, metadata labels, inactive dock icons | Global, `Hero`, `About`, `Experience`, `ContactForm` |
| Dusty Taupe | `--text-muted` | `#A18E93` | `rgb(161, 142, 147)` | Uppercase mono labels, counters, dates, placeholders, footer copyright | `EducationTimeline`, `Experience`, `Skills`, `Projects`, `StatsSection`, `ContactForm` |
| Dusty Rose Accent | `--accent` | `#B85C70` | `rgb(184, 92, 112)` | Primary CTAs, active dock item, handwritten callouts, flourish underline, timeline dots | Global, `Dock`, `Hero`, `SectionHeader`, `About`, `EducationTimeline`, `Projects`, `ContactForm` |
| Deepened Rose | `--accent-hover` | `#963F55` | `rgb(150, 63, 85)` | Hover state for primary buttons, project title hover, "Soon" badge text | `Hero`, `Projects`, `CertificatesGallery`, `StatsSection`, `ContactForm` |
| Pale Blush Soft | `--accent-soft` | `#E9C6CC` | `rgb(233, 198, 204)` | Top gradient hairlines, soft accent borders, email blockquote border | `EducationTimeline`, `StatsSection`, `MobileProjectsCarousel`, `CompareSlider` |
| Rose Hairline Border | `--border` | `#E8D5D3` | `rgb(232, 213, 211)` | Section dividers, card outlines, drafting grid lines, input borders | Global across all sections |
| Dark Panel Ground | `--dark-section` | `#302326` | `rgb(48, 35, 38)` | Dark contrast panels (unused `CompareSlider`, `MobileProjectsCarousel` header bg) | `CompareSlider`, `MobileProjectsCarousel` |
| Dark Panel Text | `--dark-section-text` | `#FFF9F6` | `rgb(255, 249, 246)` | Text on dark panels | `SectionHeader` (`dark` prop), `CompareSlider` |
| Muted Sage | `--success` | `#71836D` | `rgb(113, 131, 109)` | Success alert border/icon | `ContactForm` |

### 1.2 Dark Mode Overrides (`html.dark`)

| Color Name | Token | HEX | RGB | Usage |
|---|---|---|---|---|
| Espresso Void | `--background` | `#171214` | `rgb(23, 18, 20)` | Primary dark canvas |
| Plum Charcoal | `--surface` | `#211A1D` | `rgb(33, 26, 29)` | Card surfaces, dock, alternating sections |
| Deep Mauve Surface | `--surface-secondary` | `#2C2226` | `rgb(44, 34, 38)` | Hover surfaces, skeleton loaders |
| Blush Cream Ink | `--foreground` | `#F6ECEA` | `rgb(246, 236, 234)` | Primary text & headings |
| Soft Rose Gray | `--secondary` / `--text-secondary` | `#C3B0B5` | `rgb(195, 176, 181)` | Secondary body text |
| Muted Plum Gray | `--text-muted` | `#937E84` | `rgb(147, 126, 132)` | Muted labels & metadata |
| Bright Dusty Rose | `--accent` | `#D67589` | `rgb(214, 117, 137)` | Primary accent (higher contrast on dark) |
| Light Rose Hover | `--accent-hover` | `#E28B9D` | `rgb(226, 139, 157)` | Accent hover state |
| Deep Rose Wash | `--accent-soft` | `#4B2C34` | `rgb(75, 44, 52)` | Subtle rose tint on dark |
| Dark Plum Border | `--border` | `#382B30` | `rgb(56, 43, 48)` | Hairline borders & dividers |
| Deepest Panel | `--dark-section` | `#120E10` | `rgb(18, 14, 16)` | Dark contrast section ground |
| Sage Light | `--success` | `#86A381` | `rgb(134, 163, 129)` | Success status indicator |

### 1.3 Component-Specific Exact Colors

| Purpose | Light Value | Dark Value | Source |
|---|---|---|---|
| Text selection background | `rgba(184, 92, 112, 0.22)` | Same | `src/app/globals.css` |
| Error text (inline form) | `#A93F2B` | `#F09A89` | `src/components/ContactForm.tsx` |
| Error banner border / bg / text | `rgba(199,90,68,0.4)` / `rgba(199,90,68,0.1)` / `#7E2D1D` | `#F4ADA0` text | `src/components/ContactForm.tsx` |
| Success banner text | `#2E4B33` | `#A9CBA7` | `src/components/ContactForm.tsx` |
| Project Card #2 surface / border | `#FDF3F0` / `#E4C9C5` | `#261D20` / `#423237` | `src/components/Projects.tsx` |
| Project Card #3 surface / border | `#FAF0EC` / `#DEC1BD` | `#2A2024` / `#47353B` | `src/components/Projects.tsx` |
| Heatmap well gradient | `linear-gradient(160deg, #24191C 0%, #1A1214 100%)` | Same | `src/components/StatsSection.tsx` |
| Heatmap cell levels 0→4 | `white/7%`, `#5E313D`, `#8F4557`, `#C46177`, `#EE93A7` | Same | `src/components/StatsSection.tsx` |
| Certificate wood frame gradient | `#523C40` → `#342428` → `#23181B` | Same | `src/components/CertificatesGallery.tsx` |
| Certificate brass fillet | `#CFAF9F` (60% opacity) | Same | `src/components/CertificatesGallery.tsx` |
| Certificate mat board | `#FCF6F2` | Same | `src/components/CertificatesGallery.tsx` |
| Certificate museum plaque | `#FFF9F6` → `#F5EAE5`, border `#D9C4BC` | `#2A2124` → `#1F181B`, border `var(--border)` | `src/components/CertificatesGallery.tsx` |
| Warning color | Not identified | Not identified | Not defined in codebase |

### 1.4 Special Effects & Layering

- **Alternating Section Banding:** Sections alternate strictly between `--background` (`#F8F0ED`) and `--surface` (`#FFF9F6`) with `1px` `border-t border-border/80` separators.
- **Tactile Paper Grain (`.paper-grain`):** Radial dot pattern (`0.55px` radius, `22px × 22px` grid) at `opacity-70` in Hero (`rgba(48,35,38,0.045)` light, `rgba(246,236,234,0.045)` dark).
- **Architectural Drafting Grid (`.editorial-grid`):** `72px × 72px` orthogonal hairline grid masked by `radial-gradient(ellipse 78% 70% at 50% 40%, black 30%, transparent 100%)` at `opacity-45`.
- **Glassmorphism (Dock only):** `bg-surface/92 backdrop-blur-md` on both desktop vertical dock and mobile floating pill dock. Not used on standard cards.
- **Neumorphism:** Not used.

---

## 2. Typography & Font System

Loaded via `next/font/google` in `src/app/layout.tsx` with `display: "swap"` and `subsets: ["latin"]`, mapped in `src/app/globals.css`:

| Token | Font Family | Google Weights | Styles | Role |
|---|---|---|---|---|
| `--font-serif` | `Playfair Display` (fallback: `Georgia, serif`) | `400, 500, 600, 700` | `normal`, `italic` | Section titles, project names, card titles, top quote, editorial lead |
| `--font-sans` | `Manrope` (fallback: `system-ui, sans-serif`) | `400, 500, 600, 700` | `normal` | Body copy, buttons, chips, form inputs, live clock |
| `--font-hand` | `Caveat` (fallback: `cursive`) | `500, 600, 700` | `normal` | Handwritten annotations, greetings, section side notes, lanyard vertical name |
| `--font-mono` | `JetBrains Mono` (fallback: `ui-monospace, monospace`) | `400, 500, 600` | `normal` | Eyebrows, tags, dates, counters, tooltips, form labels, GitHub stats |

### Typography Scale

| Element | Font Family | Weight | Size | Line Height | Letter Spacing | Transform |
|---|---|---|---|---|---|---|
| Hero Name helper (`.text-hero-name`) | `Playfair Display` | Not set in class | `clamp(2.65rem, 6.4vw, 5.75rem)` | `0.99` | `-0.025em` | None |
| Hero Name (actual rendered) | SVG calligraphy path | Vector stroke `4.9px` | `viewBox 0 0 750 128`, `max-w-[750px]` | N/A | N/A | N/A |
| Hero Top Quote | `Playfair Display` italic | `600` | `0.95rem` → `1.125rem` (sm) → `1.1875rem` (lg) | Default | `0.01em` | None |
| Hero Greeting (`Hello, I'm`) | `Caveat` | `600` | `1.875rem` (3xl) → `2.25rem` (4xl, sm) | `1` | Normal | None |
| Hero Role | `Playfair Display` italic | `700` | `1.125rem` (lg) → `1.25rem` (xl, sm) | Default | `-0.01em` | None |
| Hero Tagline | `Playfair Display` italic | `400` | `1.25rem` (xl) → `1.5rem` (2xl, sm) | `snug` | Normal | None |
| Section Title (`SectionHeader h2`) | `Playfair Display` | `500` | `1.875rem` → `2.25rem` (sm) → `3.15rem` (lg) | `1.08` | `-0.02em` | None |
| Section Hand Note | `Caveat` (`-rotate-2`) | `600` | `1.5rem` (2xl) → `1.875rem` (3xl, md) | `1` | Normal | None |
| About Lead Statement | `Playfair Display` | `400` | `clamp(1.45rem, 2.6vw, 2.15rem)` | `1.35` | Normal | None |
| Project Title (`h3`) | `Playfair Display` italic | `600` | `1.55rem` → `2.45rem` (sm) → `3.1rem` (lg) → `3.35rem` (xl) | `1.02` | `-0.025em` | None |
| Project Hand Tag | `Caveat` (`-rotate-2`) | `600` | `1.05rem` → `1.5rem` (sm) → `1.7rem` (lg) → `1.85rem` (xl) | Default | Normal | None |
| Body Copy | `Manrope` | `400` | `1rem` → `1.0625rem` (sm) | `relaxed` (`1.625`) | Normal | None |
| Button (Primary/Secondary) | `Manrope` | `600` | `11.5px` → `13px` (380px) → `14px` (sm) | Normal | `0.04em` (resume) | None |
| Form Label | `JetBrains Mono` | `500` | `11px` | Normal | `0.12em` | `uppercase` |
| Micro Label / Stat Label | `JetBrains Mono` | `500` | `9px` → `10px` (sm) | `tight` | `0.06em` → `0.14em` | `uppercase` |
| Tooltip | `JetBrains Mono` | `400` | `11px` (desktop) / `10px` (mobile) | Normal | `0.08em` / `0.06em` | None |

---

## 3. Design Language & Visual Identity

**Identified Styles (verified in code):**
- **Editorial Design:** High-contrast serif + sans pairing (`Playfair Display` + `Manrope`), `1px` hairline rules, numbered monospace indices (`01`–`08`), italic headlines, drafting grid & paper grain textures.
- **Tactile / Craft Stationery Aesthetic:** Handwritten `Caveat` margin annotations, SVG fountain pen calligraphy (`PenAnimator` + `FountainPenSvg`), pen-drawn flourish underline (`SectionHeader`), museum wood-and-brass picture frames (`CertificatesGallery`), physical hanging nylon ID lanyard (`LanyardCard`).
- **Warm Minimalism:** Generous whitespace (`py-20 md:py-28`), calm blush-cream / dusty-rose palette with restrained accent usage.
- **Subtle Glassmorphism:** Applied selectively to the floating navigation dock (`bg-surface/92 backdrop-blur-md`).

**Not Present:** Brutalism, neumorphism, bento grids, corporate SaaS neon gradients.

---

## 4. Spacing, Radius, Borders & Elevation

- **Container (`.studio-container`):** `max-width: 1440px`, centered, horizontal padding `clamp(1.125rem, 4vw, 3.5rem)` on mobile/tablet; `padding-left: clamp(6rem, 8.5vw, 7.75rem)` and `padding-right: clamp(2.5rem, 5vw, 4.75rem)` at `≥ 1024px` to clear the fixed left dock.
- **Section Vertical Padding:** `py-20 md:py-28` (`80px` mobile, `112px` desktop).
- **Border Thickness:** Primarily `1px` (`border`, `border-t`, `border-b`), `2px` for accent left-quotes and timeline tracks, `1.5px` for Hero hairline & button stroke details.
- **Border Radius Scale:** `3px` (museum frames & heatmap cells), `6px` (`rounded-md` experience tags), `8px` (`rounded-lg` tooltips), `12px` (`rounded-xl` inputs, tech pills, desktop dock buttons), `16px` (`rounded-2xl` education cards, stat boxes, heatmap well, desktop dock container), `22px` (lanyard card), `24px` (`rounded-3xl` stacked project cards, GitHub stats container), `9999px` (`rounded-full` CTAs, social pills, mobile dock, timeline dots).

---

## 5. Animation & Interaction System

1. **Hero Fountain Pen Signature (`src/components/PenAnimator.tsx`, `src/lib/animations.ts`):**
   - `requestAnimationFrame`-driven stroke-by-stroke SVG calligraphy for `"Neelabh Shukla."` using 17 cubic-Bezier paths (`viewBox 0 0 750 128`).
   - 3 phases: pen entry (`320ms`, easeOutQuart) → writing (`3385ms`, easeInOutCubic per stroke) → settle (`420ms`, easeOutQuart). Delayed `120ms` after mount.
   - Respects `prefers-reduced-motion` (renders completed instantly).
2. **Hero Quote Word Reveal & Travelling Hairline (`src/components/Hero.tsx`):**
   - Word-by-word blur-to-sharp fade (`duration: 0.58s`, stagger `0.06s`, `EDITORIAL_EASE = [0.22, 1, 0.36, 1]`).
   - Sweeping accent hairline (`scaleX: 0 → 1`, `1.2s`) + infinite sheen sweep (`3.4s`, `repeatDelay: 2.8s`).
3. **Alternating Scroll Slide Reveal (`src/components/AlternatingSlideReveal.tsx`):**
   - Wraps `About` (left), `EducationTimeline` (right), `Experience` (left), `Skills` (right), `CertificatesGallery` (right), `StatsSection` (left), `ContactForm` (right).
   - Uses Framer Motion `useScroll` (`offset: ["start 98%", "start 16%"]`) + `useSpring` (`stiffness: 65, damping: 24, mass: 0.85`).
   - Translates `x` from `±12%` → `0%` and `opacity` from `0.05` → `0.6` → `1`.
4. **Pen-Drawn Section Flourish (`src/components/SectionHeader.tsx`):**
   - Anime.js `animate(svg.createDrawable(pathEl), { draw: ["0 0", "0 1"], duration: 900, ease: "inOutCubic" })` triggered once via `IntersectionObserver` (`threshold: 0.35`).
5. **Interactive Physics Lanyard (`src/components/LanyardCard.tsx`):**
   - 7-node Verlet rope simulation (`GRAVITY: 0.58`, `DAMPING: 0.985`, `CONSTRAINT_ITERS: 10`), pointer drag/throw momentum, hover 3D tilt, dynamic radial plastic glare.
6. **Infinite Skills Marquee (`src/components/Skills.tsx`, `src/app/globals.css`):**
   - CSS `@keyframes marquee-ltr` translating `-50% → 0%` linearly across 7 independent rows (`26s–38s` durations). Pauses on hover/focus-within; edge mask fade (`7%`–`93%`).
7. **Sticky Stacked Project Deck (`src/components/Projects.tsx`):**
   - Cards stick at `top: 28 + index * 20px`, scaling down via `useScroll` + `useTransform` to `1 - (total - 1 - index) * 0.036` with progressive dark depth tint (`opacity 0 → 0.08`).
8. **Ink-Blot View Transition Theme Toggle (`src/components/Dock.tsx`):**
   - Uses `document.startViewTransition` with a 56-point organic wobble polygon `clipPath` expanding from the toggle button over `1250ms` (`cubic-bezier(0.22, 0.8, 0.3, 1)`).
9. **Magnifying Navigation Dock (`src/components/Dock.tsx`):**
   - Desktop vertical dock: proximity magnification (`42px → 54px`, `shiftX: 0 → 5px`, spring `stiffness: 320, damping: 24, mass: 0.35`).
   - Mobile bottom dock: horizontal magnification (`40px → 62px`, `y: 0 → -10px`, spring `stiffness: 220, damping: 16, mass: 0.12`).
10. **Animated Link Underline (`.editorial-link`):**
    - `scaleX(0) → scaleX(1)` transform origin flips from right to left over `0.28s cubic-bezier(0.22, 1, 0.36, 1)`.
