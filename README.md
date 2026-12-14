# Lamps & Lot — Architectural Chandeliers & Electrical Engineering

A minimalist, production-ready single-page website for **Lamps & Lot**, showcasing bespoke chandeliers, architectural lighting systems, certified electrical contracting, and a direct WhatsApp concierge (`0803 304 3089`).

## Technology Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Motion (`motion/react`)
- **Icons:** Lucide React

## Project Structure

```text
.
├── index.html                  # HTML entry point & Google Fonts
├── package.json                # Dependencies and npm scripts
├── package-lock.json           # Locked dependency tree for clean npm install
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite + React + Tailwind configuration
├── vercel.json                 # Vercel Vite preset & SPA routing config
├── .env.example                # Optional environment variable template
├── .gitignore                  # Git exclusions (keeps public/ and src/assets/)
├── public/                     # Static public assets copied directly to dist/
│   ├── favicon.svg
│   └── images/                 # Public static copies (e.g. OpenGraph preview image)
└── src/
    ├── main.tsx                # React mount entry
    ├── App.tsx                 # Main 7-section page layout
    ├── index.css               # Tailwind v4 theme & typography tokens
    ├── vite-env.d.ts           # Vite client & asset import types
    ├── assets/images/          # Bundled architectural & chandelier photographs
    ├── data/lightingData.ts    # Catalog, engineering specs, case studies & testimonials
    └── components/             # Modular UI sections & WhatsApp widget
```

## Getting Started Locally

### Prerequisites
- Node.js 20+ (recommended Node 22 LTS)
- npm 10+

### Installation & Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Type Checking & Production Build

```bash
npm run lint
npm run build
npm run preview
```

The production build outputs optimized assets into `dist/`.

## Image & Asset Handling

- Product and editorial photographs stored in `src/assets/images/` are imported via standard Vite ES module imports inside `src/data/lightingData.ts` so Rollup bundles and hashes every asset into `dist/assets/`.
- Static public assets such as `/favicon.svg` and `/images/hero-chandelier.jpg` reside in `public/` and are served from the root URL in both development and production.

## Uploading to GitHub

1. Create a new repository on GitHub.
2. Upload **all files and folders from the project root** (including `package.json`, `package-lock.json`, `index.html`, `vercel.json`, `public/`, and `src/`—do **not** upload only the `src/` folder).
3. Ensure `node_modules/` and `dist/` are excluded (handled automatically by `.gitignore`).

## Deploying to Vercel

1. Import your GitHub repository into [Vercel](https://vercel.com/new).
2. Confirm the project settings (auto-detected via `vercel.json`):
   - **Framework Preset:** `Vite`
   - **Root Directory:** `./`
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Click **Deploy**. No private environment variables are required for deployment.
