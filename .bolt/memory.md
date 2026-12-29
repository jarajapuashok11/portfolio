# Project memory

## Product intent & audience

- Premium online portfolio for an independent fashion/editorial/portrait photographer; audience is potential clients and collaborators.
- Complete multi-page site (Vite + React + Tailwind + Framer Motion + react-router): Home, Portfolio (filterable masonry + lightbox), 9 project pages, About, Contact.
- Portfolio page rewritten as a "Behind The Desk" architecture project case study (building history, site analysis, design development, "TerraForm" concept, final spaces, technical drawings, material palette) — a pivot toward editorial case-study layouts.
- Contact form persists submissions to Supabase (write-only for visitors); success message after submit.

## Brand personality & voice

- Luxurious, artistic, editorial; personal and authentic rather than corporate.
- Placeholder persona "Arjun Mehta" (name, email, Instagram, location) — awaiting real photographer details, managed in the data layer.

## Visual design & UX direction

- Monochrome palette: white `#FFFFFF`, off-white `#F7F7F5`, black `#111111`, grey `#777777`, borders `#E5E5E5`; extended Tailwind colors from the project page: `charcoal`, `cream`, `burgundy`.
- Typography: Bodoni Moda serif for oversized headings/name; Inter for body/captions; small caption/nav sizes.
- Editorial asymmetrical grids, generous white space, full-bleed hero, mixed portrait/landscape images preserving natural aspect ratios; `img-zoom` hover style for project imagery.
- Header transparent over hero, solid white on scroll; minimal nav.
- Framer Motion fade-ins and section-label reveals centralized in an `Animations` module; scroll-triggered animations, hover zoom + overlays, smooth scrolling.
- Lightbox: full-screen with prev/next, keyboard nav, captions, counters — exists as both a `useLightbox` hook and a default-export Lightbox component (both kept for compatibility).
- Responsive: multi-column desktop, two-column tablet, single-column mobile.

## Decisions, constraints & rationale

- Vite + React setup; Tailwind, Framer Motion, react-router installed. `.bolt/prompt` instructions (JSX, Tailwind, lucide-react, `@/` alias) followed throughout.
- Images are looked up by index/position in the data layer (`data/content`), so missing entries resolve to undefined and crash rendering at runtime. The uploaded image library was once truncated below the counts pages expect; the library was rebuilt to cover every position used, remapped to actual uploaded assets (TerraForm concepts, materials, lighting, development studies, technical drawings, building history). Some slots share the same image since there are more positions than unique uploads — acceptable but flagged.
- Broken paths into non-existent folders (including the project page's final gallery) were corrected; previously a rewrite also imported modules that didn't exist (`Animations`, `router`, `data/content`, `useLightbox`) — these now exist and the build passes.
- Typecheck and production build pass cleanly.

## Open questions & assumptions

- Real photographer name, email, Instagram, location, biography still needed to replace placeholders.
- Whether the user will supply their own photography; architecture project currently uses licensed interior/brick-architecture stock imagery. User may want each image slot to show a unique picture or pages rewired to show only available images.
- "Back to all projects" link points to a projects-listing page that doesn't exist yet (falls back to home); a proper projects index may be needed.
- Enquiry form stores to Supabase; email/notification delivery not yet addressed.
- Pattern to watch: any page change that indexes beyond the data layer's array length will crash rendering — keep data and page indexes in sync.