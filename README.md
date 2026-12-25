# Vektor Labs — Futuristic 3D Business Website

A production-ready, responsive business website built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Three.js**.

> **Editable Sample Profile:** Brand identity, contact channels, metrics, case studies, and dashboard preview figures are clearly labeled editable sample content centralized inside [`src/config/company.ts`](src/config/company.ts).

## Features

- **Interactive 3D Hero Stage (`src/components/HeroScene.tsx`)**: Custom Three.js WebGL glass-and-titanium geodesic sculpture with counter-rotating orbital rings, electric-blue rim lighting, drag rotation, pointer parallax, mode toggle (`Orbit` / `Core` / `Lattice`), offscreen pause, GPU cleanup, and graceful WebGL fallback.
- **Business Services (`src/components/Services.tsx`)**: Cursor-tracking spotlight bento cards, problem-solved & competitive-advantage framing, and scope CTAs that pre-select the corresponding service in the consultation form.
- **Interactive Solutions Command Center (`src/components/SolutionsDashboard.tsx`)**: Dark-obsidian executive preview inspired by modern precision analytics interfaces — timeframe switcher, diagonal hatched bar chart with electric-blue active bar, interactive calendar widget, local context-aware summary prompt, interactive donut ring, and segmented Payment Score meter with invoice filters.
- **About Us (`src/components/About.tsx`)**: Editorial architecture showcase with interactive Vision, Mission, Core Values, and Objectives tabs.
- **Projects & Achievements (`src/components/Projects.tsx`)**: Animated counters, category filters, bespoke dark-studio case study visuals, and accessible modal drawers with direct `Start a Similar Project` routing.
- **Secure Lead Generation Backend (`src/app/api/contact/route.ts`)**: Strict `zod` validation (shared client/server), honeypot spam protection, sliding-window IP rate limiting, same-origin enforcement, control-character sanitization, optional local persistence to `data/enquiries.json`, and structured reference ID receipts.
- **SEO & Accessibility**: Metadata, OpenGraph, Twitter cards, JSON-LD `Organization` schema, `sitemap.xml`, `robots.txt`, skip-to-content link, keyboard navigation, and `prefers-reduced-motion` support.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Production Build & Type Check

```bash
npm run typecheck
npm run build
npm run start
```

## Customization

Edit [`src/config/company.ts`](src/config/company.ts) to update:
- Brand name, tagline, locations, email, phone, and social handles
- Services, deliverables, and competitive advantages
- About Us Vision, Mission, Values, and Objectives
- Case studies, stats, and success snapshots
- Interactive platform preview datasets

See `.env.example` for optional email relay configuration (`RESEND_API_KEY`, `CONTACT_NOTIFY_EMAIL`) and `NEXT_PUBLIC_SITE_URL`.
