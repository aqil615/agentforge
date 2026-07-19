# FFF Foundation — Landing Page

A production-ready, dark-themed SaaS landing page for **FFF Foundation** (Forge · Fund · Flourish), built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Design concept

The visual identity keeps the forge/foundry metaphor from the original build — a warm ember/copper accent (`#FF7A3D`) against near-black surfaces, Space Grotesk for display type, Inter for body copy, IBM Plex Mono for data and labels. The name now ties directly to the fffoundation.tech domain: **F**orge, **F**und, **F**lourish — the three things the foundation does for the founders it backs.

The hero's signature element is still the animated **forge pipeline** SVG (Trigger → Plan → Act → Verify → Ship), visualizing an agent run in progress.

## What's new in this version

- Rebranded from AgentForge to **FFF Foundation** across the header, hero, footer, features, and FAQ copy
- **Sign in / Sign up** buttons in the header now open a functional modal (`components/AuthModal.tsx`) with working form state, tab switching, and a submit flow — it's not wired to a real auth provider yet, so submitting shows a placeholder success state. Swap the `handleSubmit` function for your provider (Clerk, Auth.js, Supabase, etc.) when ready.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
fff-foundation/
├── app/
│   ├── layout.tsx      # Root layout, fonts, metadata
│   ├── page.tsx         # Assembles all sections
│   └── globals.css      # Design tokens, base styles, grain texture
├── components/
│   ├── Header.tsx         # Sticky nav, mobile menu, sign in/up triggers
│   ├── AuthModal.tsx       # Functional-looking sign in/up modal (no backend yet)
│   ├── Hero.tsx             # Hero + animated forge pipeline visual
│   ├── Features.tsx          # 6-card feature grid
│   ├── Pricing.tsx            # 3-tier pricing
│   ├── FAQ.tsx                 # Accordion
│   ├── Contact.tsx              # Contact form (client-side state)
│   └── Footer.tsx
├── public/
├── tailwind.config.js   # Color tokens, fonts, custom keyframes
└── package.json
```

## Customizing

- **Colors & tokens**: `tailwind.config.js` (`ember`, `steel`, `ink`, `surface`) and CSS variables in `app/globals.css`.
- **Copy**: content lives directly in each component file.
- **Auth**: `components/AuthModal.tsx` currently simulates sign in/up. Point `handleSubmit` at your real auth provider when you're ready.
- **Contact form**: `components/Contact.tsx` also simulates a submit — wire it to an API route or a service like Resend / Formspree.
- **Fonts**: loaded via `next/font/google` in `app/layout.tsx` — requires network access at build time.

## Notes

- Fully responsive from mobile up, with a hamburger nav below `md`.
- Respects `prefers-reduced-motion`.
- Visible keyboard focus states throughout.
