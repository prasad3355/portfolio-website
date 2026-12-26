# Prasad Swain — Portfolio Website

Personal portfolio website built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS v4**.

## Tech Stack

- **Framework:** React 19 + TypeScript 5
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + semantic CSS custom properties
- **Routing:** React Router v7
- **Animation:** Framer Motion
- **Icons:** Lucide React & Simple Icons
- **Deployment:** Netlify

## Project Structure

```text
├── legacy/                  # Original HTML/CSS/JS site & assets preserved during migration
├── src/
│   ├── assets/              # Optimized static assets imported by Vite
│   ├── components/
│   │   ├── layout/          # Shared shell (Layout, header, footer)
│   │   └── ui/              # Reusable UI primitives (BrandIcon, etc.)
│   ├── data/                # Typed portfolio & article data (upcoming phases)
│   ├── hooks/               # Custom React hooks (upcoming phases)
│   ├── pages/               # Route-level pages (Home, Insights, NotFound)
│   ├── sections/            # Homepage sections (upcoming phases)
│   ├── styles/              # Design tokens and global Tailwind styles
│   ├── App.tsx              # Router & motion configuration
│   └── main.tsx             # Application entry point
├── index.html
├── netlify.toml
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Setup & Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Typecheck without emitting files:

```bash
npm run typecheck
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment (Netlify)

Netlify build settings are defined in `netlify.toml`:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** `20`
- **Routing:** Includes 301 redirects for legacy `.html` URLs and an SPA fallback (`/*` → `/index.html`).

## Branches

- `main`: Production branch (untouched during rebuild)
- `portfolio-rebuild`: Active reconstruction branch
