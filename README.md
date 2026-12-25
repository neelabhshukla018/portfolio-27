<div align="center">

# Neelabh Shukla — Personal Portfolio

**Full Stack Developer | AI Engineer | Product Builder**

A personal developer portfolio showcasing my projects, experience, skills, open-source work, and live GitHub activity.

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-18.neelx.workers.dev-B85C70?style=for-the-badge&logo=cloudflare&logoColor=white)](https://18.neelx.workers.dev)
[![GitHub](https://img.shields.io/badge/GitHub-neelabhshukla018-302326?style=for-the-badge&logo=github&logoColor=white)](https://github.com/neelabhshukla018)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Neelabh_Shukla-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/neelabhshukla018/)
[![LeetCode](https://img.shields.io/badge/LeetCode-neelabhshukla018-FFA116?style=for-the-badge&logo=leetcode&logoColor=111111)](https://leetcode.com/u/neelabhshukla018/)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19.1-61DAFB?style=flat-square&logo=react&logoColor=111111)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-OpenNext-F38020?style=flat-square&logo=cloudflare&logoColor=white)

</div>

---

## Preview

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="design-system-audit/references/media_1798207426064_eecda0fe.jpg" alt="Hero section featuring animated fountain pen signature, live clock, Resume CTA, floating left dock, and mobile app showcase" width="100%" />
      <p align="center"><strong>Hero Section</strong></p>
    </td>
    <td width="50%" valign="top">
      <img src="design-system-audit/references/media_1798207474079_aa9e996e.jpg" alt="Skills section showing horizontal marquee rows for Languages, Frontend, and Backend and APIs" width="100%" />
      <p align="center"><strong>Skills &amp; Stack</strong></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="design-system-audit/references/media_1798207484711_bb638468.jpg" alt="SocialInt project showcase card with highlights, 16:9 app preview, tech stack pills, and action buttons" width="100%" />
      <p align="center"><strong>Project Showcase</strong></p>
    </td>
    <td width="50%" valign="top">
      <img src="design-system-audit/references/media_1798207503885_61d70f4f.jpg" alt="Certificates and Achievements gallery displaying GSSoC 2026 certificate and Letter of Recognition" width="100%" />
      <p align="center"><strong>Certificates &amp; Achievements</strong></p>
    </td>
  </tr>
</table>

<!-- Mobile screenshots can be added here later. -->

---

## About

This is the source code for my personal portfolio, live at **[18.neelx.workers.dev](https://18.neelx.workers.dev)**.

I built it to give recruiters and developers a clean, fast way to explore my work — from shipped full-stack and AI projects to internships, open-source recognition, and live GitHub activity.

The design blends **warm editorial typography** with subtle, tactile details like handwritten notes, a drafting-grid hero, and smooth motion — keeping the experience calm, readable, and easy to navigate.

---

## Key Features

- **Responsive Navigation Dock** — Vertical floating dock on desktop and a bottom pill dock on mobile, with active section tracking.
- **Light & Dark Mode** — Warm blush-cream default theme with a smooth dark mode toggle saved in `localStorage`.
- **Interactive Hero** — Animated fountain pen signature, live local clock, Resume download, and mobile app mockups.
- **About & Lanyard Badge** — Short intro paired with an interactive hanging ID card.
- **Education & Experience** — Clean timelines covering academics, internships, and **GSSoC '26** (Top 50 AI Track).
- **Skills Marquee** — Infinite, pause-on-hover rows grouped by category.
- **Stacked Project Deck** — Highlights **SocialInt**, **DeSpire**, **ProjX**, and **SS Technology** with live links and source code.
- **Certificates Gallery** — Automatically reads and frames images placed in `public/certificates/`.
- **Live GitHub Stats** — Real-time contribution count, streaks, and activity heatmap via the GitHub API.
- **Contact Form** — Validated with React Hook Form + Zod, rate-limited, honeypot-protected, and delivered via Resend.
- **SEO & Accessibility** — Open Graph previews, JSON-LD schema, `sitemap.xml`, `robots.txt`, and `prefers-reduced-motion` support.

---

## Architecture

```mermaid
flowchart TB
    User["Browser"] --> CF["Cloudflare Workers (OpenNext)"]

    subgraph App["Next.js 16 App Router"]
        Page["Portfolio UI\n(page.tsx & components)"]
        Data["Static Content\n(src/lib/data.ts)"]
        Certs["Certificates Loader\n(public/certificates)"]
        ContactAPI["POST /api/contact\n(Zod + Rate Limit)"]
        GitHubAPI["GET /api/stats/github"]
        LeetCodeAPI["GET /api/stats/leetcode"]
    end

    subgraph Services["External Services"]
        Resend["Resend Email API"]
        GitHub["GitHub GraphQL / REST API"]
        LeetCode["LeetCode API"]
    end

    CF --> Page
    Page --> Data
    Page --> Certs
    User -.->|"submit form"| ContactAPI --> Resend
    User -.->|"fetch stats"| GitHubAPI --> GitHub
    LeetCodeAPI --> LeetCode
```

---

## Tech Stack

| Category | Technology | Version | Purpose |
| --- | --- | --- | --- |
| Framework | Next.js (App Router) | `^16.0.0` | Routing, rendering, API routes & SEO |
| UI Library | React | `^19.1.0` | Component architecture & interactivity |
| Language | TypeScript | `^5.8.3` | Strict static typing |
| Styling | Tailwind CSS | `^4.1.7` | Utility styling & theme tokens |
| Animation | Framer Motion | `^12.15.0` | Reveals, springs & dock interactions |
| SVG Draw | Anime.js | `^4.0.2` | Drawn underline flourishes |
| Icons | Lucide React | `^0.511.0` | UI & navigation icons |
| Forms | React Hook Form | `^7.56.4` | Form state & submission handling |
| Validation | Zod | `^3.25.28` | Client & server input validation |
| Email | Resend | `^4.5.2` | Contact form email delivery |
| Deployment | OpenNext + Wrangler | `^1.21.2` / `^4.177.0` | Cloudflare Workers build & deploy |

---

## Project Structure

```text
portfolio-27/
├── public/
│   ├── _headers                 # Cloudflare static asset cache rules
│   ├── certificates/            # Certificate images (auto-discovered)
│   ├── images/                  # Hero, portrait & mockup images
│   ├── projects/                # Project preview screenshots
│   ├── resume/                  # Resume PDF
│   └── og-image.jpg             # Social sharing preview
├── src/
│   ├── app/
│   │   ├── api/                 # contact, github & leetcode endpoints
│   │   ├── globals.css          # Theme tokens, dark mode & animations
│   │   ├── icon.svg             # Site icon
│   │   ├── layout.tsx           # Fonts, SEO metadata & JSON-LD
│   │   ├── page.tsx             # Main single-page portfolio
│   │   ├── robots.ts            # robots.txt route
│   │   └── sitemap.ts           # sitemap.xml route
│   ├── components/              # Page sections, dock & UI primitives
│   ├── hooks/                   # Active section & reduced motion hooks
│   └── lib/                     # Data, API clients, validation & helpers
├── .env.example                 # Environment variable template
├── next.config.ts               # Next.js config & security headers
├── open-next.config.ts          # OpenNext Cloudflare adapter config
├── wrangler.jsonc               # Cloudflare Workers config
└── package.json                 # Scripts & dependencies
```

---

## Design System

A warm editorial palette with full light and dark theme support.

### Light Mode

| Preview | Role | Token | Hex |
| --- | --- | --- | --- |
| ![#F8F0ED](https://img.shields.io/badge/-%23F8F0ED-F8F0ED?style=flat-square) | Background | `--background` | `#F8F0ED` |
| ![#FFF9F6](https://img.shields.io/badge/-%23FFF9F6-FFF9F6?style=flat-square) | Surface / Cards | `--surface` | `#FFF9F6` |
| ![#F1E2DE](https://img.shields.io/badge/-%23F1E2DE-F1E2DE?style=flat-square) | Secondary Surface | `--surface-secondary` | `#F1E2DE` |
| ![#302326](https://img.shields.io/badge/-%23302326-302326?style=flat-square) | Primary Ink | `--foreground` | `#302326` |
| ![#76646A](https://img.shields.io/badge/-%2376646A-76646A?style=flat-square) | Secondary Text | `--secondary` | `#76646A` |
| ![#B85C70](https://img.shields.io/badge/-%23B85C70-B85C70?style=flat-square) | Accent (Dusty Rose) | `--accent` | `#B85C70` |
| ![#E8D5D3](https://img.shields.io/badge/-%23E8D5D3-E8D5D3?style=flat-square) | Border | `--border` | `#E8D5D3` |
| ![#71836D](https://img.shields.io/badge/-%2371836D-71836D?style=flat-square) | Success | `--success` | `#71836D` |

### Dark Mode

| Preview | Role | Token | Hex |
| --- | --- | --- | --- |
| ![#171214](https://img.shields.io/badge/-%23171214-171214?style=flat-square) | Background | `--background` | `#171214` |
| ![#211A1D](https://img.shields.io/badge/-%23211A1D-211A1D?style=flat-square) | Surface / Cards | `--surface` | `#211A1D` |
| ![#2C2226](https://img.shields.io/badge/-%232C2226-2C2226?style=flat-square) | Secondary Surface | `--surface-secondary` | `#2C2226` |
| ![#F6ECEA](https://img.shields.io/badge/-%23F6ECEA-F6ECEA?style=flat-square) | Primary Ink | `--foreground` | `#F6ECEA` |
| ![#C3B0B5](https://img.shields.io/badge/-%23C3B0B5-C3B0B5?style=flat-square) | Secondary Text | `--secondary` | `#C3B0B5` |
| ![#D67589](https://img.shields.io/badge/-%23D67589-D67589?style=flat-square) | Accent | `--accent` | `#D67589` |
| ![#382B30](https://img.shields.io/badge/-%23382B30-382B30?style=flat-square) | Border | `--border` | `#382B30` |

### Typography

Loaded via `next/font/google` with `display: "swap"`:

- **Display:** `Playfair Display` (headings, quotes, project titles)
- **Body & UI:** `Manrope` (paragraphs, buttons, forms)
- **Annotations:** `Caveat` (handwritten notes & greetings)
- **Metadata:** `JetBrains Mono` (dates, tags, counters, stats)

For detailed design tokens and component notes, see [`design-system-audit/`](design-system-audit/README.md).

---

## Getting Started

### Prerequisites

- **Node.js** `20+` LTS (tested on `v24.12.0`)
- **npm** `10+` (tested on `11.19.1`)

### Installation

```bash
git clone https://github.com/neelabhshukla018/portfolio-27.git
cd portfolio-27
npm install
```

### Environment Variables

Create a `.env.local` file from `.env.example`:

```bash
cp .env.example .env.local
```

| Variable | Purpose | Required |
| --- | --- | --- |
| `RESEND_API_KEY` | Resend API key for contact form emails | For email delivery |
| `CONTACT_FROM_EMAIL` | Verified sender address in Resend | Optional |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for SEO, sitemap & Open Graph | Optional |
| `GITHUB_TOKEN` | Token for GitHub GraphQL contribution graph | Optional |
| `GITHUB_USERNAME` | Override GitHub username (default: `neelabhshukla018`) | Optional |

### Run Locally

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
npm run start
```

---

## Deployment

Hosted on **Cloudflare Workers** using **@opennextjs/cloudflare** and **Wrangler** (`wrangler.jsonc`, worker name `18`).

- **Live URL:** [https://18.neelx.workers.dev](https://18.neelx.workers.dev)
- **Static Assets:** Served from `.open-next/assets` with 1-year immutable caching on `/_next/static/*` via `public/_headers`

```bash
# Preview locally in Cloudflare Workers runtime
npm run preview

# Build and deploy to Cloudflare Workers
npm run deploy
```

Set secrets like `RESEND_API_KEY` and `GITHUB_TOKEN` in Cloudflare Workers Secrets rather than committing them to the repo.

---

## SEO & Performance

- Open Graph and Twitter Card previews (`/og-image.jpg`, `1200×630`)
- JSON-LD `Person` structured data in `layout.tsx`
- Dynamic `robots.txt` and `sitemap.xml`
- Self-hosted Google Fonts with `display: "swap"`
- Security headers (`nosniff`, `DENY`, `strict-origin-when-cross-origin`)
- Immutable caching for static bundles (`public/_headers`)
- Skip-to-content link, ARIA labels, and `prefers-reduced-motion` support

---

## Developer

**Neelabh Shukla**  
B.Tech Computer Science & Engineering — Shri Ramswaroop Memorial University (2024–2028)

Interested in full-stack development, AI engineering, building useful products, and open source.

- [Portfolio](https://18.neelx.workers.dev)
- [GitHub](https://github.com/neelabhshukla018)
- [LinkedIn](https://www.linkedin.com/in/neelabhshukla018/)
- [LeetCode](https://leetcode.com/u/neelabhshukla018/)

---

## Future Improvements

- Add the **LeetCode stats UI** connected to the existing `/api/leetcode` and `/api/stats/leetcode` routes.
- Add dedicated **mobile screenshots** to the Preview section.
- Remove unused packages (`gsap`, `@gsap/react`) and empty component stubs.
- Enable **R2 incremental caching** in `open-next.config.ts`.

---

## License

No `LICENSE` file is currently present in this repository. All rights are reserved by the author unless a license is added.
