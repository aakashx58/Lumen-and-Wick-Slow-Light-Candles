# Lumen & Wick — Slow Light Candles

A single-page interactive editorial storefront for **Lumen & Wick**, built around a fixed full-screen stage with a timed opening sequence, scroll-linked choreography, interactive brand chapters (**Our Story**, **Products**, **Sustainability**), and a slide-over **Ritual Bag**.

<img width="1897" height="889" alt="image" src="https://github.com/user-attachments/assets/37219241-cfee-4598-b2a0-e2067023aa57" />

---

## Experience & Interactive States

1. **Opening Sequence (`0s – 1.65s`)**
   - Starts on a cream canvas (`#f3e7d5`) with an amber-lit portrait video tile, centred `LUMEN` headline, and caption.
   - Smoothly expands the `clip-path` video tile on a custom `cubic-bezier(0.88, 0.08, 0.48, 0.84)` curve into a full-bleed dark hero while the candle forms from glowing wax particles and ignites.
   - Glides the shared `LUMEN` title block to its hero slot, transitions typography from ink (`#1a140c`) to white, slides in the heritage award card (`EST 1872`) and 3-shot photo montage card, and reveals the primary `DISCOVER` trigger.

2. **First Scroll — Peek Panel (`0.375 × viewportHeight`)**
   - Raises the rounded cream `OUR RITUAL` panel over the bottom `37.5%` of the hero stage while hero foreground elements translate upward, fade, and blur cleanly as they approach the top bar.
   - Two tilted photo tiles flank the centred `OUR RITUAL` header.

3. **Second Scroll — Editorial Grid (`0.91 × viewportHeight`)**
   - Expands the cream panel up to just beneath the fixed navigation bar.
   - Morphs and straightens the two photo tiles with trailing frame-rate-independent damping, scales `OUR RITUAL` to the top-left, cross-fades the copy to the top-right, and slides in the dark editorial card (`Fraunces 300`).
   - All scroll animations are driven by a single `requestAnimationFrame` loop with **Lenis** (`lerp: 0.06`) and reverse seamlessly when scrolling back up.

4. **Interactive Brand Chapters & Ritual Bag**
   - **Our Story**: Interactive heritage timeline (`1872`, `1924`, `2026`) and archive quote.
   - **Products**: Filterable candle editions (`All Editions`, `Signature Jars`, `Ritual Sets`) with inline bag quantity controls.
   - **Sustainability**: Interactive 4-pillar material charter (`Botanical Wax`, `Refillable Glass`, `Cotton Wicks`, `Pure Botanicals`) and an annual jar-refill impact calculator.
   - **Ritual Bag**: Slide-over cart drawer accessible from the top navigation bar, menu drawer, and product cards—featuring quantity steppers, item removal, a `$100` complimentary carbon-neutral shipping tracker, and a 1-step order confirmation receipt.

---

## Tech Stack

- **Framework**: Next.js 15 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 + responsive unit system (`--u`) for landscape (`1440×900` baseline) and portrait (`max-aspect-ratio: 1/1`, `390×844` baseline)
- **Smooth Scrolling**: Lenis (`1.1.13`) synced inside the single `requestAnimationFrame` loop
- **Icons**: `lucide-react`
- **Self-Hosted Typography** (`public/fonts/` with `font-display: block`):
  - `Inter` (100–700 variable)
  - `Libre Caslon Text` (400)
  - `Fraunces` (300)

---

## Project Structure

```text
├── app/
│   ├── globals.css          # Design tokens, @font-face, cell-crop rules, stage & drawer styles
│   ├── layout.tsx           # Root metadata, photo-sheet preload, and Lenis script
│   └── page.tsx             # Home page rendering LumenStage
├── components/
│   ├── BagDrawer.tsx        # Slide-over Ritual Bag, shipping bar, and order confirmation
│   ├── LumenStage.tsx       # Fixed stage, rAF intro/scroll engine, video & Lenis controller
│   └── SectionSheet.tsx     # Interactive Our Story, Products, and Sustainability views
├── hooks/
│   └── use-mobile.ts        # Viewport breakpoint hook
├── lib/
│   ├── products.ts          # Shared candle catalog & pricing data
│   └── utils.ts             # Class name helpers
├── public/
│   └── fonts/               # Self-hosted woff2 font files (Inter, Libre Caslon Text, Fraunces)
├── .vscode/
│   └── launch.json          # VS Code server, client, and full-stack debug configurations
├── .env.example             # Environment variable template
├── next.config.ts           # Next.js configuration
└── package.json             # Dependencies and npm scripts
```

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables (optional)

Copy `.env.example` to `.env.local` if you need custom environment values:

```bash
cp .env.example .env.local
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production build & lint

```bash
npm run lint
npm run build
npm run start
```

---

## Accessibility & Motion

- Respects `prefers-reduced-motion: reduce`: bypasses the timed opening sequence, jumps the hero video to its final lit frame, disables Lenis smoothing in favor of native scroll, and turns off CSS transitions.
- Full keyboard navigation (`Tab`, `Enter`/`Space` on interactive cards and tiles, `Escape` to close the bag drawer, menu drawer, or active chapter) with `:focus-visible` indicators.
