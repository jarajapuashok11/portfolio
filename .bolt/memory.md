# Project memory

## Product intent & audience

- Premium online portfolio for an independent fashion/editorial/portrait photographer; audience is potential clients and collaborators.
- Built as a complete multi-page site (Vite + React + Tailwind + Framer Motion + react-router), not a static mockup.
- Original structure: Home, Portfolio (filterable masonry + lightbox), 9 individual project pages, About, Contact.
- The portfolio page was recently rewritten to showcase a "Behind The Desk" architecture project (building history, site analysis, design development, "TerraForm" concept, final spaces, technical drawings, material palette) — this represents a content pivot from pure photography portfolio toward editorial project case-study layouts.
- Contact form persists submissions to Supabase (write-only for visitors); success message after submit.

## Brand personality & voice

- Luxurious, artistic, editorial; personal and authentic rather than corporate.
- Identity uses placeholder persona "Arjun Mehta" (name, email, Instagram, location) — awaiting real photographer details to swap globally (managed in the data layer).

## Visual design & UX direction

- Monochrome palette: white `#FFFFFF`, off-white `#F7F7F5`, black text `#111111`, grey `#777777`, borders `#E5E5E5`.
- The rewritten project page introduces an extended palette added to Tailwind: `charcoal`, `cream`, `burgundy`.
- Typography: Bodoni Moda serif for oversized headings/photographer name; Inter for body/captions; small caption/nav sizes.
- Editorial asymmetrical grids, generous white space, full-bleed hero, mixed portrait/landscape images preserving natural aspect ratios; `img-zoom` hover style added for project imagery.
- Header transparent over hero, transitions to solid white on scroll; minimal nav.
- Interactions: Framer Motion fade-ins and section-label reveals (centralized in an `Animations` module), hover zoom + overlays, scroll-triggered animations, smooth scrolling.
- Lightbox: full-screen with prev/next, keyboard nav (arrows, Escape), captions, counters — implemented as both a `useLightbox` hook and a default-export Lightbox component to support both page variants.
- Responsive: multi-column desktop, two-column tablet, single-column mobile with compact touch-friendly nav.
- Placeholder images centralized in the data layer (`data/content`) for easy replacement with the photographer's own work.

## Decisions, constraints & rationale

- Vite + React chosen (per setup) instead of Next.js; Tailwind, Framer Motion, react-router installed.
- `.bolt/prompt` instructions (JSX, Tailwind, lucide-react, `@/` alias) followed for all modules.
- A breakage occurred when the portfolio page was rewritten to import four non-existent modules (`Animations`, `router`, `data/content`, `useLightbox` hook) plus the new Tailwind colors; these were created to restore the build. The old default-export Lightbox was restored alongside the new hook for backward compatibility.
- Typecheck and production build pass cleanly after the fix.
- Images use licensed stock placeholders structured for easy swapping; never stretch or crop key content.

## Open questions & assumptions

- Real photographer name, email, Instagram, location, biography details still needed to replace placeholders.
- Whether the user will supply their own photography for all galleries/projects; the architecture project currently uses licensed interior/brick-architecture stock imagery.
- The "Back to all projects" link on the project page points to a projects-listing page that doesn't exist yet and currently falls back to home — a proper projects index may be needed.
- Enquiry form currently stores to Supabase; notification/email delivery not yet addressed.