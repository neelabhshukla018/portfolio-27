# Visual Asset & Icon Inventory

> **Source of Truth:** Direct filesystem scan of `public/` (pixel dimensions read via `System.Drawing.Image`), `src/app/icon.svg`, and external SVG icon registries in `src/lib/techStack.ts`, `src/components/SocialIcons.tsx`, and `src/components/TechIcons.tsx`.

---

## 1. Local Image, PDF & Brand Assets (`public/` + `src/app/`)

| Filename | Path | Format | Dimensions | Size | Status | Where Used / Purpose |
|---|---|---|---|---|---|---|
| `icon.svg` | `src/app/icon.svg` | SVG | `64×64` viewBox | 460 B | Active | Browser favicon — `"N"` serif monogram + `#B85C70` dot on `#302326` rounded square |
| `phone-left.png` | `public/images/phone-left.png` | PNG | `310×665` | 224,650 B | Active | `HeroImageShowcase` — left phone mockup (car rental app home screen) |
| `phone-right.png` | `public/images/phone-right.png` | PNG | `310×666` | 222,341 B | Active | `HeroImageShowcase` — right staggered phone mockup (BMW M550i details screen) |
| `neelabh-lanyard.jpg` | `public/images/neelabh-lanyard.jpg` | JPG | `1143×1440` | 268,456 B | Active | `LanyardCard` — full-bleed portrait photo inside interactive hanging ID card |
| `hero-showcase.jpg` | `public/images/hero-showcase.jpg` | JPG | `736×920` | 82,329 B | Unused in `src/` | Not currently referenced in any component |
| `socialint.png` | `public/projects/socialint.png` | PNG | `2614×1478` | 487,272 B | Active | `Projects` card #01 (SocialInt) — 16:9 app screenshot |
| `despire.png` | `public/projects/despire.png` | PNG | `2642×1468` | 1,044,585 B | Active | `Projects` card #02 (DeSpire) — 16:9 app screenshot |
| `projx.png` | `public/projects/projx.png` | PNG | `2644×1488` | 482,446 B | Active | `Projects` card #03 (ProjX) — 16:9 app screenshot |
| `sstechnology.png` | `public/projects/sstechnology.png` | PNG | `2666×1478` | 1,244,270 B | Active | `Projects` card #04 (SS Technology) — 16:9 app screenshot |
| `Gssoc_26.jpg` | `public/certificates/Gssoc_26.jpg` | JPG | `1755×1241` | 419,170 B | Active | `CertificatesGallery` — left-top landscape framed certificate |
| `smartly.jpg` | `public/certificates/smartly.jpg` | JPG | `1755×1241` | 474,431 B | Active | `CertificatesGallery` — left-bottom landscape framed certificate |
| `LOr.jpg` | `public/certificates/LOr.jpg` | JPG | `1241×1755` | 472,816 B | Active | `CertificatesGallery` — right tall portrait framed Letter of Recognition |
| `og-image.jpg` | `public/og-image.jpg` | JPG | `1200×630` | 180,496 B | Active | `src/app/layout.tsx` OpenGraph / Twitter Card share preview (`?v=2`) |
| `og-image.png` | `public/og-image.png` | PNG | `1200×630` | 639,030 B | Unused | Legacy/alternate OG image not referenced in metadata |
| `Neelabh's_Resume.pdf` | `public/resume/Neelabh's_Resume.pdf` | PDF | N/A | 322,000 B | Active | Linked by Hero top-bar **"Resume"** CTA button |
| `GSSoC-2026-Top-50-...pdf` | `public/images/GSSoC-2026-Top-50-AI-Track-Contributor-Letter-of-Recognition.pdf` | PDF | N/A | 663,218 B | Unused in `src/` | High-res PDF copy of Letter of Recognition |

---

## 2. Custom Inline SVG Assets

| Component | Purpose |
|---|---|
| `src/components/FountainPenSvg.tsx` | 3D-shaded vector fountain pen (`viewBox="0 0 144 144"`, nib tip anchored at `(12, 132)`) |
| `src/components/PenAnimator.tsx` + `src/lib/animations.ts` | 17-path calligraphic SVG signature for `"Neelabh Shukla."` (`viewBox="0 0 750 128"`) |
| `src/components/SectionHeader.tsx` | Hand-drawn flourish underline path (`M 2 9 C 42 3, 98 11, 152 6`) |
| `src/components/LanyardCard.tsx` | Dynamic woven nylon strap pattern, white orbital mark, brushed-silver split O-ring |
| `src/components/SocialIcons.tsx` | Full-color official inline SVG marks: `GmailMark`, `GitHubMark`, `LinkedInMark`, `LeetCodeMark`, `InstagramMark`, `XMark` |
| `src/components/TechIcons.tsx` | Custom inline SVG marks: `antigravity`, `rest-api`, `generative-ai`, `agentic-ai`, `aws`, `groq` |
| `src/components/DockIcons.tsx` | Unused alternate dock icons (`DockBrandMark`, `HomeDockMark`, `AboutDockMark`, `AcademicsDockMark`, `SkillsDockMark`, `ProjectsDockMark`, `MoonDockMark`, `SunDockMark`) |

---

## 3. UI & External Technology Icons

- **UI Icons (`lucide-react` v0.511.0):** `Home`, `User`, `GraduationCap`, `Layers`, `FolderKanban`, `Mail`, `Moon`, `Sun`, `ArrowUpRight`, `ArrowDownRight`, `ArrowUp`, `ArrowDown`, `Calendar`, `MapPin`, `Code2`, `Globe`, `GitCommitHorizontal`, `Flame`, `Trophy`, `CalendarCheck2`, `Send`, `Loader2`, `CheckCircle2`, `AlertCircle` (plus `ArrowLeftRight`, `Sparkles`, `Terminal`, `Zap`, `ChevronLeft`, `ChevronRight`, `X` in unused components).
- **External Tech Icon CDNs (`src/lib/techStack.ts`):**
  - **Devicon:** `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/...` (Java, JS, TS, Python, C, HTML5, CSS3, React, Next.js, Tailwind, Bootstrap, Node.js, Express, FastAPI, Socket.IO, MongoDB, PostgreSQL, Redis, MySQL, Prisma, Vercel, Netlify, Cloudflare, GitHub Actions, Git, GitHub, VS Code, Figma, Canva, Postman, Vite, npm, Supabase).
  - **Simple Icons:** `https://cdn.simpleicons.org/...` (Shopify, Cloudinary, Neon, Claude, Render, Clerk, Google Gemini, Apify, Razorpay, PWA, JWT).
  - Icons marked `invertOnDark: true`: Next.js, Express.js, Socket.IO, Prisma, Vercel, GitHub.

---

## 4. Essential Assets to Reuse for Exact Visual Recreation

To reproduce this website faithfully in Google Stitch or another tool, reuse:
1. `/images/phone-left.png` and `/images/phone-right.png` (Hero showcase)
2. `/images/neelabh-lanyard.jpg` (About interactive ID badge)
3. `/projects/socialint.png`, `/projects/despire.png`, `/projects/projx.png`, `/projects/sstechnology.png` (Projects deck)
4. `/certificates/Gssoc_26.jpg`, `/certificates/smartly.jpg`, `/certificates/LOr.jpg` (Certificates museum triptych)
5. Fonts: **Playfair Display**, **Manrope**, **Caveat**, **JetBrains Mono**
6. No 3D objects (`.glb`/`.obj`) or video assets (`.mp4`/`.webm`) exist in this project.
