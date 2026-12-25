# Tech Stack & Dependency Audit

> **Audit Scope:** Complete static inspection of `package.json`, `next.config.ts`, `open-next.config.ts`, `wrangler.jsonc`, `postcss.config.mjs`, `tsconfig.json`, and all imports in `src/`.
> **Legend:** **Confirmed** = explicitly installed and imported in source code. **Installed (Unused)** = present in `package.json` but not imported in `src/`.

## 1. Complete Technology Matrix

| Category | Technology | Version | Status | Purpose |
|---|---|---|---|---|
| **Frontend Framework** | Next.js (App Router) | `^16.0.0` | Confirmed | Full-stack React framework, SSR/SSG, API Route Handlers, metadata & font optimization |
| **UI Library** | React / React DOM | `^19.1.0` | Confirmed | Component rendering, hooks, refs, client interactivity |
| **Language** | TypeScript | `^5.8.3` | Confirmed | Static typing (`strict: true`, target `ES2022`, `jsx: "react-jsx"`) |
| **CSS Framework** | Tailwind CSS | `^4.1.7` | Confirmed | Utility-first styling via `@import "tailwindcss"` and `@theme inline` |
| **PostCSS Plugin** | `@tailwindcss/postcss` | `^4.1.7` | Confirmed | Tailwind v4 PostCSS integration (`postcss.config.mjs`) |
| **Class Utilities** | `clsx` + `tailwind-merge` | `^2.1.1` / `^3.3.0` | Confirmed | Conditional class merging via `cn()` in `src/lib/utils.ts` |
| **UI Component Libraries** | None (custom components) | N/A | Confirmed | No shadcn/ui, MUI, Chakra, Radix, or Headless UI installed; all UI components are hand-built |
| **Animation Library (Primary)** | Framer Motion | `^12.15.0` | Confirmed | Scroll-linked transforms (`useScroll`, `useTransform`, `useSpring`), dock magnification, reveals, modals |
| **Animation Library (SVG Draw)** | Anime.js | `^4.0.2` | Confirmed | Pen-drawn SVG flourish underline in `src/components/SectionHeader.tsx` (`animate`, `svg.createDrawable`) |
| **Animation Library (Installed)** | GSAP / `@gsap/react` | `^3.13.0` / `^2.1.2` | Installed (Unused) | Listed in `package.json` but **zero imports** found in `src/` |
| **Icon Library** | `lucide-react` | `^0.511.0` | Confirmed | Navigation, metadata, form status, and action icons |
| **Brand & Custom Icons** | Inline SVG + Devicon / Simple Icons CDN | `latest` (CDN) | Confirmed | `src/components/SocialIcons.tsx`, `src/components/TechIcons.tsx`, and external SVG URLs in `src/lib/techStack.ts` |
| **Typography Library** | `next/font/google` | Built into Next.js 16 | Confirmed | Self-hosted Google Fonts: `Playfair_Display`, `Manrope`, `Caveat`, `JetBrains_Mono` |
| **State Management** | React local state + refs | Built into React 19 | Confirmed | `useState`, `useRef`, `useEffect`, Framer Motion `MotionValue`; no Redux/Zustand/Context store |
| **Routing System** | Next.js App Router | Built into Next.js 16 | Confirmed | Single-page route (`src/app/page.tsx`) with hash-anchor navigation + 4 API routes |
| **Form Handling** | `react-hook-form` | `^7.56.4` | Confirmed | Contact form state, submission handling, and accessibility attributes (`src/components/ContactForm.tsx`) |
| **Validation** | `zod` + `@hookform/resolvers` | `^3.25.28` / `^5.0.1` | Confirmed | Shared client + server schema validation (`src/lib/validation.ts`) |
| **Email / Backend Integration** | Resend | `^4.5.2` | Confirmed | Transactional contact form email delivery (`src/lib/resend.ts`, `src/app/api/contact/route.ts`) |
| **External API Integrations** | GitHub GraphQL / REST + Contributions Proxy | Live HTTP | Confirmed | `src/lib/github.ts` (`api.github.com/graphql`, `api.github.com/users/...`, `github-contributions-api.jogruber.de`) |
| **External API Integrations** | LeetCode GraphQL + Heroku Mirror | Live HTTP | Confirmed | `src/lib/leetcode.ts` (`leetcode.com/graphql`, `leetcode-stats-api.herokuapp.com`) — API routes exist, UI stubs empty |
| **Database** | Not identified | N/A | Confirmed Absent | No ORM, database driver, or DB config present |
| **Authentication** | Not identified | N/A | Confirmed Absent | Public portfolio with no auth flow or session library |
| **Build Tool / Bundler** | Next.js (`next build`) | `^16.0.0` | Confirmed | Built-in Next.js compiler/bundler |
| **Deployment Platform** | Cloudflare Workers via OpenNext | `@opennextjs/cloudflare` `^1.21.2`, `wrangler` `^4.177.0` | Confirmed | Configured in `wrangler.jsonc` (`name: "18"`, `.open-next/worker.js`, `IMAGES` & `ASSETS` bindings) and `open-next.config.ts` |
| **Type Definitions** | `@types/node`, `@types/react`, `@types/react-dom` | `^22.15.21`, `^19.1.4`, `^19.1.4` | Confirmed | TypeScript dev dependencies |

---

## 2. Backend & API Endpoints

| Route | Method | Source File | Purpose |
|---|---|---|---|
| `/api/contact` | `POST` | `src/app/api/contact/route.ts` | Rate-limited (5 req / 10 min / IP, in-memory `Map`), 16KB body limit, Zod validation, honeypot spam trap, sends HTML + text email via Resend |
| `/api/stats/github` | `GET` | `src/app/api/stats/github/route.ts` | `force-dynamic`; fetches GitHub profile, stars, and 364-day contribution calendar via GraphQL (if `GITHUB_TOKEN` set) or REST fallback |
| `/api/stats/leetcode` | `GET` | `src/app/api/stats/leetcode/route.ts` | `revalidate = 3600`; fetches LeetCode stats via GraphQL or mirror fallback |
| `/api/leetcode` | `GET` | `src/app/api/leetcode/route.ts` | `force-dynamic`; supports `?refresh=1` to bypass cache |

## 3. Environment Variables Referenced

Source: `.env.example`, `src/lib/data.ts`, `src/lib/resend.ts`, `src/lib/github.ts`.

| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | For contact form | Authenticates Resend client (`src/lib/resend.ts`) |
| `CONTACT_FROM_EMAIL` | Optional | Verified sender address; defaults to `Portfolio Contact <onboarding@resend.dev>` |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical URL for SEO/OpenGraph/sitemap; falls back to `https://18.neelx.workers.dev` |
| `GITHUB_TOKEN` | Optional | Enables official GitHub GraphQL contribution calendar |
| `GITHUB_USERNAME` | Optional | Overrides default `neelabhshukla018` |

## 4. Security Headers

Configured in `next.config.ts` and `public/_headers`:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `/_next/static/*`: `Cache-Control: public,max-age=31536000,immutable`
- `images.unoptimized: true`, `images.formats: ["image/avif", "image/webp"]`
