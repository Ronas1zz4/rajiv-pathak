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
npm run check:contrast  # WCAG contrast check for the colour theme
```

Deploy the `dist/` folder to any static host (Netlify, Vercel, GitHub Pages).

## Structure

```
src/
  App.tsx                 title card → page
  index.css               Tailwind import, palette + theme tokens, fonts
  styles/
    table.css             the light-table look: paper, tape, grease pencil, film strips,
                          contact sheet, hero, services, craft cards, notes, form fields
    kept.css              lightbox + showreel player
    title-card.css        opening letterbox title card
  data/
    content.ts            all copy: hero, about, services, craft, timeline, awards, clients…
    portfolio.ts          portfolio frames (title, kind, category, placeholder artwork)
  components/
    hero/Hero.tsx         name, film strip, grease-pencil "my pick"
    About, Services, Craft, Record, Voices, Contact, Showreel, Footer, Navbar, TitleCard
    portfolio/            contact sheet + lightbox
    ui/Grease.tsx         hand-drawn grease-pencil marks (circle, underline, tick)
    ui/SectionTitle.tsx   section heading with its Nepali name handwritten alongside
  hooks/                  useActiveSection (nav scroll-spy)
  lib/                    scrollToSection, enquire, cx
  assets/                 about.webp, gear-bg.webp (pre-blurred Craft background)
```

## Design concept — "the light table"

The page is a cinematographer's working table (Black Forest). Content lies on it as
physical things: cream paper sheets, taped prints, film strips and handwritten notes,
marked up in grease pencil (Sunlit Clay on dark, Copperwood on paper). The work is a
contact sheet; hovering a frame circles it. Type: **Eczar** (display), **Mukta** (text),
**Kalam** (handwriting) — all three include Devanagari, so section names also appear
in Nepali.

## Page structure

Title card → Landing → About → Work (contact sheet) → Showreel → Services →
Craft → Where I've been (experience + awards) → What clients say → Contact → footer.

## Editing content

Everything lives in `src/data/content.ts`:

| What | Where |
| --- | --- |
| Showreel video | `showreel.videoUrl` — paste a YouTube, Vimeo or `.mp4` link. Empty shows "coming soon". |
| Email / phone / location | `contact` — the phone becomes tap-to-call once it's a real number. |
| Client logos | `src/assets/logos/*.svg` — placeholder marks; replace each file with the client's real logo (same filename, ideally a single-colour SVG; get permission first). Names/order live in `clients`. |
| Social links | `socials[].href` — icons without a URL show as muted badges. |
| Services | `services` — each has `includes` (tags) and `projectType` (pre-selected in the contact form by its *Enquire* button) |
| Craft disciplines, experience, awards, testimonials, clients, About stats | their own arrays |

Portfolio frames are in `src/data/portfolio.ts`. The first frame is the large *Featured* tile and the first 10 show before *View all*, so put the strongest work first. Each has a `kind` (drives the
filter chips) and a `background` — a CSS gradient placeholder; swap it for
`url(/photos/x.webp) center/cover` when real photos are ready (put files in
`public/photos/`, ideally WebP around 1600px wide).

## Theme & accessibility

Palette: **Olive Leaf** `#606c38` · **Black Forest** `#283618` · **Cornsilk** `#fefae0` ·
**Sunlit Clay** `#dda15e` · **Copperwood** `#bc6c25`.

- **Dark table** (default, `theme-dark` on `<body>`): Black Forest page, Cornsilk text,
  Sunlit Clay accents and grease-pencil marks.
- **Paper** (`paper theme-light`): Cornsilk sheets with Black Forest text, Olive notes and
  Copperwood for large marks.

Components use semantic tokens (`bg-page`, `text-strong`, `text-muted`, `text-accent`,
`bg-accent-ui`, `border-line-strong`, `bg-btn`, …) that switch automatically between the
two surfaces — never hard-code a colour. Copperwood is only for large text (≥24px) and
UI, never small text.

`npm run check:contrast` verifies every text/background pairing against WCAG 2.1 AA
(keep `scripts/check-contrast.mjs` in sync if palette values change). The site also
passes an axe-core WCAG 2.1 A/AA audit with zero violations.

## Behaviour notes

- The site opens with a ~2s letterbox title card (click, scroll or press any key
  to skip; skipped entirely for visitors with "reduce motion" enabled), then the
  landing screen plays a one-time ~1s entrance and stays still.
- Landing-screen copy (name, location, statement, photo caption) is the `hero`
  object in `src/data/content.ts`.
- The contact form has no backend: on submit it opens the visitor's email app
  with the message pre-filled. Swap `onSubmit` in `Contact.tsx` for a form
  service (Formspree, Resend, …) if you want messages sent directly.
