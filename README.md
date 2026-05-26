# Global Pulse

A scrollytelling website that breaks down a research report on interconnected global crises and collective action efforts. Built to make dense data more digestible through visual storytelling.

**Live site:** https://global-pulse.vercel.app

## What it covers

The report covers several themes from May 2026:

- The Strait of Hormuz shipping crisis and its knock-on effects on global markets
- Inflation spikes in Southeast Asia and South Asia
- Humanitarian funding gaps across Gaza, DRC, South Sudan, and Afghanistan
- LGBTQ+ rights developments across different countries
- UN climate initiatives and multilateral action

## Tech stack

Next.js 16 with App Router, Tailwind CSS, Shadcn UI, Framer Motion, and Recharts for the data visualizations.

## Running locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Project structure

```
src/
├── app/                    # Next.js app router pages
├── components/
│   ├── ui/                 # Shadcn UI components
│   ├── header.tsx          # Fixed navigation
│   ├── hero.tsx            # Landing section
│   ├── geopolitics-section.tsx
│   ├── economy-section.tsx
│   ├── humanitarian-section.tsx
│   ├── climate-section.tsx
│   └── rights-section.tsx
└── lib/
    ├── data.ts             # Typed data extracted from the report
    └── utils.ts            # Utility functions
```

## Data

All data is sourced from the original research report and typed in `src/lib/data.ts`. The charts pull from this file, so updating the data updates the visualizations automatically.

## Notes

The site is fully responsive. Animations are intentionally subtle to avoid distracting from the content. Everything scrolls smoothly thanks to CSS scroll-behavior.

If something looks off or needs tweaking, open an issue.