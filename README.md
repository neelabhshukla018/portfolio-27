# Neelabh Shukla — Personal Developer Portfolio

A production-ready personal portfolio website crafted with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **GSAP + ScrollTrigger**, **Anime.js v4**, **React Hook Form + Zod**, and **Resend**.

Designed around a **Premium Editorial Minimalism × Creative Developer Studio** aesthetic — warm ivory (`#F5F3EE`), charcoal (`#252525` / `#20211F`), crisp white surfaces, fine beige borders (`#DEDAD1`), and restrained burnt-orange highlights (`#D97745`), paired with `Playfair Display`, `Manrope`, `Caveat`, and `JetBrains Mono`.

---

## Features

- **Signature Fountain Pen Live-Writing Canvas**: Tilted 3D-styled vector fountain pen tracing `"Portfolio."` stroke by stroke with exact nib-to-path tracking, gentle resting settle, Replay control, and reduced-motion static fallback.
- **macOS-Inspired Floating Dock**: Vertical magnifying dock on desktop (left edge) with tooltips and active section indicator, transforming into a compact bottom navigation bar on mobile with safe-area padding.
- **Editorial Portfolio Sections**: Hero, About, Scroll-linked Education Timeline (horizontal desktop / vertical mobile), Experience ledger, Skills & AI workflow strip, asymmetric featured Projects (`SocialInt`, `DeSpire`, `Editra`, `Genviq`), dark editorial Open Source & Achievements band (`GSSoC '26` Rank 31 / 48K+, `browser-use`).
- **Live Coding Activity**: Real server-side cached API endpoints for GitHub (`neelabhshukla018` contribution heatmap & repo stats) and LeetCode (`neelabhshukla018` solved counts & Easy/Medium/Hard breakdown) with honest fallback states (no fabricated stats).
- **Functional Resend Contact Form**: Client + server Zod validation, honeypot spam protection, lightweight IP rate limiting, accessible status alerts, and branded HTML emails delivered to `neelabhshukla79@gmail.com`.
- **SEO & Accessibility**: Metadata, dynamic Open Graph image, `icon.svg` favicon, `sitemap.xml`, `robots.txt`, `Person` JSON-LD structured data, skip link, semantic landmarks, and full keyboard/reduced-motion support.

---

## Prerequisites

- **Node.js** `20.9+` (tested on `v24.12.0`)
- **npm** `10+`
- A **Resend** account & API key for sending real contact form emails (optional for local visual preview)

---

## Installation & Development

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template
cp .env.example .env.local

# 3. Start local dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

Configure these in `.env.local` (or your hosting provider's dashboard). Never commit secrets.

| Variable | Required | Description |
| --- | --- | --- |
| `RESEND_API_KEY` | For contact form | API key from [resend.com/api-keys](https://resend.com/api-keys). |
| `CONTACT_FROM_EMAIL` | Production email | Verified sender email in Resend (e.g., `portfolio@yourdomain.com`). Defaults to `onboarding@resend.dev` in development. |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical production URL used for Open Graph, `sitemap.xml`, and `robots.txt`. |
| `GITHUB_TOKEN` | Optional | GitHub token to raise public API rate limits for live repository/contribution stats. |

---

## Production Build

```bash
npm run build
npm run start
```

> **Windows / OneDrive note:** If Turbopack fails to create junction points inside a OneDrive-synced folder, run `npx next build --webpack` instead.

Type-check only:

```bash
npx tsc --noEmit
```

---

## Testing the Contact Form

1. Set `RESEND_API_KEY` in `.env.local`.
2. Note: when using Resend's default onboarding sender (`onboarding@resend.dev`), Resend only allows sending to the verified email associated with your Resend account. For unrestricted delivery, verify your custom domain and set `CONTACT_FROM_EMAIL`.
3. Submit a test message through the **Contact** section on the page or send a POST request to `/api/contact`:

```bash
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","message":"Hello from local testing!","website":""}'
```

---

## Deployment

### Render (Node.js)
1. Push this repository to GitHub.
2. Create a new **Web Service** on Render pointing to the repo.
3. Build command: `npm install && npm run build`
4. Start command: `npm run start`
5. Add environment variables (`RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `NEXT_PUBLIC_SITE_URL`, optional `GITHUB_TOKEN`).

### Vercel
1. Import the GitHub repository in Vercel.
2. Framework preset is auto-detected as **Next.js**.
3. Configure the environment variables above and deploy.

### Cloudflare Pages / Workers
- Use the official `@opennextjs/cloudflare` adapter so Next.js App Router API routes (`/api/contact`, `/api/stats/*`) execute properly in a compatible runtime, and set secrets via `wrangler secret put`.

---

## Project Structure

```text
src/
├── app/
│   ├── api/
│   │   ├── contact/route.ts
│   │   └── stats/
│   │       ├── github/route.ts
│   │       └── leetcode/route.ts
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx
│   ├── opengraph-image.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── About.tsx
│   ├── Achievements.tsx
│   ├── ContactForm.tsx
│   ├── Dock.tsx
│   ├── EducationTimeline.tsx
│   ├── Experience.tsx
│   ├── Footer.tsx
│   ├── FountainPenSvg.tsx
│   ├── Hero.tsx
│   ├── PenAnimator.tsx
│   ├── Projects.tsx
│   ├── SectionHeader.tsx
│   ├── Skills.tsx
│   ├── SocialIcons.tsx
│   └── StatsSection.tsx
├── hooks/
│   ├── useActiveSection.ts
│   └── useReducedMotion.ts
└── lib/
    ├── animations.ts
    ├── data.ts
    ├── github.ts
    ├── leetcode.ts
    ├── resend.ts
    ├── utils.ts
    └── validation.ts
```
