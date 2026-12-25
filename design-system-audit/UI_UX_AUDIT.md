# Page-by-Page UI/UX Audit

> **Route:** Single-page application at `/` (`src/app/page.tsx`). No other user-facing HTML routes exist.
> **Navigation:** Fixed floating `Dock` linking to `#home`, `#about`, `#education`, `#skills`, `#projects`, and `#contact` (`#experience`, `#achievements`, and `#stats` are scrolled through in sequence).

---

## Global Shell

- **Floating Navigation Dock (`src/components/Dock.tsx`):**
  - **Desktop (`≥ 1024px`):** Fixed left-edge (`left-5 top-1/2 -translate-y-1/2`), vertical capsule (`rounded-2xl border border-border bg-surface/92 p-2 backdrop-blur-md shadow-[0_14px_38px_rgba(37,37,37,0.08)]`). Contains 6 icon buttons (`Home`, `User`, `GraduationCap`, `Layers`, `FolderKanban`, `Mail`), a `1px × 24px` divider, and a Moon/Sun theme toggle button. Active item gets `bg-accent text-white` + sliding left pip (`-left-[13px]`). Dark tooltips appear to the right on hover.
  - **Mobile / Tablet (`< 1024px`):** Fixed bottom-center pill dock (`rounded-full border border-border bg-surface/92 px-3 pb-2.5 h-[60px] sm:h-[64px] backdrop-blur-md`). Shows 5 navigation items (**excludes `Academics`**) + divider + theme toggle. Uses pointer proximity magnification (`40px → 62px`).
- **Content Offset:** `.studio-container` reserves left padding at `lg:` (`clamp(6rem, 8.5vw, 7.75rem)`) so content never collides with the vertical dock; `.pb-dock-safe` reserves bottom padding (`calc(5.75rem + env(safe-area-inset-bottom, 0px))`) on mobile/tablet.

---

## Homepage Top-to-Bottom Section Breakdown

### Section 0 — Hero (`#home`, `src/components/Hero.tsx`)
- **Background:** `--background` (`#F8F0ED`) layered with `.editorial-grid` (`72px` drafting grid, radial mask, `opacity-45`) and `.paper-grain` (`opacity-70`).
- **Height & Spacing:** `min-h-[100svh]`, `pt-12 pb-16 sm:pt-16 sm:pb-20 lg:flex lg:items-center lg:py-20`.
- **Top Studio Quote Bar:** Full-width row with `border-b border-border/80 pb-5`, animated accent gradient hairline (`1.5px`), and travelling sheen sweep.
  - Left: Italic `Playfair Display` quote *"If there is **1%** Chance Sometimes that chance is good enough to achieve"* (`1%` highlighted bold in `--accent`).
  - Middle: Live local clock (`HH:MM:SS / DD mon-YYYY`) with `tabular-nums`.
  - Right: Primary rose pill CTA **"Resume"** with `ArrowUpRight`, linking to `/resume/Neelabh%27s_Resume.pdf`.
- **Main Split Grid (`lg:grid-cols-12`):**
  - **Left (`lg:col-span-7`):** Handwritten `Caveat` *"Hello, I'm"* (`--accent`) → animated fountain pen calligraphy SVG writing *"Neelabh Shukla."* (`PenAnimator` + `FountainPenSvg`, `max-w-[750px]`, period + underline in `--accent`) → horizontal rule + *"Full-Stack Developer"* (italic serif) `/ GSSoC '26 · Rank 31` (mono) → italic tagline quote *"Turn Ideas into Designable Real-world Products"* → short `Manrope` description → 2 pill CTAs (**"Explore Projects"** solid `--accent` pill + **"Let's Connect"** outlined ivory pill with Gmail mark) → divider row with **GitHub**, **LinkedIn**, **LeetCode** links with animated underline (`.editorial-link`).
  - **Right (`lg:col-span-5`):** `HeroImageShowcase` — two staggered side-by-side mobile app mockups (`/images/phone-left.png` and `/images/phone-right.png`, right image offset `mt-8 sm:mt-10`, container `max-w-[440px] lg:max-w-[480px]`).

### Section 1 — About (`#about`, `src/components/About.tsx`)
- **Background:** `--surface` (`#FFF9F6`), `border-t border-border/80`, `py-20 md:py-28`.
- **Reveal:** Wrapped in `AlternatingSlideReveal direction="left"`.
- **Header:** `SectionHeader` — `"Crafting with intention"` + handwritten `"behind the code"` + animated rose flourish underline.
- **Layout (`lg:grid-cols-12 lg:gap-14`):**
  - **Left (`lg:col-span-7`):** Large `Playfair Display` lead paragraph with *"Full-Stack Developer"* rendered in handwritten `Caveat` `--accent` at `1.28em`. Below: left-bordered callout (`border-l-2 border-accent/65 pl-6`) containing the GSSoC '26 paragraph and *"Currently learning"* (`Caveat` rose) + *"DevOps Engineering"* (italic serif, rose underline).
  - **Right (`lg:col-span-5 lg:-mt-16`):** Interactive physics-driven hanging ID badge (`LanyardCard`), dark woven nylon strap (`30px` wide) with white orbital mark, brushed gunmetal clasp + silver split ring, glossy `248 × 358px` rounded-2xl dark card (`border-radius: 22px`) displaying `/images/neelabh-lanyard.jpg` with vertical rotated `"Neelabh"` in `Caveat` along the left edge.

