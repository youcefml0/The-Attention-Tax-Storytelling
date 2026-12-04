# Front-end Architecture Notes

## Current build

The delivered version is a dependency-free static site so it is easy to open, present, and submit. It uses:

- HTML for structure.
- CSS for the editorial visual system and responsive layout.
- Vanilla JavaScript for SVG charts, scroll reveal, progress tracking, and tooltips.
- A generated JavaScript data file so the site works without a build step.

## Why this build is practical

A static site avoids setup problems during presentation. It does not require installing packages, running a framework build, or relying on a CDN. This makes it teacher-friendly and easy to share.

## Recommended production upgrade

For a full production-grade version, convert the static structure into:

- Next.js + React + TypeScript.
- D3 for custom chart components.
- Tailwind CSS for design tokens and layout utilities.
- Motion for React for scroll-linked transitions.

## Suggested component mapping

```text
src/app/page.tsx
src/components/Hero.tsx
src/components/ArticleSection.tsx
src/components/ScrollySection.tsx
src/components/charts/UsageWaffle.tsx
src/components/charts/ImpactLollipop.tsx
src/components/charts/InterruptionCluster.tsx
src/components/charts/AssociationRankChart.tsx
src/components/MethodologyCards.tsx
src/components/RecommendationCards.tsx
src/lib/data.ts
src/lib/scales.ts
src/lib/format.ts
```

## Data pipeline

Keep the current `scripts/prepare_data.py` logic or rewrite it as a TypeScript script. The important part is to keep chart data precomputed and static so the front end stays fast and reliable.

## Accessibility requirements

- Keep chart descriptions in surrounding text.
- Keep reduced-motion support.
- Keep keyboard-focusable SVG marks with tooltips.
- Do not communicate important chart meaning through color only.
- Preserve high contrast between text and background.
