# Component Architecture & Software Design

> **Source of Truth:** Complete file inspection of `src/app/`, `src/components/`, `src/hooks/`, and `src/lib/`.

---

## 1. Architectural Pattern

This project uses a **Component-Based Architecture** built on the **Next.js 16 App Router**, with clear separation of concerns across:
- **Server Shell & Data Layer (`src/app/layout.tsx`, `src/app/page.tsx`, `src/lib/*`)**: SEO metadata, font loading, static portfolio content (`data.ts`, `techStack.ts`), filesystem certificate discovery (`certificates.ts`), and external API adapters (`github.ts`, `leetcode.ts`, `resend.ts`).
- **Presentation Layer (`src/components/*`)**: Self-contained interactive UI sections and micro-widgets (mostly `"use client"` due to Framer Motion, physics loops, and form state).
- **Reusable Behavior Layer (`src/hooks/*`)**: Scroll-spy navigation (`useActiveSection`) and accessibility motion detection (`useReducedMotion`).
- **API Route Handlers (`src/app/api/*`)**: Thin HTTP boundary layer handling rate limiting, validation, caching headers, and service delegation.

> It does **not** follow MVC, Redux, Feature-Sliced Design, or strict Atomic Design.

---

## 2. Active Component Hierarchy Tree

Rendered from `src/app/layout.tsx` → `src/app/page.tsx`:

```text
RootLayout (src/app/layout.tsx) [Server]
├── Inline Theme Script (prevents FOUC for html.dark)
├── Skip-to-Content Link (#main-content)
├── JSON-LD Person Schema
└── HomePage (src/app/page.tsx) [Server]
    ├── Dock (src/components/Dock.tsx) [Client]
    │   ├── DesktopDockIcon (internal, ×6 nav items)
    │   ├── Desktop Theme Toggle Button (ink-blot View Transition)
    │   └── Mobile Bottom Pill Dock
    │       ├── MobileDockIcon (internal, ×5 nav items — excludes "Academics")
    │       └── Mobile Theme Toggle Button
    └── <main id="main-content" class="pb-dock-safe">
        ├── Hero (src/components/Hero.tsx) [Client]
        │   ├── PenAnimator (src/components/PenAnimator.tsx)
        │   │   └── FountainPenSvg (src/components/FountainPenSvg.tsx)
        │   ├── SocialIcons: GmailMark, GitHubMark, LinkedInMark, LeetCodeMark
        │   └── HeroImageShowcase (src/components/HeroImageShowcase.tsx) [Server]
        │
        ├── AlternatingSlideReveal (direction="left")
        │   └── About (src/components/About.tsx) [Client]
        │       ├── SectionHeader (src/components/SectionHeader.tsx) [Anime.js]
        │       └── LanyardCard (src/components/LanyardCard.tsx) [Verlet physics]
        │
        ├── AlternatingSlideReveal (direction="right")
        │   └── EducationTimeline (src/components/EducationTimeline.tsx) [Client]
        │       ├── SectionHeader
        │       └── ScoreStat (internal helper)
        │
        ├── AlternatingSlideReveal (direction="left")
        │   └── Experience (src/components/Experience.tsx) [Client]
        │       └── SectionHeader
        │
        ├── AlternatingSlideReveal (direction="right")
        │   └── Skills (src/components/Skills.tsx) [Client]
        │       ├── SectionHeader
        │       └── TechMarqueeRow (internal, ×7 categories)
        │           └── TechPill (internal)
        │               └── CustomTechIcon (src/components/TechIcons.tsx)
        │
        ├── Projects (src/components/Projects.tsx) [Client] (not wrapped in AlternatingSlideReveal)
        │   ├── SectionHeader
        │   └── StackedProjectCard (internal, ×4 projects)
        │       ├── TechLogoChip (internal)
        │       │   └── CustomTechIcon
        │       └── GitHubMark (src/components/SocialIcons.tsx)
        │
        ├── AlternatingSlideReveal (direction="right")
        │   └── CertificatesGallery (src/components/CertificatesGallery.tsx) [Client]
        │       ├── SectionHeader
        │       └── PhotoFrame (internal, ×3 curated triptych)
        │
        ├── AlternatingSlideReveal (direction="left")
        │   └── StatsSection (src/components/StatsSection.tsx) [Client]
        │       ├── SectionHeader
        │       ├── GitHubMark
        │       ├── StatsSkeleton (internal)
        │       ├── StatBox (internal, ×4)
        │       └── ContributionHeatmap (internal)
        │
        └── AlternatingSlideReveal (direction="right")
            └── ContactForm (src/components/ContactForm.tsx) [Client]
                ├── SectionHeader
                ├── SocialIcons: GmailMark, GitHubMark, LinkedInMark, LeetCodeMark, InstagramMark, XMark
                ├── React Hook Form + Zod validated form
                └── Closing Greeting Banner (inline inside ContactForm)
```

