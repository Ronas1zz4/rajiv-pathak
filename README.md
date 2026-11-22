# Rajiv Pathak — Portfolio

Single-page portfolio for a cinematographer / photographer / editor.
Built with **React 19 + TypeScript + Tailwind CSS v4**, bundled by **Vite**.

## Scripts

```bash
npm install
npm run dev        # dev server at http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
npm run format     # Prettier (sorts Tailwind classes too)
```

Deploy the `dist/` folder to any static host (Netlify, Vercel, GitHub Pages).

## Structure

```
src/
  App.tsx                 intro → cinema transition → site
  index.css               Tailwind import, design tokens (@theme), base styles
  styles/                 component CSS for the animation-heavy parts
    intro.css             loader, camera character, cinema transition
    hero.css              Japandi hero
    sections.css          reveals, about, skills, services, portfolio, showreel, equipment
  data/
    content.ts            all copy: stats, skills, services, gear, timeline, awards, clients…
    portfolio.ts          portfolio frames (title, category, aspect, placeholder artwork)
  components/
    intro/                Loader, CameraCharacter, CinemaTransition
    hero/                 Hero + lazy-loaded three.js backdrop (heroScene.ts)
    portfolio/            Portfolio grid + Lightbox
    ui/                   Section, SectionHeading, Reveal, SplitWords
    *.tsx                 one component per page section
  hooks/                  useInView (scroll reveals), useSiteReady (gates animations until the intro ends)
  lib/                    scrollToSection, timeline helper, cx
  assets/                 about.jpg, gear-bg.jpg
```

## Editing content

Text, skills, gear, experience, testimonials, etc. live in `src/data/content.ts`.
Portfolio frames are in `src/data/portfolio.ts` — each `background` is a CSS
gradient placeholder; swap it for `url(/path/to/photo.jpg) center/cover` when
real photos are ready.

Colours and fonts are Tailwind theme tokens (`bg-gold`, `text-muted`,
`border-line`, `font-serif`, `font-display`, …) defined in `src/index.css`.
