# AtomsAI Website

A production-ready React rebuild of [atomsai.com](https://atomsai.com/) — organized for clarity, built to impress stakeholders, and ready to deploy.

## What you get

- **Component architecture** — sections, layout, UI primitives, and page routes split into focused files
- **Enterprise messaging** — manifesto, metrics, capabilities, trust signals, and strategic session funnel
- **Premium polish** — WebGL particle field, magnetic CTAs, glow cards, scroll reveals, Framer Motion transitions
- **Mobile-friendly** — responsive grids; custom cursor disabled on touch devices

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

Output is in `dist/` — upload to Vercel, Netlify, or any static host.

## Deploy in 2 minutes (Vercel)

1. Push this folder to GitHub (or zip and import)
2. Go to [vercel.com](https://vercel.com) → New Project → import repo
3. Framework: **Vite**, build: `npm run build`, output: `dist`
4. Copy the live URL and send it to your CEO on Slack

## Project structure

```
src/
├── App.jsx                 # Routes + global effects
├── data/                   # Copy & navigation (easy to edit)
├── hooks/                  # WebGL background, scroll reveal
├── components/
│   ├── layout/             # Header, Footer, PageLayout
│   ├── sections/           # Homepage sections
│   └── ui/                 # MagBtn, GlowCard, Counter, cursor
└── pages/                  # One file per route
```

## Slack message template for your CEO

> Hi [Name] — I rebuilt our marketing site as a structured React app aligned with atomsai.com. It includes the full enterprise narrative, strategic session booking flow, and all sub-pages (Solutions, Research, Implementation, OpenClaw). Live preview: [your-url]. Happy to walk through it anytime.

## Original file

`AtomsAI.jsx` in the project root is the original single-file version from Claude. The new app lives under `src/` and is the version to run and deploy.
