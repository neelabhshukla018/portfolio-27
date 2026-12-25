# Google Stitch Visual Recreation Brief

> **Purpose:** Give this entire document directly to **Google Stitch** to recreate Neelabh Shukla's portfolio website with maximum visual accuracy.
> **Strict Rules:**
> - **Do NOT** introduce a new color palette.
> - **Do NOT** change the 4 font families.
> - **Do NOT** invent new sections or remove existing ones.
> - **Do NOT** change the overall composition or replace signature craft elements (fountain pen calligraphy, hanging lanyard, museum frames, sticky stacked project cards, dark GitHub heatmap well) with generic UI.
> - **Preserve** the exact alternating blush-cream / warm-ivory editorial rhythm, visual hierarchy, and spacing.

---

## 1. Overall Design Direction

A **warm, tactile editorial developer portfolio** that blends high-contrast serif magazine typography with stationery craft details: handwritten rose margin notes, a fountain pen writing the owner's signature, a drafting-grid hero with subtle paper grain, a physical hanging nylon ID lanyard, museum-framed certificates with brass pins and plaques, a sticky stacked project deck, and a live dark contribution heatmap well. Calm, refined, human, and intentionally minimal — zero neon gradients, zero generic SaaS dark-mode clutter.

---

## 2. Exact Color Palette (Light Mode Default + Dark Mode)

Use these exact hex codes:

**Light Mode (Default):**
- Primary background (canvas): `#F8F0ED` (warm blush-cream)
- Surface / elevated cards / alternating bands: `#FFF9F6` (warm ivory)
- Secondary surface / subtle hover tint: `#F1E2DE`
- Primary ink / headings / dark contrast: `#302326` (deep espresso-burgundy)
- Secondary body text: `#76646A` (mauve-brown)
- Muted metadata / labels / counters: `#A18E93` (dusty taupe)
- Primary accent (CTAs, active dock, handwritten notes, timeline, dots): `#B85C70` (dusty rose)
- Accent hover: `#963F55` (deepened rose)
- Soft accent wash / gradient highlights: `#E9C6CC`
- Hairline borders / dividers / drafting grid: `#E8D5D3`
- Success green: `#71836D`
- Error text: `#A93F2B`
- Stacked project card subtle alternating tones: `#FFF9F6`, `#FDF3F0` (border `#E4C9C5`), `#FAF0EC` (border `#DEC1BD`), `#FFF9F6`
- GitHub heatmap dark well: gradient `#24191C` → `#1A1214`, border `#3B2A2E`; 5 cell levels: `rgba(255,255,255,0.07)`, `#5E313D`, `#8F4557`, `#C46177`, `#EE93A7`
- Museum certificate frames: wood gradient `#523C40` → `#342428` → `#23181B`, inner rose-brass fillet `#CFAF9F`, mat board `#FCF6F2`, plaque `#FFF9F6` → `#F5EAE5` with border `#D9C4BC`

**Dark Mode (`html.dark` toggle):**
- Background `#171214`, Surface `#211A1D`, Secondary `#2C2226`, Foreground `#F6ECEA`, Text secondary `#C3B0B5`, Text muted `#937E84`, Accent `#D67589`, Accent hover `#E28B9D`, Accent soft `#4B2C34`, Border `#382B30`, Dark section `#120E10`, Success `#86A381`.

---

## 3. Exact Typography

Load these 4 Google Fonts:
1. **Playfair Display** (weights 400, 500, 600, 700, normal & italic) — Headings, section titles, project titles, top quote, editorial lead, academic scores.
2. **Manrope** (weights 400, 500, 600, 700) — Body text, buttons, form inputs, tech chip labels, live clock.
3. **Caveat** (weights 500, 600, 700) — Handwritten rose greetings, section side notes (tilted `-2°`), `"Full-Stack Developer"` highlight in About, lanyard vertical name, contact CTA headline.
4. **JetBrains Mono** (weights 400, 500, 600) — Uppercase tracked labels, dates, tags, counters, tooltips, GitHub stat values & heatmap legend.

---

## 4. Layout Grid & Navigation

