<div align="center">

# Neelabh Shukla — Personal Portfolio

**Full Stack Developer | AI Engineer | Product Builder**

A personal developer workspace engineered with Next.js 16, React 19, TypeScript, Tailwind CSS v4, and Cloudflare Workers — showcasing full-stack projects, engineering experience, open-source achievements, live GitHub activity, and an editorial stationery design system.

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-18.neelx.workers.dev-B85C70?style=for-the-badge&logo=cloudflare&logoColor=white)](https://18.neelx.workers.dev)
[![GitHub](https://img.shields.io/badge/GitHub-neelabhshukla018-302326?style=for-the-badge&logo=github&logoColor=white)](https://github.com/neelabhshukla018)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Neelabh_Shukla-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/neelabh-shukla-45b88a2a5/)
[![LeetCode](https://img.shields.io/badge/LeetCode-neelabhshukla018-FFA116?style=for-the-badge&logo=leetcode&logoColor=111111)](https://leetcode.com/u/neelabhshukla018/)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19.1-61DAFB?style=flat-square&logo=react&logoColor=111111)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.15-0055FF?style=flat-square&logo=framer&logoColor=white)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-OpenNext-F38020?style=flat-square&logo=cloudflare&logoColor=white)

</div>

---

## Preview

Snapshots of the portfolio in its default warm editorial light theme:

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="design-system-audit/references/media_1798207426064_eecda0fe.jpg" alt="Hero section featuring animated fountain pen signature, top quote bar, live clock, Resume CTA, floating left dock, and dual mobile showcase" width="100%" />
      <p align="center"><strong>Hero Section (<code>#home</code>)</strong><br /><sub>Drafting-grid canvas, quote bar with live clock and Resume CTA, floating left dock, animated fountain pen signature, and staggered mobile app mockups.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="design-system-audit/references/media_1798207474079_aa9e996e.jpg" alt="Skills section showing edge-faded horizontal marquee rows for Languages, Frontend, and Backend and APIs" width="100%" />
      <p align="center"><strong>Skills Section (<code>#skills</code>)</strong><br /><sub>Editorial serif header paired with handwritten annotation, pen-drawn flourish underline, and edge-faded horizontal marquee rows.</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="design-system-audit/references/media_1798207484711_bb638468.jpg" alt="Projects showcase card for SocialInt with numbered highlights, 16:9 app preview, tech stack pills, and GitHub and Live Preview buttons" width="100%" />
      <p align="center"><strong>Project Deck (<code>#projects</code> — SocialInt)</strong><br /><sub>Sticky stacked project card with italic serif title, numbered highlights, 16:9 application preview, tech stack pills, and GitHub / Live Preview actions.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="design-system-audit/references/media_1798207503885_61d70f4f.jpg" alt="Certificates and Achievements section displaying museum-framed GSSoC 2026 certificate and Letter of Recognition" width="100%" />
      <p align="center"><strong>Certificates &amp; Achievements (<code>#achievements</code>)</strong><br /><sub>Auto-discovered gallery displaying museum-framed certificates and Letter of Recognition from <code>public/certificates/</code>.</sub></p>
    </td>
  </tr>
</table>

<details>
  <summary><strong>View full-page desktop screenshot</strong> (<code>public/certificates/18.neelx.workers.dev_.png</code>)</summary>
  <br />
  <p align="center">
    <img src="public/certificates/18.neelx.workers.dev_.png" alt="Full-page desktop capture of Neelabh Shukla's live portfolio at 18.neelx.workers.dev" width="100%" />
    <br />
    <sub>Full-page desktop capture of the live site at <code>https://18.neelx.workers.dev</code>.</sub>
  </p>
</details>

<!-- TODO: Mobile screenshots can be added here once captured (e.g., docs/screenshots/mobile-home.png and docs/screenshots/mobile-projects.png). -->

---

## About the Project

This repository powers the personal portfolio website of **Neelabh Shukla**, live at [18.neelx.workers.dev](https://18.neelx.workers.dev).

Rather than presenting a generic resume page, the site is designed as a single-page editorial product that helps recruiters, hiring managers, and fellow developers quickly evaluate:

- **Who I am** — identity, engineering focus, and current learning direction.
- **What I have built** — curated full-stack and AI projects with live demos, repositories, and technology stacks.
- **Where I have contributed** — internships, client work, and verified open-source recognition (GSSoC '26 Top 50 AI Track).
- **How actively I ship** — real-time GitHub contributions, streaks, and activity heatmap pulled directly from the GitHub API.
- **How to reach me** — a validated, rate-limited contact form backed by Resend.

**Design philosophy:** Warm editorial stationery meets tactile web engineering — pairing magazine-grade serif/sans typography with subtle paper grain, a drafting-grid hero, handwritten annotations, physics-driven interactions, and restrained motion that respects `prefers-reduced-motion`.

---

## Features

- **Adaptive Navigation Dock (`Dock.tsx`)** — Fixed left vertical dock with mouse-proximity magnification on desktop (`≥ 1024px`, 6 sections) and a bottom pill dock with touch magnification on mobile (`< 1024px`, 5 sections), plus an active-section indicator via `useActiveSection`.
- **Light & Dark Mode** — Default warm blush-cream light theme (`#F8F0ED`) with a class-based dark theme (`#171214`) persisted in `localStorage`, initialized with an inline anti-FOUC script, and transitioned using a circular View Transition wipe (`::view-transition-new(root)`).
- **Hero & Introduction (`Hero.tsx`)** — Animated stroke-by-stroke SVG fountain pen signature (`PenAnimator` + `FountainPenSvg`), top quote bar, live local clock, direct Resume PDF link, primary/secondary CTAs, social links, and a dual mobile app showcase.
- **About Section (`About.tsx` & `LanyardCard.tsx`)** — Editorial introduction paired with an interactive, physics-driven hanging ID badge lanyard.
- **Academics Timeline (`EducationTimeline.tsx`)** — Responsive education history rendering a vertical rail on mobile and a horizontal two-column timeline on tablet/desktop.
- **Experience & Open Source (`Experience.tsx`)** — Structured ledger covering internships (Sira Fabrics Pvt. Limited, IITianCraft) and open-source recognition (GSSoC '26 Top 50 AI Track Contributor with verification link).
- **Technical Skills (`Skills.tsx`)** — Seven categorized, edge-faded horizontal CSS marquees (Languages, Frontend, Backend & APIs, Database & ORM, AI & Agentic AI, Deployment & Cloud, Developer Tools) that pause on hover/focus.
- **Project Showcase (`Projects.tsx`)** — Sticky stacked deck highlighting **SocialInt**, **DeSpire**, **ProjX**, and **SS Technology**, complete with numbered highlights, 16:9 previews, brand tech pills, GitHub links, and live URLs.
- **Certificates & Achievements Gallery (`CertificatesGallery.tsx`)** — Server-side directory scan of `public/certificates/` (`src/lib/certificates.ts`) that automatically renders uploaded certificate images in museum-style frames with optional metadata overrides.
- **Live GitHub Activity (`StatsSection.tsx` & `/api/stats/github`)** — Real-time metrics (total contributions, current streak, longest streak, active days, best day) and a full-width dark contribution heatmap fetched from the GitHub GraphQL API (when `GITHUB_TOKEN` is set) with automatic public REST API fallback. Displays no fabricated numbers if upstream data is unavailable.
- **Contact Form (`ContactForm.tsx` & `/api/contact`)** — Client and server validation via React Hook Form + Zod, in-memory IP rate limiting (5 requests / 10 min), 16KB body cap, hidden honeypot spam trap, sanitized HTML + plain-text email templates with IST/UTC timestamps, and delivery through Resend.
- **SEO & Accessibility** — Open Graph and Twitter Card metadata, JSON-LD `Person` structured data, dynamic `robots.txt` and `sitemap.xml`, skip-to-content link, semantic landmarks, `aria-*` attributes, keyboard focus rings, and `prefers-reduced-motion` support.

> **Note on LeetCode integration:** Backend API routes (`/api/stats/leetcode` and `/api/leetcode`) and `src/lib/leetcode.ts` are already implemented, while the corresponding frontend UI components (`LeetCodeHeatmap.tsx` and `LeetCodeSection.tsx`) are currently unimplemented placeholders. See [Future Improvements](#future-improvements).

---

## Technology Stack

Every entry below is verified against `package.json` and active imports in `src/`.

| Category | Technology | Version | Purpose |
| --- | --- | --- | --- |
| **Framework** | Next.js (App Router) | `^16.0.0` | Server/client rendering, routing, API route handlers, metadata, and font loading |
| **Frontend** | React / React DOM | `^19.1.0` | Component architecture, hooks, refs, and interactive UI state |
| **Language** | TypeScript | `^5.8.3` | Strict static typing (`strict: true`, target `ES2022`) |
| **Styling** | Tailwind CSS & `@tailwindcss/postcss` | `^4.1.7` | Utility-first styling with CSS custom properties via `@theme inline` |
| **Class Utilities** | `clsx` & `tailwind-merge` | `^2.1.1` / `^3.3.0` | Conditional class merging via `src/lib/utils.ts` |
| **Animation** | Framer Motion | `^12.15.0` | Scroll-linked transforms, dock magnification, reveals, springs, and transitions |
| **SVG Animation** | Anime.js | `^4.0.2` | Pen-drawn underline flourish animations in `SectionHeader.tsx` |
| **Icons** | `lucide-react` | `^0.511.0` | Consistent UI, navigation, metadata, and form status iconography |
| **Form Management** | `react-hook-form` | `^7.56.4` | Performant contact form state, submission lifecycle, and accessibility wiring |
| **Validation** | `zod` & `@hookform/resolvers` | `^3.25.28` / `^5.0.1` | Shared client- and server-side contact form schema validation |
| **Email Integration** | Resend | `^4.5.2` | Transactional email delivery from `POST /api/contact` |
| **Edge Adapter** | `@opennextjs/cloudflare` | `^1.21.2` | Compiles the Next.js App Router app for the Cloudflare Workers runtime |
| **Deployment CLI** | Wrangler | `^4.177.0` | Local Workers preview, type generation, and deployment (`wrangler.jsonc`) |

---

## Project Structure

```text
portfolio-27/
├── design-system-audit/         # Reverse-engineered design system, audits & reference screenshots
│   ├── references/              # Desktop section screenshots used in this README
│   ├── DESIGN_SYSTEM.md         # Colors, typography, radii, shadows & identity
│   ├── COMPONENT_ARCHITECTURE.md
│   ├── RESPONSIVE_AUDIT.md
│   ├── TECH_STACK.md
│   ├── UI_UX_AUDIT.md
│   └── design-tokens.css        # Extracted CSS custom properties
├── public/
│   ├── _headers                 # Cloudflare static asset cache headers
│   ├── certificates/            # Auto-discovered certificate images & full-page capture
│   ├── images/                  # Hero, lanyard portrait, mobile mockups & LoR PDF
│   ├── projects/                # Project showcase preview images
│   ├── resume/                  # Resume PDF linked from the Hero CTA
│   ├── og-image.jpg             # Open Graph social sharing preview (1200×630)
│   └── og-image.png
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── contact/route.ts         # POST: Zod, rate limit, honeypot, Resend email
│   │   │   ├── leetcode/route.ts        # GET: LeetCode stats with optional ?refresh=1
│   │   │   └── stats/
│   │   │       ├── github/route.ts      # GET: Live GitHub stats (force-dynamic)
│   │   │       └── leetcode/route.ts    # GET: Cached LeetCode stats (revalidate = 3600)
│   │   ├── globals.css          # Tailwind v4 theme tokens, dark mode, marquee & View Transitions
│   │   ├── icon.svg             # Site favicon
│   │   ├── layout.tsx           # Google Fonts, SEO metadata, JSON-LD, anti-FOUC theme script
│   │   ├── page.tsx             # Single-page composition of all active portfolio sections
│   │   ├── robots.ts            # Robots metadata route
│   │   └── sitemap.ts           # Sitemap metadata route
│   ├── components/
│   │   ├── Hero.tsx, About.tsx, EducationTimeline.tsx, Experience.tsx
│   │   ├── Skills.tsx, Projects.tsx, CertificatesGallery.tsx, StatsSection.tsx
│   │   ├── ContactForm.tsx, Dock.tsx, LanyardCard.tsx, PenAnimator.tsx
│   │   ├── FountainPenSvg.tsx, HeroImageShowcase.tsx, SectionHeader.tsx
│   │   └── AlternatingSlideReveal.tsx, SocialIcons.tsx, TechIcons.tsx
│   ├── hooks/
│   │   ├── useActiveSection.ts  # IntersectionObserver active section tracker
│   │   └── useReducedMotion.ts  # Respects prefers-reduced-motion media query
│   └── lib/
│       ├── animations.ts        # Shared easing & motion constants
│       ├── certificates.ts      # Filesystem discovery for public/certificates/
│       ├── data.ts              # Portfolio content, config, projects & certificate metadata
│       ├── github.ts            # GitHub GraphQL + REST/contributions API client
│       ├── leetcode.ts          # LeetCode GraphQL + public mirror client
│       ├── resend.ts            # Resend client & sender configuration
│       ├── techStack.ts         # Tech marquee & project technology definitions
│       ├── utils.ts             # cn() class-merging helper
│       └── validation.ts        # Zod contact form schema
├── .env.example                 # Safe environment variable template
├── next.config.ts               # Next.js config, image settings & security headers
├── open-next.config.ts          # OpenNext Cloudflare adapter configuration
├── postcss.config.mjs           # PostCSS Tailwind v4 plugin
├── tsconfig.json                # TypeScript compiler configuration
├── wrangler.jsonc               # Cloudflare Workers deployment config
└── package.json                 # Dependencies and scripts
```

---

## Getting Started

### Prerequisites

- **Node.js** `20.x` LTS or newer (developed and verified locally with Node `v24.12.0`; `@types/node` targets `^22.15.21`)
- **npm** `10+` (verified locally with npm `11.19.1`; lockfile is `package-lock.json`)
- *(Optional)* A **Resend** API key to test contact form email delivery locally
- *(Optional)* A **GitHub** personal access token for the official GraphQL contribution graph

### Installation

```bash
git clone https://github.com/neelabhshukla018/portfolio-27.git
cd portfolio-27
npm install
```

### Environment Variables

Copy the example file and fill in only the values you need:

```bash
cp .env.example .env.local
```

| Variable | Purpose | Required |
| --- | --- | --- |
| `RESEND_API_KEY` | Resend API key used by `POST /api/contact` to send contact form emails | Required for contact form delivery |
| `CONTACT_FROM_EMAIL` | Verified sender email address in Resend (defaults to `onboarding@resend.dev` when unset) | Optional |
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL for SEO metadata, `sitemap.xml`, `robots.txt`, and Open Graph tags (falls back to `https://18.neelx.workers.dev`) | Optional |
| `GITHUB_TOKEN` | GitHub personal access token enabling the official GraphQL contribution graph in `/api/stats/github` (falls back to public REST API when unset) | Optional |
| `GITHUB_USERNAME` | Overrides the GitHub username fetched by `/api/stats/github` (defaults to `neelabhshukla018`) | Optional |

Example `.env.local` with safe placeholder values:

```env
RESEND_API_KEY=re_your_api_key_here
CONTACT_FROM_EMAIL=portfolio@yourdomain.com
NEXT_PUBLIC_SITE_URL=http://localhost:3000
GITHUB_TOKEN=ghp_your_token_here
GITHUB_USERNAME=neelabhshukla018
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

To generate Cloudflare Worker types from `wrangler.jsonc`:

```bash
npm run cf-typegen
```

---

## Deployment

This portfolio is deployed to **Cloudflare Workers** using **OpenNext (`@opennextjs/cloudflare`)** and **Wrangler**.

- **Live URL:** [https://18.neelx.workers.dev](https://18.neelx.workers.dev)
- **Worker Name:** `18` (`wrangler.jsonc`)
- **Entry Point:** `.open-next/worker.js`
- **Compatibility Flags:** `nodejs_compat`, `global_fetch_strictly_public`
- **Bindings:**
  - `ASSETS` — serves static assets from `.open-next/assets`
  - `IMAGES` — Cloudflare Images binding configured in `wrangler.jsonc`
  - `WORKER_SELF_REFERENCE` — self-reference service binding to worker `18`
- **Adapter Config:** `open-next.config.ts` (uses default `defineCloudflareConfig`; R2 incremental caching is commented out and ready to enable if needed)
- **Static Asset Headers:** `public/_headers` sets `Cache-Control: public,max-age=31536000,immutable` on `/_next/static/*`

### Deployment Commands

```bash
# Build with OpenNext and preview locally inside the Cloudflare Workers runtime
npm run preview

# Build and deploy to Cloudflare Workers
npm run deploy

# Build and upload a new Worker version without immediately promoting traffic
npm run upload
```

Configure production secrets (`RESEND_API_KEY`, `GITHUB_TOKEN`, etc.) using Cloudflare Workers Secrets / Wrangler rather than committing them to the repository.

---

## Design System

The visual language is documented in detail inside [`design-system-audit/`](design-system-audit/README.md). Here is a quick overview:

### Color Palette

| Role | Light Mode (`:root`) | Dark Mode (`html.dark`) | Token |
| --- | --- | --- | --- |
| Background | `#F8F0ED` | `#171214` | `--background` |
| Surface / Card | `#FFF9F6` | `#211A1D` | `--surface` |
| Secondary Surface | `#F1E2DE` | `#2C2226` | `--surface-secondary` |
| Foreground Ink | `#302326` | `#F6ECEA` | `--foreground` |
| Secondary Text | `#76646A` | `#C3B0B5` | `--secondary` |
| Muted Text | `#A18E93` | `#937E84` | `--text-muted` |
| Accent (Dusty Rose) | `#B85C70` | `#D67589` | `--accent` |
| Accent Hover | `#963F55` | `#E28B9D` | `--accent-hover` |
| Border | `#E8D5D3` | `#382B30` | `--border` |
| Success | `#71836D` | `#86A381` | `--success` |

### Typography

All four typefaces are loaded through `next/font/google` with `display: "swap"`:

- **Serif Display (`--font-serif`):** `Playfair Display` (`400–700`, normal & italic) — headings, project titles, editorial quotes.
- **Sans UI (`--font-sans`):** `Manrope` (`400–700`) — body copy, buttons, form controls, navigation.
- **Handwritten (`--font-hand`):** `Caveat` (`500–700`) — greetings and side annotations.
- **Monospace (`--font-mono`):** `JetBrains Mono` (`400–600`) — section indices, dates, tags, counters, and metrics.

### Layout, Responsiveness & Motion

- **Layout:** Centered `.studio-container` (`max-width: 1440px`) with desktop left clearance for the vertical dock (`clamp(6rem, 8.5vw, 7.75rem)`).
- **Breakpoints:** Base (`< 380px`), `min-[380px]:`, `sm` (`640px`), `md` (`768px`), `lg` (`1024px`), `xl` (`1280px`). Safe-area insets are handled with `viewportFit: "cover"` and `.pb-dock-safe`.
- **Animation:** Editorial easing (`cubic-bezier(0.22, 1, 0.36, 1)`) using Framer Motion reveals/springs, Anime.js underline flourishes, CSS infinite marquees, and `startViewTransition` circular theme wipes.
- **Reusable Primitives:** `SectionHeader`, `AlternatingSlideReveal`, `SocialIcons`, `TechIcons`, and `cn()`.

For complete token definitions, layout specifications, and component breakdowns, see:
- [`design-system-audit/DESIGN_SYSTEM.md`](design-system-audit/DESIGN_SYSTEM.md)
- [`design-system-audit/design-tokens.css`](design-system-audit/design-tokens.css)
- [`design-system-audit/RESPONSIVE_AUDIT.md`](design-system-audit/RESPONSIVE_AUDIT.md)
- [`design-system-audit/COMPONENT_ARCHITECTURE.md`](design-system-audit/COMPONENT_ARCHITECTURE.md)

---

## SEO and Performance

Verified optimizations implemented in the codebase:

- **Metadata & Social Previews (`src/app/layout.tsx`):** Canonical URL, title templates, keywords, `robots` directives, Open Graph tags (`/og-image.jpg?v=2`, `1200×630`), and Twitter `summary_large_image` card.
- **Structured Data:** Embedded JSON-LD `Person` schema referencing education (`Shri Ramswaroop Memorial University`), role, location, and `sameAs` social profiles.
- **Crawling & Indexing:** Dynamic `robots.txt` (`src/app/robots.ts`) and `sitemap.xml` (`src/app/sitemap.ts`).
- **Font Optimization:** Four Google Fonts self-hosted via `next/font/google` with `display: "swap"` and CSS variables.
- **Security Headers (`next.config.ts`):** Sends `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, and `Referrer-Policy: strict-origin-when-cross-origin` on all routes.
- **Edge Caching (`public/_headers`):** Immutable 1-year cache policy on `/_next/static/*`.
- **Accessibility:** Skip-to-main-content link, semantic `<main>` / `<section>` landmarks with `aria-label`, `aria-current="location"` on the active dock item, high-contrast `:focus-visible` outlines, and `prefers-reduced-motion` support across CSS and JS animations.
- **Image Configuration Note:** `next.config.ts` currently sets `images.unoptimized: true` (with `formats: ["image/avif", "image/webp"]`), while `wrangler.jsonc` provides the Cloudflare `IMAGES` binding.

---

## Developer

**Neelabh Shukla**

B.Tech Computer Science and Engineering student at **Shri Ramswaroop Memorial University** (Lucknow, UP — 2024–2028). Interested in full-stack development, AI engineering, building practical products, and open-source contributions.

- **Portfolio:** [https://18.neelx.workers.dev](https://18.neelx.workers.dev)
- **GitHub:** [https://github.com/neelabhshukla018](https://github.com/neelabhshukla018)
- **LinkedIn:** [https://www.linkedin.com/in/neelabh-shukla-45b88a2a5/](https://www.linkedin.com/in/neelabh-shukla-45b88a2a5/)
- **LeetCode:** [https://leetcode.com/u/neelabhshukla018/](https://leetcode.com/u/neelabhshukla018/)

---

## Future Improvements

Planned or potential enhancements (not yet implemented):

- Build and mount the **LeetCode stats UI** (`LeetCodeSection.tsx` and `LeetCodeHeatmap.tsx`) connected to the existing `/api/stats/leetcode` and `/api/leetcode` endpoints.
- Add dedicated **mobile screenshots** to the Preview section.
- Remove unused dependencies (`gsap`, `@gsap/react`) and inactive/stub component files documented in `design-system-audit/AUDIT_SUMMARY.md`.
- Enable **R2 incremental caching** in `open-next.config.ts` for persistent ISR caching across Cloudflare edge locations.
- Optimize large static assets (such as the full-page PNG capture under `public/certificates/`) by moving documentation-only screenshots out of `public/` or compressing them to WebP.

---

## License

No `LICENSE` file is currently present in this repository. All rights are reserved by the author unless a license is explicitly added.
