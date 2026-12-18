# Project memory

## Product intent & audience

- Premium online portfolio for an independent fashion/editorial/portrait photographer; audience is potential clients and collaborators.
- Built as a complete multi-page site (Vite + React + Tailwind + Framer Motion + react-router), not a static mockup.
- Photography is the dominant element; site structure: Home, Portfolio (filterable masonry + lightbox), 9 individual project pages, About, Contact.
- Contact form persists submissions to Supabase (write-only for visitors); success message after submit.

## Brand personality & voice

- Luxurious, artistic, editorial; personal and authentic rather than corporate.
- Identity currently uses placeholder persona "Arjun Mehta" (name, email, Instagram, location) — awaiting real photographer details to swap globally (managed in the data layer).

## Visual design & UX direction

- Monochrome palette: white `#FFFFFF`, off-white `#F7F7F5`, black text `#111111`, grey `#777777`, borders `#E5E5E5`; black backgrounds used selectively (image presentations, footer).
- Typography: Bodoni Moda serif for oversized headings/photographer name; Inter for body/captions; small caption/nav sizes.
- Editorial asymmetrical grids, generous white space, full-bleed full-screen hero, mixed portrait/landscape images preserving natural aspect ratios.
- Header transparent over hero, transitions to solid white on scroll; minimal nav.
- Interactions: Framer Motion fade-ins, text reveals, hover zoom + title/category/"View Project" overlays, scroll-triggered animations, smooth scrolling.
- Lightbox: full-screen, prev/next, keyboard nav (arrows, Escape), captions, counters.
- Responsive: multi-column desktop, two-column tablet, single-column mobile with compact touch-friendly nav.
- Placeholder images centralized in one data file for easy replacement with the photographer's own work.

## Decisions, constraints & rationale

- Vite + React chosen (per setup) instead of Next.js; Tailwind, Framer Motion, react-router installed.
- `.bolt/prompt` instructions (JSX, Tailwind, lucide-react, `@/` alias) followed for all modules.
- Typecheck and production build pass cleanly.
- Images use licensed stock placeholders structured for easy swapping; never stretch or crop key content.

## Open questions & assumptions

- Real photographer name, email, Instagram, location, biography details still needed to replace placeholders.
- Whether the user will supply their own photography for all galleries/projects.
- Enquiry form currently stores to Supabase; any notification/email delivery not yet addressed.