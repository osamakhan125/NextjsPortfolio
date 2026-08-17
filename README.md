# Portfolio — Next.js + Tailwind CSS

A simple, clearly-separated portfolio site. This README doubles as a guide to
*why* the folders are organized this way, so it's a good reference while
you're learning Next.js.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Folder structure — and why

```
app/                  → ONLY routing. Each folder = one URL.
  layout.tsx            the shared shell (Navbar + Footer) every page sits inside
  page.tsx               "/"          → Home
  about/page.tsx          "/about"     → About
  projects/page.tsx       "/projects"  → Projects
  faq/page.tsx             "/faq"       → FAQ
  contact/page.tsx          "/contact"   → Contact
  globals.css             Tailwind setup + base styles

components/           → ONLY UI building blocks, no routing.
  layout/                Navbar, Footer — used once, in layout.tsx
  sections/              bigger page pieces: Hero, ProjectCard, FaqItem, ContactForm
  ui/                    small reusable pieces: AnimatedSection

data/
  content.ts             ALL your text lives here — name, bio, projects, FAQ.
                          Change your content without touching any component.
```

### The core idea

In Next.js's App Router, **a folder inside `app/` becomes a URL**, and the
`page.tsx` file inside it is what renders at that URL. That's the whole
routing system — no route config file, no manual path setup.

- `app/about/page.tsx` → automatically becomes `yoursite.com/about`
- `app/faq/page.tsx` → automatically becomes `yoursite.com/faq`

Want a new page, say `/blog`? Create `app/blog/page.tsx`. That's it — it's
live at `/blog`.

Every `page.tsx` file is intentionally thin: it just imports components and
arranges them. All the actual markup/logic lives in `components/`, and all
the actual words live in `data/content.ts`. This three-way split is what
keeps the codebase easy to navigate as it grows:

- Need to change wording? → `data/content.ts`
- Need to change how something looks/behaves? → `components/`
- Need a new page or to change what's on a URL? → `app/`

### Animation

`components/ui/AnimatedSection.tsx` is a small wrapper around Framer Motion
that fades + slides content into view on scroll. It's reused across every
page instead of rewriting animation code each time — wrap any block in
`<AnimatedSection>...</AnimatedSection>` to animate it.

## Next steps to customize

1. Open `data/content.ts` and replace the placeholder name, bio, projects, and FAQ with your own.
2. Replace the color tokens in `tailwind.config.ts` if you want a different palette.
3. Wire up `components/sections/ContactForm.tsx` to an email service (e.g. Resend or Formspree) or a Next.js API route.
