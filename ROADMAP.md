# Mall of America Interactive Sales Deck — Implementation Roadmap

## Project Overview
A fully interactive, browser-based sales deck for Mall of America — the largest retail and entertainment destination in North America. Built to replace fragmented sales materials with a cinematic, self-contained web experience that drives leasing, sponsorship, and event booking deals.

## Decisions Made
- **Tech Stack:** Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion
- **Property:** Mall of America, Bloomington, Minnesota
- **Video Strategy:** Self-hosted MP4s from public sources + AI-generated visuals for gaps
- **Scope:** 7 core sections (Phase 1), architecture ready for Phase 2 sub-modules
- **Deployment:** Vercel
- **Design Direction:** Dark luxury — blacks (#0A0A0A), golds (#C9A84C), whites

---

## Phase 1: Core Build (7 Sections)

### Step 1 — Project Scaffolding
- Initialize Next.js 14 project with TypeScript and App Router
- Install dependencies: Tailwind CSS, Framer Motion, next/font
- Configure Tailwind with custom design tokens (colors, typography, spacing)
- Set up folder structure:
  ```
  src/
    app/           → pages and layout
    components/
      sections/    → 7 main sections
      ui/          → reusable components
    lib/           → data, animations, utilities
  public/
    videos/        → compressed MP4s
    images/        → property images + AI-generated assets
  ```
- Set up fonts: Inter (body) + Playfair Display (headings) via next/font

### Step 2 — Design System & Shared Components
- Build reusable UI components:
  - `Button.tsx` — primary (gold) and secondary (outline) variants
  - `SectionWrapper.tsx` — shared scroll-trigger fade/slide animations
  - `VideoBackground.tsx` — muted autoplay loop with poster fallback
  - `StatCard.tsx` — animated counter with label
  - `Navigation.tsx` — top bar (transparent, appears on scroll) + side dot navigation
- Define shared Framer Motion animation variants in `lib/animations.ts`
- Define all content data (stats, tenant lists, descriptions) in `lib/data.ts`

### Step 3 — Hero / Opening Section
- Full-viewport video background (aerial/interior loop of MOA)
- Overlay: headline, subtext, scroll indicator
- Framer Motion entrance animations (text fade-up, staggered)
- Smooth transition (fade-to-dark) into next section

### Step 4 — Why Mall of America Section
- Split layout: animated stats (left) + location/map visual (right)
- Key stats with scroll-triggered counter animations:
  - 42M+ annual visitors
  - 5.6M sq ft total area
  - 520+ stores
  - 96,000+ jobs supported
- Regional reach / drive-time radius visual
- Demographics breakdown (age, income, tourism percentage)

### Step 5 — Retail Section
- Scrolling tenant logo grid with subtle parallax
- Anchor tenant highlights (Nordstrom, Macy's, Zara, etc.)
- Growth metrics: occupancy rate, new tenants/year
- Category breakdown cards (fashion, electronics, specialty, etc.)

### Step 6 — Dining & Lifestyle Section
- Image mosaic grid with hover reveal effects
- 50+ dining options stat
- Featured restaurant cards with descriptions
- Lifestyle positioning copy

### Step 7 — Attractions & Entertainment Section
- Heaviest visual section — the main differentiator
- Individual feature cards for each attraction:
  - Nickelodeon Universe (largest indoor theme park in North America)
  - SEA LIFE Minnesota Aquarium
  - FlyOver America
  - Crayola Experience
- Each card: video/image + stats + description
- Parallax image strips between attraction blocks

### Step 8 — Events & Platform Section
- Past event highlights grid (concerts, brand activations, appearances)
- Venue capabilities: capacity, tech specs, partner logos
- Video reel showing event energy
- "Book Your Event" CTA button

### Step 9 — Contact / CTA Section
- Three clear action paths as cards:
  - Lease Space
  - Partner With Us
  - Book an Event
- Each card: icon, short copy, CTA button (mailto or form link)
- Final cinematic closing visual / brand statement

### Step 10 — Navigation & Scroll System
- Sticky top nav: transparent over hero, solid background on scroll
- Section links in top nav
- Fixed side dot navigation (right side) — shows active section, click to jump
- Smooth scroll behavior with Framer Motion scroll-linked animations
- Keyboard navigation support

### Step 11 — Performance Optimization
- Compress all videos to <3MB each (H.264, 720p)
- All images via Next.js `<Image>` with WebP format and blur placeholders
- Lazy load all videos and below-fold images
- Dynamic imports for each section component (code splitting)
- Font subsetting via next/font
- Target: 90+ Lighthouse performance score

### Step 12 — Asset Collection & Creation
- Source Mall of America videos from official YouTube channel and website
- Source property images from official press materials
- Generate AI visuals for any gaps (aerial renders, mood pieces, lifestyle shots)
- Compress and optimize all assets for web delivery

### Step 13 — Deployment
- Configure Vercel project
- Set up production build and deploy
- Test live URL across desktop and tablet
- Verify Lighthouse scores
- Final QA pass

---

## Phase 2: Expandable Sub-Modules (Future)
Architecture is built to support these as additional routes under `app/modules/`:

- **Events Module** (`/modules/events`) — Detailed event hosting capabilities, past highlights, booking CTA, calendar
- **Sponsorship Module** (`/modules/sponsorship`) — Partnership tiers, audience data, activation case studies
- **Leasing Paths** (`/modules/leasing`) — Segmented by category (luxury, retail, F&B, pop-up) with tailored pitches
- **Venue-Specific Modules** (`/modules/venues/[slug]`) — Dedicated sections for specific venues

Each sub-module follows the same component architecture (SectionWrapper, VideoBackground, etc.) and design system, requiring no rewrites to add.

---

## Design Tokens Summary

| Token | Value | Usage |
|-------|-------|-------|
| `bg-primary` | `#0A0A0A` | Main background |
| `bg-secondary` | `#141414` | Card/section backgrounds |
| `accent-gold` | `#C9A84C` | CTAs, highlights, borders |
| `accent-gold-light` | `#E8D48B` | Hover states |
| `text-primary` | `#FFFFFF` | Headings |
| `text-secondary` | `#A0A0A0` | Body text |

**Fonts:** Inter (body) + Playfair Display (headings)

---

## Success Criteria
- Viewer understands Mall of America's scale and opportunity within 10 seconds
- Non-linear navigation — viewer controls their journey
- Video is the primary storytelling medium
- 90+ Lighthouse performance score
- Works on desktop and tablet
- Drives toward 3 business actions: lease, sponsor, book
- Deployable as a standalone link (no presenter needed)
