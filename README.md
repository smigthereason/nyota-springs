# Nyota Springs — Build 01

Frontend concept for the Nyota Springs client demo.

## What this build contains

- Next.js 16 App Router + TypeScript
- Official Nyota Springs cream logo asset
- Global Nyota design tokens
- Editorial serif + refined sans typography with `next/font`
- Full-viewport cinematic hero
- Metroluxe-inspired hospitality composition adapted to Nyota Springs
- Bottom reservation utility bar on desktop/tablet
- Mobile-specific reserve treatment
- Responsive header
- Accessible fullscreen navigation
- Reduced-motion support
- `100svh` mobile viewport handling for Safari

## Design reference

This build uses the visual language of the Metroluxe Home Slider demo as a reference: cinematic hospitality imagery, strong editorial hierarchy, a restrained header, and an integrated booking/availability utility. It does not copy Metroluxe source code or licensed imagery.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Hero image

For this client-direction demo, the project temporarily references a live Nyota Springs WordPress image so the concept stays connected to real brand photography.

Before production media migration, replace it using:

```bash
NEXT_PUBLIC_NYOTA_HERO_IMAGE=/images/hero/nyota-hero.jpg
```

and place the final optimized asset in `public/images/hero/`.

Do not keep permanent WordPress hotlinks in the production version.

## Build 02

Next planned sections:

1. Editorial brand introduction
2. The Camp asymmetric story section

## Holiday revamp completion

See [launch handover](docs/NYOTA-LAUNCH.md) for the nine-page content audit, media preservation, client confirmations and smoke tests. `docs/nyota-media.env.example` is the deduplicated public-media reference. `node --experimental-strip-types --test tests/nyota-launch.test.mjs` runs standalone regression checks on Node 22. The enquiry is an email-draft workflow, not a confirmed booking or server-side submission.