- **Container:** Centered `max-width: 1440px`. Desktop (`≥ 1024px`) has extra left padding (`clamp(6rem, 8.5vw, 7.75rem)`) and right padding (`clamp(2.5rem, 5vw, 4.75rem)`). Mobile/tablet uses `clamp(1.125rem, 4vw, 3.5rem)`.
- **Section rhythm:** Strict vertical alternation between `#F8F0ED` (`bg`) and `#FFF9F6` (`surface`), separated by `1px solid #E8D5D3`, with `80px` mobile / `112px` desktop vertical padding.
- **Floating Navigation Dock:**
  - **Desktop:** Fixed vertical capsule on the left edge (`left: 20px`, vertically centered), `rounded-2xl`, frosted `#FFF9F6` at 92% opacity with `backdrop-blur-md`, `1px solid #E8D5D3`, soft shadow. Contains 6 line icons (`Home`, `About`, `Academics`, `Skills`, `Projects`, `Contact`), a thin horizontal divider, and a Moon/Sun dark mode toggle. Active icon has solid `#B85C70` rounded-xl background, white icon, and a tiny vertical `#B85C70` indicator bar on the left edge. Icons magnify slightly on hover with dark `#302326` tooltips to the right.
  - **Mobile/Tablet:** Fixed bottom-center pill dock (`rounded-full`, `height: 60–64px`), 5 items (omit `Academics`), divider, and theme toggle.

---

## 5. Exact Page Section Hierarchy (Top to Bottom)

1. **Hero (`#home`, `#F8F0ED` + `72px` masked drafting grid + dot paper grain):**
   - **Top Studio Bar** (`border-b` with rose gradient hairline): Italic serif quote *"If there is **1%** Chance Sometimes that chance is good enough to achieve"* (`1%` bold `#B85C70`), live clock `HH:MM:SS / DD mon-YYYY`, and small rose pill **"Resume ↗"** button.
   - **12-Column Split (7 left / 5 right):**
     - Left: Handwritten `Caveat` *"Hello, I'm"* (`#B85C70`) → SVG calligraphic signature *"Neelabh Shukla."* with a miniature 3D espresso/rose fountain pen resting at the right end, rose period and flourish underline → short dark bar + *"Full-Stack Developer"* (bold italic serif) `/ GSSoC '26 · Rank 31` (mono) → italic quote *"Turn Ideas into Designable Real-world Products"* → brief description → 2 pill CTAs (**"Explore Projects ↘"** solid `#B85C70` white text + **"Let's Connect"** outlined `#FFF9F6` with Gmail icon) → top-bordered social row (**GitHub ↗**, **LinkedIn ↗**, **LeetCode ↗**).
     - Right: Two staggered side-by-side iPhone app mockup screenshots (right phone shifted down `32–40px`).

2. **About (`#about`, `#FFF9F6`):**
   - Section header: *"Crafting with intention"* (`Playfair Display`) + tilted rose *"behind the code"* (`Caveat`) + hand-drawn rose flourish wave underline.
   - **12-Column Split (7 / 5):**
     - Left: Large serif statement *"I am a **Full-Stack Developer** who loves turning random ideas into designable, working products."* (with *"Full-Stack Developer"* set in rose `Caveat`). Below: rose left-bordered block (`2px solid #B85C70/65`) with GSSoC '26 rank 31 paragraph and *"Currently learning"* (rose `Caveat`) + *"DevOps Engineering"* (italic serif, rose underline).
     - Right: Pulled up slightly beside header, a realistic hanging ID badge suspended from the top by a woven black nylon strap (`30px` wide) with white orbital mark, gunmetal clamp, and silver split ring. Dark glossy `248×358px` `rounded-[22px]` portrait card showing Neelabh's photo with large white handwritten vertical *"Neelabh"* along the left edge.

3. **Academics (`#education`, `#F8F0ED`):**
   - Section header: *"Academics"* + *"drawn step by step"*.
   - **Desktop:** Horizontal 2-column left-to-right timeline. Above the track: handwritten rose labels (*"current chapter"*, *"foundations"*) opposite period pills (`2024 – 2028`, `2021 – 2023`). Center: `2px` `#B85C70` horizontal line with 2 ringed circular nodes. Below: 2 equal-height `#FFF9F6` `rounded-2xl` cards with top rose hairline gradient, rose-tinted graduation cap icon box, right-aligned large serif score (`8.31 /10 CGPA`, `82% Aggregate`), degree title, institution name, and footer bar with location (left) and period (right).
   - **Mobile:** Vertical left-rail timeline with stacked cards.

4. **Experience (`#experience`, `#FFF9F6`):**
   - Section header: *"Shipping real-world work"* + *"hands-on impact"*.
   - Editorial `divide-y` ledger with 3 entries (`Sira Fabrics Pvt. Limited`, `IITianCraft`, `GirlScript Summer of Code (GSSoC '26)`). Each row: 4-col left (serif company title with optional `↗`, mono date, location) + 8-col right (semibold role, bullet points with rose dots, GSSoC verification link, wrapped mono skill tags `rounded-md border bg-[#F8F0ED]`).