---

## 3. Inactive / Unused / Empty Files in `src/components/`

These files exist in the repository but are **not imported** into `src/app/layout.tsx` or `src/app/page.tsx`:

| File | Size | Status | Notes |
|---|---|---|---|
| `src/components/CompareSlider.tsx` | 24,827 bytes | Unused | Interactive before/after wireframe-to-shipped slider with curved clip-path & canvas particles |
| `src/components/MobileProjectsCarousel.tsx` | 20,967 bytes | Unused | Horizontal Apple-style mobile carousel + modal for projects; exports `TechLogoChip` |
| `src/components/DockIcons.tsx` | 14,237 bytes | Unused | Rich full-color custom SVG dock marks; active `Dock.tsx` uses `lucide-react` instead |
| `src/components/Footer.tsx` | 5,221 bytes | Unused | Standalone footer with signature path, social buttons, and back-to-top |
| `src/components/ScrollButtons.tsx` | 5,016 bytes | Unused | Floating bottom-right top/bottom scroll controls |
| `src/components/DotRingCursor.tsx` | 4,471 bytes | Unused | Custom dot + lagging ring cursor for fine pointers |
| `src/components/LeetCodeHeatmap.tsx` | 0 bytes | Empty stub | Empty file |
| `src/components/LeetCodeSection.tsx` | 0 bytes | Empty stub | Empty file |

---

## 4. Folder Structure Summary

```text
src/
├── app/
│   ├── api/
│   │   ├── contact/route.ts       # POST email handler (Resend + Zod + rate limit)
│   │   ├── leetcode/route.ts      # GET LeetCode stats (force-dynamic)
│   │   └── stats/
│   │       ├── github/route.ts    # GET GitHub stats & contributions (force-dynamic)
│   │       └── leetcode/route.ts  # GET LeetCode stats (revalidate: 3600)
│   ├── globals.css                # Tailwind v4 theme, CSS tokens, utilities, keyframes
│   ├── icon.svg                   # Brand monogram favicon ("N." in #302326 / #B85C70)
│   ├── layout.tsx                 # Fonts, metadata, JSON-LD, anti-FOUC dark script
│   ├── page.tsx                   # Single-page composition (reads certificates on server)
│   ├── robots.ts                  # Robots.txt generator
│   └── sitemap.ts                 # XML sitemap generator
├── components/                    # 26 component files (18 active, 6 unused, 2 empty)
├── hooks/
│   ├── useActiveSection.ts        # Scroll-spy for Dock active indicator
│   └── useReducedMotion.ts        # prefers-reduced-motion listener
└── lib/
    ├── animations.ts              # SVG calligraphy paths + EDITORIAL_EASE
    ├── certificates.ts            # Server-side fs scanner for public/certificates/
    ├── data.ts                    # SITE_CONFIG, ABOUT, EDUCATION, EXPERIENCE, PROJECTS, NAV_ITEMS
    ├── github.ts                  # GitHub GraphQL/REST client + streak computation
    ├── leetcode.ts                # LeetCode GraphQL/mirror client
    ├── resend.ts                  # Resend client singleton & sender config
    ├── techStack.ts               # TECH_STACK_ROWS (7 rows) + PROJECT_TECH_ITEMS
    ├── utils.ts                   # cn() helper (clsx + tailwind-merge)
    └── validation.ts              # Zod contactFormSchema
```

---

## 5. Data Flow & Communication

1. **Static Content:** Imported directly from `src/lib/data.ts` and `src/lib/techStack.ts` at build/render time.
2. **Certificates:** Read server-side in `HomePage` via `getCertificates()` (`node:fs` scan of `public/certificates/`, with metadata fallback from `CERTIFICATE_META`) and passed as props to `CertificatesGallery`.
3. **GitHub Live Stats:** Client-fetched inside `StatsSection` on mount (`GET /api/stats/github`, `cache: "no-store"`). Never uses fabricated fallback data.
4. **Contact Form:** Validated client-side via `react-hook-form` + `zodResolver(contactFormSchema)`, submitted as JSON to `POST /api/contact`, re-validated server-side with the same schema, then delivered via Resend.
5. **Theme State:** Stored in DOM class `html.dark` + `localStorage.getItem("theme")`, synced in `Dock.tsx` with an inline anti-FOUC script in `layout.tsx`.
6. **Active Section Sync:** `useActiveSection` listens to `scroll`/`resize` events and updates `Dock.tsx`.
