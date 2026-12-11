# Suzan Chandra — Portfolio (Project)

This is the source for the portfolio website, a Next.js (App Router) static export built with TypeScript, Tailwind CSS v4, and Geist fonts.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling:** Tailwind CSS v4 (via `@tailwindcss/turbopack`)
- **Fonts:** Geist Sans / Geist Mono (via `next/font/google`)

## Scripts

```bash
npm install
npm run dev     # start the development server
npm run build   # production build (static export into `out/`)
npm start       # serve the exported site
npm run lint    # ESLint
```

## Project Structure

- `src/app/layout.tsx` — root layout (fonts, metadata, navigation, footer)
- `src/app/page.tsx` — composes the page sections
- `src/app/globals.css` — global styles (Tailwind import)
- `src/app/_components/` — page sections and shared data
  - `Nav.tsx`, `Footer.tsx`, `Hero.tsx`, `About.tsx`, `Skills.tsx`, `Projects.tsx`, `Exploring.tsx`, `Contact.tsx`
  - `data.ts` — content (skills, projects, focus areas, etc.)

## Deployment

- **Netlify:** the included `netlify.toml` builds with `npm run build` and publishes the `out` directory.
- **Vercel:** detected automatically (static export).

## Content

Content (name, projects, skills, links) is based on the original README of the repository.
