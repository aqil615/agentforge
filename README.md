# AgentForge — Landing Page

A production-ready, dark-themed SaaS landing page for **AgentForge**, built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Design concept

The visual identity leans into the name itself: a forge for AI agents. Instead of a generic dark-mode template, the palette pairs a warm ember/copper accent (`#FF7A3D`) against near-black surfaces, with a cool steel-teal (`#6EE7DE`) used sparingly for live/status indicators. Space Grotesk carries the display type, Inter handles body copy, and IBM Plex Mono is used for data, labels, and status text — reinforcing the technical, tool-calling nature of the product.

The signature element is the hero's **forge pipeline** — an animated SVG diagram (Trigger → Plan → Act → Verify → Ship) with a traveling glow along the connector line, visualizing an actual agent run rather than a decorative graphic.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
agentforge/
├── app/
│   ├── layout.tsx      # Root layout, fonts, metadata
│   ├── page.tsx         # Assembles all sections
│   └── globals.css      # Design tokens, base styles, grain texture
├── components/
│   ├── Header.tsx        # Sticky nav with mobile menu
│   ├── Hero.tsx           # Hero + animated forge pipeline visual
│   ├── Features.tsx        # 6-card feature grid
│   ├── Pricing.tsx          # 3-tier pricing
│   ├── FAQ.tsx                # Accordion
│   ├── Contact.tsx             # Contact form (client-side state)
│   └── Footer.tsx
├── public/
├── tailwind.config.js   # Color tokens, fonts, custom keyframes
└── package.json
```

## Customizing

- **Colors & tokens**: `tailwind.config.js` (`ember`, `steel`, `ink`, `surface`) and CSS variables in `app/globals.css`.
- **Copy**: content lives directly in each component file (`STAGES`, `FEATURES`, `TIERS`, `FAQS` arrays).
- **Contact form**: `components/Contact.tsx` currently simulates a submit. Wire the `handleSubmit` function to your API route, or a service like Resend / Formspree.
- **Fonts**: loaded via `next/font/google` in `app/layout.tsx` — requires network access at build time.

## Notes

- Fully responsive from mobile up, with a hamburger nav below `md`.
- Respects `prefers-reduced-motion` (see `app/globals.css`).
- Visible keyboard focus states throughout.
