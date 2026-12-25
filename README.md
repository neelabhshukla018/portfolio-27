# Website Design System & Architecture Audit

A complete, read-only reverse-engineering audit of the **Neelabh Shukla** portfolio website (`neelabh-shukla-portfolio`). This directory documents the verified frontend technology stack, light and dark design systems, typography, section-by-section UI/UX layout, component architecture, responsive behavior, visual assets, and ready-to-use **Google Stitch** recreation specifications.

![Next.js](https://img.shields.io/badge/Next.js-16.0.0-000000?style=flat-square&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=flat-square&logo=react&logoColor=111111)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.7-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.15.0-0055FF?style=flat-square&logo=framer&logoColor=white)
![Anime.js](https://img.shields.io/badge/Anime.js-4.0.2-252423?style=flat-square)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-OpenNext_1.21.2-F38020?style=flat-square&logo=cloudflare&logoColor=white)

> **Scope Note:** No application source code, assets, or generated audit documents were modified during the creation of this documentation. Every technical fact is grounded directly in the inspected repository files.

---

## Original Website — Visual References

The four unedited screenshots below capture the visual appearance, typography, spacing, and tactile craft identity of the original portfolio website in its default light theme.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="design-system-audit/references/media_1798207426064_eecda0fe.jpg" alt="Hero section featuring calligraphic signature with fountain pen, top quote bar, live clock, Resume CTA, floating left dock, and dual mobile app mockups" width="100%" />
      <p align="center"><strong>1. Hero Section (<code>#home</code>)</strong><br /><sub>Drafting-grid canvas, top quote bar with live clock and Resume CTA, floating left vertical dock, animated fountain pen signature (<em>"Neelabh Shukla."</em>), primary/secondary pill CTAs, social links, and staggered mobile app mockups.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="design-system-audit/references/media_1798207474079_aa9e996e.jpg" alt="Tools and craft skills section showing horizontal marquee rows for Languages, Frontend, and Backend and APIs" width="100%" />
      <p align="center"><strong>2. Skills Section (<code>#skills</code> — "Tools &amp; craft")</strong><br /><sub>Editorial serif heading paired with tilted handwritten <em>"stack &amp; systems"</em> note, flourish underline, and edge-faded horizontal marquee rows for Languages (5), Frontend (7), and Backend &amp; APIs (6).</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="design-system-audit/references/media_1798207484711_bb638468.jpg" alt="SocialInt project showcase card with numbered highlights, 16:9 app preview, tech stack pills, and GitHub and Live Preview buttons" width="100%" />
      <p align="center"><strong>3. Projects Deck (<code>#projects</code> — "SocialInt")</strong><br /><sub>Stacked project card with italic serif title, dusty-rose handwritten tagline, numbered highlights (<code>01</code>–<code>03</code>), clean 16:9 application preview, full-color tech stack pills, and GitHub / Live Preview CTAs.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="design-system-audit/references/media_1798207503885_61d70f4f.jpg" alt="Certificates and Achievements section with museum-framed GSSoC 2026 certificate and GS Labs Letter of Recognition" width="100%" />
      <p align="center"><strong>4. Certificates &amp; Achievements (<code>#achievements</code>)</strong><br /><sub>Museum-wall presentation featuring the landscape GSSoC 2026 Certificate of Participation with riveted plaque on the left and the tall portrait GS Labs Letter of Recognition on the right, each hung with brass pins and wires.</sub></p>
    </td>
  </tr>
</table>

---

## Project Overview

This audit provides a structured, developer- and designer-ready reference covering:

- **Complete frontend technology stack** with verified versions, API endpoints, environment variables, and security headers.
- **Color palette and design tokens** for both light mode (`:root`) and dark mode (`html.dark`), including component-level exact values.
- **Typography and font hierarchy** across all four self-hosted Google Fonts (`Playfair Display`, `Manrope`, `Caveat`, `JetBrains Mono`).
- **UI/UX design language** combining editorial magazine typography with tactile stationery craft.
- **Page-by-page layout analysis** of the single-page portfolio from Hero (`#home`) through Contact (`#contact`).
- **Component hierarchy** distinguishing active components from unused and empty files.
- **Frontend architecture** covering the Next.js App Router, data flow, and Cloudflare Workers deployment.
- **Responsive design** transformations from `360px` mobile viewports up to `1920px` ultrawide displays.
- **Animation and interaction system** including SVG calligraphy, Verlet lanyard physics, sticky card stacking, marquees, and View Transition theme wipes.
- **Asset inventory** documenting local images, PDFs, inline SVGs, Lucide icons, and external icon CDNs.
- **Google Stitch recreation instructions** packaged as a ready-to-use prompt and token reference.

---

## Documentation Index

| File | Description |
|---|---|
| [TECH_STACK.md](design-system-audit/TECH_STACK.md) | Technologies, versions and dependencies |
| [DESIGN_SYSTEM.md](design-system-audit/DESIGN_SYSTEM.md) | Colors, fonts, spacing and visual identity |
| [UI_UX_AUDIT.md](design-system-audit/UI_UX_AUDIT.md) | Complete page and section analysis |
| [COMPONENT_ARCHITECTURE.md](design-system-audit/COMPONENT_ARCHITECTURE.md) | Components and architecture |
| [RESPONSIVE_AUDIT.md](design-system-audit/RESPONSIVE_AUDIT.md) | Responsive behavior and breakpoints |
| [ASSET_INVENTORY.md](design-system-audit/ASSET_INVENTORY.md) | Images, icons, fonts and assets |
| [STITCH_RECREATION_PROMPT.md](design-system-audit/STITCH_RECREATION_PROMPT.md) | Ready-to-use Google Stitch prompt |
| [design-tokens.css](design-system-audit/design-tokens.css) | Extracted CSS variables |
| [architecture-diagram.md](design-system-audit/architecture-diagram.md) | Mermaid architecture diagrams |
| [AUDIT_SUMMARY.md](design-system-audit/AUDIT_SUMMARY.md) | Complete audit summary |

---

## Verified Technology Stack

All versions below are verified against `package.json` and source imports documented in [TECH_STACK.md](design-system-audit/TECH_STACK.md).

### Active Technologies

| Category | Technology | Version | Role |
|---|---|---|---|
| **Framework** | Next.js (App Router) | `^16.0.0` | SSR/SSG, routing, metadata, font optimization, API route handlers |
| **UI Library** | React / React DOM | `^19.1.0` | Component rendering, hooks, refs, and client interactivity |
| **Language** | TypeScript | `^5.8.3` | Static typing (`strict: true`, target `ES2022`) |
| **Styling** | Tailwind CSS / `@tailwindcss/postcss` | `^4.1.7` | Utility-first CSS with `@theme inline` tokens |
| **Animation (Primary)** | Framer Motion | `^12.15.0` | Scroll-linked transforms, dock magnification, reveals, and springs |
| **Animation (SVG Draw)** | Anime.js | `^4.0.2` | Pen-drawn flourish underline in `SectionHeader.tsx` |
| **Icons** | `lucide-react` | `^0.511.0` | Navigation, metadata, form status, and action icons |
| **Forms** | `react-hook-form` | `^7.56.4` | Contact form state, submission, and accessibility attributes |
| **Validation** | `zod` + `@hookform/resolvers` | `^3.25.28` / `^5.0.1` | Shared client and server schema validation |
| **Email Delivery** | Resend | `^4.5.2` | Transactional contact form email via `/api/contact` |
| **Adapter** | OpenNext (`@opennextjs/cloudflare`) | `^1.21.2` | Compiles Next.js app for Cloudflare Workers runtime |
| **Deployment** | Cloudflare Workers (`wrangler`) | `^4.177.0` | Edge runtime configured in `wrangler.jsonc` (`IMAGES` & `ASSETS` bindings) |

### Installed but Unused Dependencies

| Package | Version | Status | Notes |
|---|---|---|---|
| `gsap` | `^3.13.0` | Installed (Unused) | Present in `package.json`; zero imports found in `src/` |
| `@gsap/react` | `^2.1.2` | Installed (Unused) | Present in `package.json`; zero imports found in `src/` |

---

## Design System Overview

The portfolio uses a **warm editorial stationery** identity — pairing magazine-style serif/sans typography with tactile craft elements such as handwritten annotations, a drafting-grid hero, wood-and-brass picture frames, and a physics-driven hanging ID badge.

### Color Palette Preview

#### Light Mode (Default — `:root`)

| Swatch | Role | Token | HEX | RGB |
|---|---|---|---|---|
| ![#F8F0ED](https://img.shields.io/badge/-%23F8F0ED-F8F0ED?style=flat-square) | Primary Background | `--background` | `#F8F0ED` | `rgb(248, 240, 237)` |
| ![#FFF9F6](https://img.shields.io/badge/-%23FFF9F6-FFF9F6?style=flat-square) | Surface / Cards | `--surface` | `#FFF9F6` | `rgb(255, 249, 246)` |
| ![#F1E2DE](https://img.shields.io/badge/-%23F1E2DE-F1E2DE?style=flat-square) | Secondary Surface | `--surface-secondary` | `#F1E2DE` | `rgb(241, 226, 222)` |
| ![#302326](https://img.shields.io/badge/-%23302326-302326?style=flat-square) | Primary Ink / Headings | `--foreground` | `#302326` | `rgb(48, 35, 38)` |
| ![#76646A](https://img.shields.io/badge/-%2376646A-76646A?style=flat-square) | Secondary Body Text | `--secondary` | `#76646A` | `rgb(118, 100, 106)` |
| ![#A18E93](https://img.shields.io/badge/-%23A18E93-A18E93?style=flat-square) | Muted Metadata / Labels | `--text-muted` | `#A18E93` | `rgb(161, 142, 147)` |
| ![#B85C70](https://img.shields.io/badge/-%23B85C70-B85C70?style=flat-square) | Primary Accent (Dusty Rose) | `--accent` | `#B85C70` | `rgb(184, 92, 112)` |
| ![#963F55](https://img.shields.io/badge/-%23963F55-963F55?style=flat-square) | Accent Hover | `--accent-hover` | `#963F55` | `rgb(150, 63, 85)` |
| ![#E9C6CC](https://img.shields.io/badge/-%23E9C6CC-E9C6CC?style=flat-square) | Soft Accent Wash | `--accent-soft` | `#E9C6CC` | `rgb(233, 198, 204)` |
| ![#E8D5D3](https://img.shields.io/badge/-%23E8D5D3-E8D5D3?style=flat-square) | Hairline Border | `--border` | `#E8D5D3` | `rgb(232, 213, 211)` |
| ![#71836D](https://img.shields.io/badge/-%2371836D-71836D?style=flat-square) | Success Indicator | `--success` | `#71836D` | `rgb(113, 131, 109)` |

#### Dark Mode (`html.dark` Toggle)

| Swatch | Role | Token | HEX |
|---|---|---|---|
| ![#171214](https://img.shields.io/badge/-%23171214-171214?style=flat-square) | Primary Background | `--background` | `#171214` |
| ![#211A1D](https://img.shields.io/badge/-%23211A1D-211A1D?style=flat-square) | Surface / Cards | `--surface` | `#211A1D` |
| ![#F6ECEA](https://img.shields.io/badge/-%23F6ECEA-F6ECEA?style=flat-square) | Primary Ink | `--foreground` | `#F6ECEA` |
| ![#D67589](https://img.shields.io/badge/-%23D67589-D67589?style=flat-square) | Primary Accent | `--accent` | `#D67589` |
| ![#382B30](https://img.shields.io/badge/-%23382B30-382B30?style=flat-square) | Hairline Border | `--border` | `#382B30` |

### Typography

All four families are loaded via `next/font/google` with `display: "swap"`:

- **Display / Serif (`--font-serif`):** `Playfair Display` (`400, 500, 600, 700`, normal & italic) — section titles, project names, quote bar, editorial lead.
- **UI / Body (`--font-sans`):** `Manrope` (`400, 500, 600, 700`) — body copy, buttons, chips, form inputs, live clock.
- **Handwritten (`--font-hand`):** `Caveat` (`500, 600, 700`) — rose annotations, greetings, section side notes, lanyard vertical name.
- **Monospace (`--font-mono`):** `JetBrains Mono` (`400, 500, 600`) — uppercase eyebrows, dates, tags, counters, tooltips, GitHub metrics.

### Visual Identity & Tokens

- **Background Theme:** Light mode default (`#F8F0ED` / `#FFF9F6` alternating bands) with class-based dark mode persisted in `localStorage` (`"theme"`). Hero adds a `72px` masked `.editorial-grid` and `.paper-grain` texture.
- **Visual Style:** Editorial stationery minimalism with selective glassmorphism (`bg-surface/92 backdrop-blur-md`) applied strictly to the floating navigation dock. No neumorphism, brutalism, or neon gradients.
- **Border Radius:** `3px` (museum frames & heatmap cells), `6px` (tags), `8px` (tooltips), `12px` (inputs, tech pills, dock buttons), `16px` (education cards, stat boxes, desktop dock), `22px` (lanyard card), `24px` (stacked project cards, stats container), `9999px` (pill CTAs, mobile dock, timeline dots).
- **Shadows:** Warm espresso-tinted and dusty-rose diffused shadows (e.g., primary CTA `0 10px 24px rgba(184, 92, 112, 0.26)`, desktop dock `0 14px 38px rgba(37, 37, 37, 0.08)`).
- **Spacing System:** Centered `.studio-container` (`max-width: 1440px`) with desktop left clearance for the dock (`clamp(6rem, 8.5vw, 7.75rem)`) and alternating section rhythm (`py-20 md:py-28`, `80px` / `112px`).
- **Animation Philosophy:** Calm editorial easing (`cubic-bezier(0.22, 1, 0.36, 1)`) featuring stroke-by-stroke SVG calligraphy, Anime.js flourish underlines, alternating scroll slide reveals, Verlet rope lanyard physics, infinite CSS marquees, sticky stacked card scaling, and an ink-blot View Transition theme wipe (`1250ms`). Full `prefers-reduced-motion` support is implemented.

---

## Architecture Overview

The application uses a **component-based architecture** built on the **Next.js 16 App Router**:

- **Server Shell & Data Layer (`src/app/layout.tsx`, `src/app/page.tsx`, `src/lib/*`):** Handles font loading, SEO/OpenGraph metadata, JSON-LD `Person` schema, anti-FOUC dark theme script, static data modules (`data.ts`, `techStack.ts`), and server-side filesystem discovery for `public/certificates/`.
- **Single-Page Route (`src/app/page.tsx`):** Composes 9 sequential sections (`#home`, `#about`, `#education`, `#experience`, `#skills`, `#projects`, `#achievements`, `#stats`, `#contact`) navigated via hash anchors from the shared `Dock` component.
- **Shared Components:** `SectionHeader` (used across sections with Anime.js underline), `AlternatingSlideReveal` (wraps sections for directional scroll reveals), `SocialIcons`, and `TechIcons`.
- **API Integration:** Four route handlers provide transactional email (`/api/contact`), live GitHub stats (`/api/stats/github`, `force-dynamic`), and LeetCode endpoints (`/api/stats/leetcode`, `/api/leetcode`).
- **Contact Form Lifecycle:** Client validation with React Hook Form + Zod, JSON `POST` to `/api/contact`, IP rate limiting (5 req / 10 min, in-memory `Map`), 16KB body cap, server-side Zod re-validation, honeypot spam trap, and delivery via Resend.
- **Deployment Architecture:** Built with OpenNext (`@opennextjs/cloudflare`) and deployed to **Cloudflare Workers** (`wrangler.jsonc` with `IMAGES` and `ASSETS` bindings).

### High-Level Application Architecture

Source: [architecture-diagram.md](design-system-audit/architecture-diagram.md)

```mermaid
flowchart TB
    Browser["Browser Client"]
    CF["Cloudflare Workers (OpenNext)"]

    subgraph NextApp["Next.js 16 App Router"]
        Layout["layout.tsx\n(Fonts, Metadata, JSON-LD, Theme Script)"]
        Page["page.tsx\n(HomePage Server Component)"]
        CertFS["lib/certificates.ts\n(fs scan public/certificates)"]
        StaticData["lib/data.ts & lib/techStack.ts"]
        ContactAPI["POST /api/contact\n(Rate Limit, Zod, Honeypot)"]
        GitHubAPI["GET /api/stats/github\n(force-dynamic)"]
        LeetCodeAPI["GET /api/stats/leetcode & /api/leetcode"]
    end

    subgraph External["External Services"]
        Resend["Resend Email API"]
        GitHubGQL["GitHub GraphQL / REST API\n+ Contributions Proxy"]
        LeetCodeGQL["LeetCode GraphQL\n+ Public Mirror"]
        IconCDN["Devicon & Simple Icons CDNs"]
        GFonts["Google Fonts (next/font/google)"]
    end

    Browser --> CF --> Layout --> Page
    Page --> CertFS
    Page --> StaticData
    Browser -.->|"fetch on mount"| GitHubAPI --> GitHubGQL
    Browser -.->|"form POST"| ContactAPI --> Resend
    LeetCodeAPI --> LeetCodeGQL
    Browser -.->|"SVG icons"| IconCDN
    Layout -.->|"self-hosted"| GFonts
```

### Contact Form Request Lifecycle

```mermaid
sequenceDiagram
    participant U as User
    participant CF as ContactForm (Client)
    participant API as POST /api/contact
    participant R as Resend API

    U->>CF: Fill name, email, subject, message
    CF->>CF: Validate with Zod (contactFormSchema)
    CF->>API: POST JSON payload
    API->>API: Check IP rate limit (5 / 10 min)
    API->>API: Enforce 16KB body limit
    API->>API: Re-validate with Zod schema
    API->>API: Check honeypot field (website)
    alt Honeypot filled
        API-->>CF: 200 OK (silent drop)
    else Valid submission
        API->>R: resend.emails.send(HTML + text)
        R-->>API: Message ID / error
        API-->>CF: 200 OK / 502 / 503
        CF-->>U: Animated status banner (auto-dismiss 2.8s)
    end
```

Additional Mermaid diagrams (including the active page section flow) are available in [architecture-diagram.md](design-system-audit/architecture-diagram.md).

---

## Google Stitch Integration

Use this audit package with **Google Stitch** to recreate the original visual design accurately without drifting into generic layouts or color palettes.

### Recommended Workflow

1. **Open Google Stitch** and start a new web design project.
2. **Upload all four reference screenshots** from `design-system-audit/references/` to anchor visual fidelity.
3. **Provide [STITCH_RECREATION_PROMPT.md](design-system-audit/STITCH_RECREATION_PROMPT.md)** as the primary prompt describing layout, sections, and strict constraints.
4. **Provide [DESIGN_SYSTEM.md](design-system-audit/DESIGN_SYSTEM.md)** to enforce the exact typography hierarchy, spacing, elevation, and interaction language.
5. **Provide [design-tokens.css](design-system-audit/design-tokens.css)** so exact HEX codes, font tokens, radii, and shadows are preserved.
6. **Provide [UI_UX_AUDIT.md](design-system-audit/UI_UX_AUDIT.md)** for section-by-section structure and copy context.
7. **Ask Stitch to recreate the existing visual design** verbatim without introducing new colors, fonts, or sections.
8. **Export the generated design** for frontend implementation alongside the verified assets listed in [ASSET_INVENTORY.md](design-system-audit/ASSET_INVENTORY.md).

**Primary Prompt:** [STITCH_RECREATION_PROMPT.md](design-system-audit/STITCH_RECREATION_PROMPT.md)

---

## Project Structure

```text
design-system-audit/
├── references/
│   ├── media_1798207426064_eecda0fe.jpg   # Hero section screenshot
│   ├── media_1798207474079_aa9e996e.jpg   # Skills section screenshot
│   ├── media_1798207484711_bb638468.jpg   # Projects (SocialInt) screenshot
│   └── media_1798207503885_61d70f4f.jpg   # Certificates & Achievements screenshot
├── architecture-diagram.md
├── ASSET_INVENTORY.md
├── AUDIT_SUMMARY.md
├── COMPONENT_ARCHITECTURE.md
├── design-tokens.css
├── DESIGN_SYSTEM.md
├── README.md
├── RESPONSIVE_AUDIT.md
├── STITCH_RECREATION_PROMPT.md
├── TECH_STACK.md
└── UI_UX_AUDIT.md
```

---

## Audit Methodology

This reverse-engineering audit was conducted strictly through static, read-only inspection of:

- **Source code** across `src/app/`, `src/components/`, `src/hooks/`, and `src/lib/`.
- **Package dependencies** in `package.json`.
- **Configuration files** (`next.config.ts`, `open-next.config.ts`, `wrangler.jsonc`, `postcss.config.mjs`, `tsconfig.json`, `.env.example`, `public/_headers`).
- **Stylesheets** (`src/app/globals.css`) and component-level Tailwind v4 utility classes.
- **Components** including active sections, shared primitives, unused files, and empty stubs.
- **Assets** in `public/` (pixel dimensions, formats, file sizes) plus inline SVGs and CDN icon registries.
- **Responsive CSS** across Tailwind breakpoints (`sm`, `md`, `lg`, `xl`), custom `min-[380px]:` queries, `clamp()` helpers, and safe-area rules.
- **Animation implementations** across Framer Motion, Anime.js, CSS keyframes, `requestAnimationFrame` calligraphy, and Verlet physics.
- **Deployment configuration** targeting Cloudflare Workers via OpenNext.

Throughout the documentation, **verified facts** (explicitly present in code, config, or assets) are distinguished from **inferred observations** (behaviors derived from CSS geometry and layout rules) and **unused dependencies** (listed in `package.json` but unimported in `src/`).

---

## Important Findings

Key verified observations from [AUDIT_SUMMARY.md](design-system-audit/AUDIT_SUMMARY.md):

- **Frontend Architecture:** Single-page Next.js 16 App Router site (`/`) with hash-anchor navigation and 4 API route handlers (`/api/contact`, `/api/stats/github`, `/api/stats/leetcode`, `/api/leetcode`).
- **Confirmed Stack:** React 19, TypeScript 5.8, Tailwind CSS 4.1, Framer Motion 12, Anime.js 4, Lucide React, React Hook Form, Zod, Resend, and OpenNext for Cloudflare Workers.
- **Light & Dark Themes:** Default warm blush-cream light mode (`#F8F0ED` / `#FFF9F6` / `#B85C70`) with class-based dark mode (`#171214` / `#211A1D` / `#D67589`) persisted in `localStorage` and transitioned via an ink-blot `startViewTransition` wipe.
- **Unused Dependencies:** `gsap` and `@gsap/react` are installed in `package.json` but are not imported anywhere in `src/`.
- **Inactive Components:** Six files exist in `src/components/` without being mounted in the active page: `CompareSlider.tsx`, `MobileProjectsCarousel.tsx`, `DockIcons.tsx`, `Footer.tsx`, `ScrollButtons.tsx`, and `DotRingCursor.tsx`.
- **Empty Component Files:** `LeetCodeHeatmap.tsx` and `LeetCodeSection.tsx` are `0`-byte empty stubs, even though `/api/stats/leetcode` and `/api/leetcode` routes exist.
- **Database & Authentication Status:** Confirmed absent — there is no ORM, database driver, database configuration, or authentication system.
- **Live Data Integrity:** GitHub contribution statistics are fetched live via GraphQL (when `GITHUB_TOKEN` is set) or a public REST fallback; no fabricated metrics are displayed when unavailable.