### Section 2 — Academics (`#education`, `src/components/EducationTimeline.tsx`)
- **Background:** `--background` (`#F8F0ED`), `border-t border-border/80`, `py-20 md:py-28`.
- **Reveal:** Wrapped in `AlternatingSlideReveal direction="right"`.
- **Header:** `"Academics"` + `"drawn step by step"`.
- **Desktop Layout (`md:block`):** Horizontal left-to-right 2-column timeline.
  - Row 1: Handwritten annotations (`"current chapter"`, `"foundations"`) paired with pill period badges (`2024 – 2028`, `2021 – 2023`).
  - Row 2: `2px` animated `--accent` horizontal track with ringed circular nodes (`h-4 w-4`).
  - Row 3: Two equal-height cards (`rounded-2xl border border-border bg-surface p-7 lg:p-8`) with `2px` rose top gradient hairline, `GraduationCap` icon badge (`44×44px`), right-aligned large serif score stat (`8.31 /10 CGPA`, `82% Aggregate`), degree, institution, and bottom metadata bar (`MapPin` left, `Calendar` right).
- **Mobile Layout (`md:hidden`):** Vertical left-rail timeline (`pl-8`) with stacked cards and top-aligned dots.

### Section 3 — Experience (`#experience`, `src/components/Experience.tsx`)
- **Background:** `--surface` (`#FFF9F6`), `border-t border-border/80`, `py-20 md:py-28`.
- **Reveal:** Wrapped in `AlternatingSlideReveal direction="left"`.
- **Header:** `"Shipping real-world work"` + `"hands-on impact"`.
- **Layout:** Clean editorial ledger (`divide-y divide-border border-y border-border`), 3 entries (`Sira Fabrics Pvt. Limited`, `IITianCraft`, `GirlScript Summer of Code (GSSoC '26)`).
- **Per-Row Grid (`md:grid-cols-12`):**
  - Left (`md:col-span-4`): Company name (serif `2xl`, optional external link arrow), duration (`mono`), location.
  - Right (`md:col-span-8`): Role title (semibold `base`), bulleted responsibilities with rose dot markers, optional verification link (GSSoC ID), and monospace tech/achievement tags (`rounded-md border bg-background`).

### Section 4 — Skills (`#skills`, `src/components/Skills.tsx`)
- **Background:** `--background` (`#F8F0ED`), `border-t border-border/80`, `py-20 md:py-28`.
- **Reveal:** Wrapped in `AlternatingSlideReveal direction="right"`.
- **Header:** `"Tools & craft"` + `"stack & systems"` + subtitle.
- **Layout:** 7 stacked category rows separated by `divide-y divide-border/70`:
  1. Languages (`28s`, 5 tools)
  2. Frontend (`33s`, 7 tools)
  3. Backend & APIs (`36s`, 6 tools)
  4. Database & ORM (`30s`, 6 tools)
  5. AI & Agentic AI (`26s`, 3 tools)
  6. Deployment & Cloud (`34s`, 6 tools)
  7. Developer Tools (`38s`, 9 tools)
- **Visual Treatment:** Each row has serif title + horizontal rule + mono tool count, followed by an edge-faded infinite left-to-right marquee of `rounded-xl border border-border bg-surface` pills containing full-color SVG icons and labels. Pauses on hover.

### Section 5 — Projects (`#projects`, `src/components/Projects.tsx`)
- **Background:** `--background` (`#F8F0ED`), `border-t border-border/80`, `py-20 md:py-28`.
- **Reveal:** Not wrapped in `AlternatingSlideReveal` (uses internal sticky scroll deck so `position: sticky` works properly).
- **Header:** `"Selected work"` + `"stacked one by one"` + subtitle.
- **Layout:** Vertical sticky stacked card deck (4 projects: `SocialInt`, `DeSpire`, `ProjX`, `SS Technology`).
- **Card Anatomy (`rounded-3xl`, alternating cream/blush tints):**
  - Subtle `sticky top` stagger (`28px, 48px, 68px, 88px`) with `mb-[18vh] sm:mb-[22vh]` gap and scale-down depth effect as next card scrolls over.
  - Header: Large italic serif project title + tilted rose handwritten tagline (`— sentiment intelligence`).
  - Highlights: 3-column numbered key points (`01`, `02`, `03`) with `border-l-2 border-accent/45`.
  - Split Body (`lg:grid-cols-12`):
    - Left (`lg:col-span-7`): Clean `aspect-[16/9]` screenshot (`rounded-xl sm:rounded-2xl border border-border/85`) with subtle hover zoom (`1.025`). No browser chrome.
    - Right (`lg:col-span-5`): `TECH STACK` mono eyebrow + wrapped full-color logo chips (`rounded-full`) + bottom action bar with **GitHub** (outlined pill) and **Live Preview** (solid `--accent` pill).

