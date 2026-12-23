# DiapoLab

<div align="center">

<img src="./public/favicon.svg" alt="DiapoLab logo" width="72" />

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)

A free and open-source, browser-based slide editor for building, refining, and presenting decks.

</div>

## Screenshot

<p align="center">
  <img src="./public/screenshot.png" alt="DiapoLab editor screenshot" width="900" style="border-radius: 28px; box-shadow: 0 10px 30px rgba(15, 23, 42, 0.15);" />
</p>

## Overview

DiapoLab is a presentation workspace for designing slide decks in the browser. It is built around a canvas-based editor with support for text, shapes, media, templates, and export workflows.

The project aims to make it easy to create polished presentations without juggling multiple tools. You can edit slides, reuse layouts, adjust themes, and publish or export the final deck when ready.

## Features

### Editor

- Multi-slide deck editing
- Canvas-based positioning and manipulation
- Text styling and layout controls
- Shapes, illustrations, and reusable blocks
- Slide thumbnails and navigation
- Undo/redo, duplication, copy/paste, and keyboard nudging
- Zoom controls and fit-to-screen behavior
- Slide transition presets with per-slide settings

### Design and presentation

- Theme customization and presentation mode
- Background and layout adjustments
- Template-driven starter experiences
- Preset visual styles for decks and elements
- Image effects and filters
- Local media library for images, video, and audio
- Presenter view with notes, timer, and preview

### Cloud and sharing

- Sign-in
- Save designs to a user account
- Load and manage projects
- Private share links with secure tokens
- Public share links for published decks
- Template publishing workflow

### Import and export

- Import design JSON and PowerPoint files
- Export decks as PNG, JPG, PDF, PPTX, HTML, JSON, GIF, and Markdown

## Tech Stack

- React 19
- TypeScript
- Vite
- TanStack Router
- Tailwind CSS
- Zustand
- Supabase
- Cloudflare Workers
- Radix UI
- Lucide icons
- Astryx Design System

## Project Structure

```text
.
├── public/
├── src/
│   ├── components/
│   ├── hooks/
│   ├── integrations/
│   ├── lib/
│   ├── routes/
│   ├── store/
│   ├── types/
│   ├── router.tsx
│   ├── server.ts
│   ├── start.ts
│   ├── styles.css
│   └── routeTree.gen.ts
├── .env
├── .gitignore
├── components.json
├── eslint.config.js
├── LICENSE
├── package.json
├── tsconfig.json
├── vite.config.ts
├── cloudflare.config.ts
├── README.md
├── bun.lock
└── .github/
```

## Requirements

Before starting the app, make sure you have:

- Bun

## Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/PNBPositron/DiapoLab.git
cd DiapoLab
```

### 2. Install dependencies

```bash
bun install
```

### 3. Configure environment variables

Create a `.env` file in the project root with your Supabase configuration:

```env
SUPABASE_URL="https://your-project.supabase.co"
SUPABASE_PUBLISHABLE_KEY="your-publishable-key"
VITE_SUPABASE_URL="https://your-project.supabase.co"
VITE_SUPABASE_PUBLISHABLE_KEY="your-publishable-key"
```

You may also need additional project-specific environment values depending on your local setup.
When running locally with the Cloudflare Workers runtime, put server-only values
(such as `GROQ_KEY` or `SUPABASE_SERVICE_ROLE_KEY`) in `.dev.vars` in the project
root so they are available to `process.env` inside the Worker.

### 4. Start the development server

```bash
bun run dev
```

Then open the local URL shown in the terminal.

## Production Build

```bash
bun run build
```

Deploy a preview to Cloudflare Workers:

```bash
bun run preview
```

### Deploy on Cloudflare Workers

DiapoLab runs on Cloudflare Workers through `@cloudflare/vite-plugin` and
`cloudflare.config.ts` (Cloudflare CLI, `cf`). The Vite plugin builds and serves
both the client assets and the TanStack Start SSR worker (entry point
`src/server.ts`), so `bun run dev` runs the app inside the local Workers runtime
(`workerd`).

Manual deploy:

```bash
bun install
bun run deploy
```

In Cloudflare Workers Builds, set the production Build command to
`npx cf build` and the Deploy command to `npx cf deploy --prebuilt`. For
previews, set the Preview command to `npx cf previews deploy` and leave the
Build command empty; the preview command builds the project itself.

Environment variables and secrets:

- Build-time public variables (Vite build variables): `VITE_SUPABASE_URL`,
  `VITE_SUPABASE_PUBLISHABLE_KEY`, and optionally `VITE_APP_URL` (public site
  URL used by canonical links and default QR codes). Only these public Supabase
  settings are exposed to the browser.
- Runtime variables and secrets: `SUPABASE_SERVICE_ROLE_KEY` (protected media
  signing), `GROQ_KEY` / `GROQ_KEY_2`, `GEMINI_API_KEY`, `API_KEY_2`, `api`,
  `SUPABASE_URL`, and `SUPABASE_PUBLISHABLE_KEY`. Set them in the Cloudflare
  dashboard under Workers > Settings > Variables and Secrets, with
  `npx cf workers secrets update <NAME>`, or upload them at deploy time with
  `npx cf deploy --prebuilt --secrets-file .env`. Workers Builds build variables
  are not visible to the deployed Worker at runtime, so configure runtime values
  separately.
- Local development reads Worker runtime variables from a `.dev.vars` file in the
  project root (ignored by Git); copy the runtime values from `.env.example`.
- `nodejs_compat` is enabled in `cloudflare.config.ts`, which populates
  `process.env` with runtime variables and secrets on the compatibility date in
  use.

If using Supabase OAuth, allow the Workers URL (`https://<worker>.<subdomain>.workers.dev`
or your custom domain) as a callback URL in the existing Supabase project and
test sign-in on the preview deployment before publishing. Keep the existing
Supabase project to preserve accounts and saved designs. If the public domain
changes, set `VITE_APP_URL` and update `public/robots.txt` to match.

## Available Scripts

```bash
npm run dev        # start the development app (Workers runtime)
npm run build      # create a production build
npm run preview    # preview the built Worker locally
npm run deploy     # build and deploy to Cloudflare Workers
npm run lint       # run ESLint
npm run format     # format source files with Prettier
```

## Development Notes

The app is structured around a centralized editor store and a route-based application shell. The editor logic lives under `src/components/editor` and `src/store`, while route pages and the app shell sit in the route layer.

## Contributing

Contributions are welcome.

If you want to contribute:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Open a pull request with a clear description

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Links

- Repository: https://github.com/PNBPositron/DiapoLab
- License: MIT
- App concept: presentation editor / slide design tool
