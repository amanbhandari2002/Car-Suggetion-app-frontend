# Car Shortlist — Frontend

React (Vite) UI for the CarDekho-style “confident shortlist” flow: describe what you need, get **10** AI-picked cars with illustrative images (URLs built on the backend — no image API key in the browser).

## Prerequisites

- **Node.js 20+** (project scaffolds with Vite 8; Node 22 is used in local verification).

## Setup

```bash
cd carApp-frontend
cp .env.example .env
# Point at your API (default http://localhost:3000)
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

**Full stack:** start [`carApp-backend`](../carApp-backend) first (see its README), then this app.

## Environment

| Variable | Description |
|----------|-------------|
| `VITE_API_BASE_URL` | Backend base URL, **no** trailing slash (e.g. `http://localhost:3000`) |

## Scripts

- `npm run dev` — Vite dev server with HMR
- `npm run build` — production build to `dist/`
- `npm run preview` — preview the production build locally

## Deploy (e.g. Vercel / Netlify)

1. Build command: `npm run build`
2. Output directory: `dist`
3. Set `VITE_API_BASE_URL` to your deployed API origin in the host’s environment UI.

Keep **Gemini** and **Unsplash** keys **only** on the backend; the browser calls your API only.

## Assignment README prompts

Use this repo’s root or this file to answer: what you built, what you cut, stack rationale, AI tooling notes, and “another 4 hours” — per the take-home brief.