### Section 6 — Certificates & Achievements (`#achievements`, `src/components/CertificatesGallery.tsx`)
- **Background:** `--background` (`#F8F0ED`) with subtle top `from-surface/70` lighting wash, `border-t border-border/80`, `py-20 md:py-28`.
- **Reveal:** Wrapped in `AlternatingSlideReveal direction="right"`.
- **Header:** `"Certificates & Achievements"` + `"framed milestones"` + subtitle.
- **Layout:** Curated asymmetric museum wall triptych (`max-w-[1160px] lg:grid-cols-[minmax(0,0.89fr)_minmax(0,1.11fr)]`):
  - Left column: 2 landscape framed certificates stacked vertically (`Gssoc_26.jpg`, `smartly.jpg`, `aspect-[1755/1241]`, subtle tilts `-0.65°` and `+0.55°`).
  - Right column: 1 tall portrait framed certificate (`LOr.jpg`, `aspect-[1241/1755]`, tilt `+0.4°`).
- **Frame Anatomy:** Brass wall pin + angled hanging wire → dark espresso wood moulding gradient → rose-brass inner fillet (`#CFAF9F`) → warm cream mat board (`#FCF6F2`) → certificate window with subtle diagonal glass sheen → pinned museum plaque below (`figcaption`) with corner brass rivets, serif title, and uppercase mono date.

### Section 7 — Contribution Pulse (`#stats`, `src/components/StatsSection.tsx`)
- **Background:** `--background` (`#F8F0ED`), `border-t border-border/80`, `py-20 md:py-28`.
- **Reveal:** Wrapped in `AlternatingSlideReveal direction="left"`.
- **Header:** `"Contribution pulse"` + `"live from GitHub"` + subtitle. Mobile/tablet displays a centered **"Open GitHub"** button below the header.
- **Card Container:** Full-width `rounded-3xl border border-border bg-surface p-4 sm:p-8 lg:p-10`:
  - Card header: GitHub icon box + italic serif `@neelabhshukla018` + desktop **"Open GitHub"** outlined pill.
  - 4 Metric Boxes (`grid-cols-2 lg:grid-cols-4`): **Total Contributions** (accented gradient), **Current Streak** (accented gradient), **Longest Streak**, **Active Days** — monospace figures (`text-xl sm:text-[1.9rem]`).
  - Dark Heatmap Well: Deep espresso gradient container (`#24191C` → `#1A1214`, `rounded-2xl border-[#3B2A2E]`), 52-week × 7-day rose-tinted contribution grid (`Less → More` legend + best day footer). Horizontally scrollable on narrow phones (`min-w-[720px] lg:min-w-0`), auto-scrolled to latest week.

### Section 8 — Contact (`#contact`, `src/components/ContactForm.tsx`)
- **Background:** `--surface` (`#FFF9F6`), `border-t border-border/80`, `pt-20 md:pt-28`.
- **Reveal:** Wrapped in `AlternatingSlideReveal direction="right"`.
- **Header:** `"Start a conversation"` + `"say hello"`.
- **Layout (`lg:grid-cols-12 lg:gap-14`):**
  - **Left (`lg:col-span-5`):** Large `Caveat` rose CTA *"Let's build something meaningful together."*, supporting paragraph, clickable email card (`neelabhshukla79@gmail.com` with Gmail icon & arrow), divider + `"ELSEWHERE ON THE WEB"` pill links (**GitHub**, **LinkedIn**, **LeetCode**, **Instagram**, **X**).
  - **Right (`lg:col-span-7`):** Rounded-2xl form card (`bg-background p-6 sm:p-8 md:p-9 border border-border`): 2-column Full Name + Email row, Subject field, Message textarea (`rows={5}`), hidden honeypot input, animated success/error alert banner, centered solid `--accent` pill **"Send Message"** button with spinner state.
- **Inline Closing Greeting Banner (replaces separate `Footer` component):** Full-width strip (`mt-10 border-t border-border/80 bg-background py-6 md:py-7`) with centered `Caveat` *"Thanks for stopping by!"*, brief closing line, and *"— Warm regards, Neelabh"*.