5. **Skills (`#skills`, `#F8F0ED`):**
   - Section header: *"Tools & craft"* + *"stack & systems"* + subtitle.
   - 7 horizontal infinite marquee rows separated by faint borders: **Languages**, **Frontend**, **Backend & APIs**, **Database & ORM**, **AI & Agentic AI**, **Deployment & Cloud**, **Developer Tools**. Each row shows serif label + rule + mono count, followed by edge-faded scrolling `rounded-xl` `#FFF9F6` pills with official full-color tech logos and labels.

6. **Projects (`#projects`, `#F8F0ED`):**
   - Section header: *"Selected work"* + *"stacked one by one"* + subtitle.
   - 4 large **sticky stacked cards** (`rounded-3xl`, layered with increasing `top` offsets so each card stacks over the previous with slight scale-down depth): **SocialInt**, **DeSpire**, **ProjX**, **SS Technology**.
   - Card layout: Italic serif project name + tilted rose handwritten tagline (`— sentiment intelligence`) → 3-column numbered key highlights (`01`, `02`, `03` with rose left bars) → 12-col split: clean `16:9` rounded screenshot on left (no browser frame!) and right column with `TECH STACK` mono divider, wrapped full-color logo chips (`rounded-full`), and action row (**GitHub ↗** outlined pill + **Live Preview ↗** solid `#B85C70` pill).

7. **Certificates & Achievements (`#achievements`, `#F8F0ED` with top ivory wash):**
   - Section header: *"Certificates & Achievements"* + *"framed milestones"* + subtitle.
   - Asymmetric museum gallery wall triptych: 2 slightly tilted landscape certificates stacked on the left (`GSSoC 2026`, `GSSoC '26 AI Track — Top 50`) and 1 tall portrait certificate on the right (`Letter of Recognition`). Each frame has a brass wall pin + wire, dark espresso wood moulding, rose-brass inner fillet, warm cream mat board, subtle glass diagonal sheen, and a riveted cream museum plaque beneath with serif title and uppercase date.

8. **Contribution Pulse (`#stats`, `#F8F0ED`):**
   - Section header: *"Contribution pulse"* + *"live from GitHub"* + subtitle.
   - Full-width `#FFF9F6` `rounded-3xl` card containing: GitHub icon + italic serif `@neelabhshukla018` + **"Open GitHub ↗"** outlined pill → 4 metric cards (`grid-cols-2 lg:grid-cols-4`: **Total Contributions** [rose-tinted], **Current Streak** [rose-tinted], **Longest Streak**, **Active Days**) → deep espresso **dark heatmap well** (`#24191C` → `#1A1214`, `rounded-2xl`) displaying a 52×7 rose-toned GitHub contribution grid with month/day labels, best day callout, and `Less → More` swatch legend.

9. **Contact (`#contact`, `#FFF9F6`):**
   - Section header: *"Start a conversation"* + *"say hello"*.
   - **12-Column Split (5 / 7):**
     - Left: Large rose `Caveat` headline *"Let's build something meaningful together."*, short paragraph, clickable email card (`neelabhshukla79@gmail.com` + Gmail mark + `↗`), divider + pill social buttons (**GitHub**, **LinkedIn**, **LeetCode**, **Instagram**, **X**).
     - Right: `#F8F0ED` `rounded-2xl` form card with 2-col Full Name & Email inputs, Subject input, 5-row Message textarea, and centered solid `#B85C70` **"Send Message"** pill button with send icon.
   - **Closing Banner** (full-width `#F8F0ED` strip, `border-t`): Centered rose `Caveat` *"Thanks for stopping by!"*, one-line closing message, and *"— Warm regards, Neelabh"*.

---

## 6. Key Component Details

- **Buttons:** Always pill-shaped (`rounded-full`). Primary: solid `#B85C70`, white semibold `Manrope`, soft rose drop shadow, lifts `-2px` and darkens to `#963F55` on hover. Secondary: `#FFF9F6` or `#F8F0ED` fill with `1px solid rgba(48,35,38,0.2)`.
- **Cards:** Warm ivory `#FFF9F6` on blush `#F8F0ED` (or vice versa), `1px solid #E8D5D3`, generous rounded corners (`16px`–`24px`), whisper-soft warm shadows.
- **Icons:** Thin `lucide-react` stroke icons (`1.75px`) for UI chrome; full-color official SVGs for social brands and tech stack pills.
- **Background effects:** Drafting grid + subtle dot grain on Hero only; flat alternating cream/ivory bands elsewhere.
- **Animations:** Crisp editorial easing `cubic-bezier(0.22, 1, 0.36, 1)`; calm scroll reveals alternating left/right; fountain pen handwriting in Hero; infinite horizontal skills marquees; sticky card scaling in Projects; ink-blot circular reveal on dark mode toggle.
