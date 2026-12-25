# Responsive Design Audit

> **Framework:** Tailwind CSS v4 breakpoints (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`) plus one custom bracket query `min-[380px]:` in `src/components/Hero.tsx`.
> **Legend:** Explicit rules are directly verified from class names and CSS media queries; inferred behaviors follow naturally from CSS layout geometry.

## 1. Breakpoint Summary Table

| Viewport | Active Breakpoint(s) | Dock Layout | Hero Layout | Container Horizontal Padding |
|---|---|---|---|---|
| **360px** (Small Mobile) | Base (`< 380px`) | Bottom pill dock (5 items + theme), `h-[60px]` | Stacked centered; compact CTAs (`text-[11.5px] px-3.5`) & social row (`justify-between`) | `clamp(1.125rem, 4vw, 3.5rem)` → `18px` |
| **390px** (Mobile) | `min-[380px]:` | Bottom pill dock (5 items + theme), `h-[60px]` | Stacked centered; CTAs step up to `px-5 text-[13px]` | `18px` |
| **768px** (Tablet) | `sm:` + `md:` | Bottom pill dock, `h-[64px]` | Stacked centered; larger quote (`text-lg`), phone showcase offset `mt-10` | `~31px` (`4vw`) |
| **1024px** (Laptop) | `lg:` | **Left vertical dock** (`left-5`, 6 items incl. Academics + theme) | 12-col split (`7/5`), left-aligned identity, right-aligned phones | Left: `~87px` (`8.5vw` clamped `96px–124px`), Right: `~51px` |
| **1280px** (Desktop) | `xl:` | Left vertical dock | 12-col split, `xl:` project card padding (`px-12 py-10`) & title `3.35rem` | Left: `~109px`, Right: `~64px` |
| **1440px** (Desktop) | `max-w-[1440px]` | Left vertical dock | Centered at `1440px` max width | Left: `122px`, Right: `72px` |
| **1920px** (Ultrawide) | Centered container | Left vertical dock (fixed to viewport edge) | Content constrained to `1440px`, drafting grid & section bands span 100% | `124px` left / `76px` right inside `1440px` |

---

## 2. Section-by-Section Responsive Transformations

| Section | Mobile (`< 640px` / `< 768px`) | Tablet (`768px – 1023px`) | Desktop (`≥ 1024px`) |
|---|---|---|---|
| **Navigation (`Dock`)** | Fixed bottom pill, 5 items (**Academics omitted**), horizontal touch magnification (`40→62px`) | Same bottom pill (`h-[64px] px-4`) | Fixed left vertical dock (`rounded-2xl`), 6 items (includes **Academics**), vertical mouse magnification (`42→54px`) |
| **Hero (`#home`)** | Centered quote, clock left / Resume pill right, centered calligraphy (`pr-5` room for pen), 1-row nowrap CTAs, stacked phones below | Same vertical flow with larger spacing (`sm:pt-16 sm:pb-20`) | 2-column horizontal bar (quote left, clock + Resume right); 12-col split (`7` identity / `5` phones) |
| **About (`#about`)** | Centered `SectionHeader`, editorial lead full width, lanyard card stacked below (`h-[475px]`) | Lanyard card `sm:h-[505px]` | 12-col split (`7/5`), lanyard pulled upward (`lg:-mt-16`) beside lead copy |
| **Academics (`#education`)** | **Vertical left-rail timeline** (`md:hidden`, `pl-8`) with stacked cards | **Horizontal 2-column timeline** (`hidden md:block`) with animated horizontal accent bar | Horizontal 2-column timeline with increased `lg:gap-12` and `lg:p-8` card padding |
| **Experience (`#experience`)** | Stacked metadata + bullets; duration & location side-by-side (`grid-cols-[minmax(0,1fr)_auto]`) except GSSoC (vertical) | 12-col ledger (`4/8`) | 12-col ledger (`4/8`), metadata stacked vertically (`lg:flex-col`) |
| **Skills (`#skills`)** | Single-row marquees, smaller pills (`px-4 py-2.5`, `28px` icons), divider line hidden | Larger pills (`px-5 py-3`, `32px` icons), horizontal divider line visible | Same infinite marquee with full edge mask |
| **Projects (`#projects`)** | Sticky deck with compact padding (`p-4`), inline numbered key points (`flex-row`), 1-col stack (image above tech), full-width split buttons (`flex-1`) | Sticky deck (`sm:p-7`), 3-col key points (`md:grid-cols-3`), stacked image + tech | 12-col split inside card (`7` image / `5` tech + buttons), generous `lg:px-11 lg:py-9` |
| **Certificates (`#achievements`)** | 1-col vertical stack of 3 framed certs (`gap-10`) | 1-col stack (`lg:` triggers triptych) | Asymmetric 2-col triptych (`0.89fr / 1.11fr`): 2 landscape left, 1 tall portrait right |
| **Stats (`#stats`)** | Centered "Open GitHub" button above card; 2×2 metric grid (`gap-2.5`); horizontally scrollable heatmap (`min-w-[720px]`) | 2×2 metric grid (`sm:gap-4`); scrollable heatmap | Button moves inside card header; 4-col metric grid (`lg:grid-cols-4`); full-width heatmap (`lg:min-w-0`) |
| **Contact (`#contact`)** | Centered CTA & social pills; stacked form card; 1-col name/email inputs | 2-col name/email (`sm:grid-cols-2`) | 12-col split (`5` left info / `7` right form card), left-aligned CTA & social pills |

---

## 3. Overflow & Safe-Area Handling

- **Horizontal Overflow:** `html` and `body` both set `overflow-x: clip` (rather than `hidden`, preserving `position: sticky` in `Projects.tsx`). `AlternatingSlideReveal` also sets `overflow-x-clip` so off-screen slide-in sections (`±12%`) never trigger horizontal scrollbars.
- **Mobile Safe Areas:** `viewportFit: "cover"` in `src/app/layout.tsx`; `.pb-dock-safe` and the mobile dock container both incorporate `env(safe-area-inset-bottom, 0px)`.
- **Heatmap Scrolling:** `.heatmap-scroll` uses `overflow-x: auto` with thin themed scrollbar (`var(--border)`) and auto-scrolls to the rightmost (latest) week on mount when overflowing.
- **Typography Scaling:** Uses CSS `clamp()` for `.text-hero-name`, `.text-section-title`, About lead, Contact CTA, Closing Banner title, and `.studio-container` padding.
- **Pen Positioning on Mobile:** `FountainPenSvg` wrapper scales smoothly via `w-[clamp(2.45rem,10.5vw,4rem)] sm:w-[clamp(4.25rem,8vw,6.25rem)]`, while `PenAnimator` adds `pr-5 sm:pr-0` on Hero so the pen tip never clips at the right edge on 360px screens.
