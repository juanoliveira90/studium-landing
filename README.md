# Studium Landing

Landing page for [Studium](https://github.com/juanoliveira90/studium), a study planning product focused on helping students organize schedules, study plans, notes, and progress in one place.

## Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide React icons
- `next/font` with Commissioner and Cormorant Garamond
- React Compiler enabled in `next.config.ts`

## Project Structure

```text
src/
  app/
    components/
      arguments.tsx   # Feature section with interactive preview image
      footer.tsx      # Footer placeholder
      hero.tsx        # Main landing hero
      inShort.tsx     # Benefits summary section
      topBar.tsx      # Header navigation
    globals.css       # Tailwind import and theme font variables
    layout.tsx        # Root metadata, fonts, and page shell
    page.tsx          # Landing page composition
public/
  dashboard_preview.png
  logo.png
  notes_preview.png
  schedule_preview.png
  study-plan_preview.png
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

```bash
npm run dev
```

Starts the local Next.js development server.

```bash
npm run build
```

Creates a production build.

```bash
npm run start
```

Runs the production build locally. Run `npm run build` first.

```bash
npm run lint
```

Runs ESLint.

## Editing Notes

- Main page sections are composed in `src/app/page.tsx`.
- Reusable landing sections live in `src/app/components`.
- Static image assets live in `public` and are referenced from the site root, for example `/fake_dash.png`.
- Global fonts are configured in `src/app/layout.tsx` and mapped to Tailwind theme variables in `src/app/globals.css`.
- Keep styling mobile-first and follow the existing Tailwind class style.
- This repository uses Next.js 16. Before changing Next-specific APIs or conventions, check the local docs under `node_modules/next/dist/docs/`.

## Deployment

The app can be deployed anywhere that supports Next.js. For Vercel, connect the repository and use the default Next.js build settings:

- Install command: `npm install`
- Build command: `npm run build`
- Output: managed by Next.js
