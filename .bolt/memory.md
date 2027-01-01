# Project memory

## Product intent & audience

- Premium online portfolio for **Eshwar Gosangi, interior designer** (Watford, London, UK); audience is potential clients and collaborators.
- Complete multi-page site (Vite + React + Tailwind + Framer Motion + react-router): Home, Portfolio (filterable masonry + lightbox), 9 project pages, About, Contact.
- Portfolio page written as a "Behind The Desk" architecture/interior case study (building history, site analysis, design development, "TerraForm" concept, final spaces, technical drawings, material palette) — editorial case-study layout style.
- Contact form persists submissions to Supabase (write-only for visitors); success message after submit.

## Brand personality & voice

- Luxurious, artistic, editorial; personal and authentic rather than corporate.
- Real identity confirmed and applied site-wide (name, profession, location, contact details in the central identity data file). Enquiry categories fit an interior design practice (Interior Design Project, Workplace Design, Residential, Commercial, Collaborations, Other).

## Visual design & UX direction

- Monochrome palette: white `#FFFFFF`, off-white `#F7F7F5`, black `#111111`, grey `#777777`, borders `#E5E5E5`; extended Tailwind colors `charcoal`, `cream`, `burgundy`. Design-development sections use dark styling with red-accent typography.
- Typography: Bodoni Moda serif for oversized headings/name; Inter for body/captions; small caption/nav sizes.
- Editorial asymmetrical grids, generous white space, full-bleed hero, mixed portrait/landscape images preserving natural aspect ratios; `img-zoom` hover style for project imagery.
- Header transparent over hero, solid white on scroll; minimal nav.
- Framer Motion fade-ins and section-label reveals centralized in an `Animations` module; scroll-triggered animations, hover zoom + overlays, smooth scrolling.
- Lightbox: full-screen with prev/next, keyboard nav, captions, counters — exists as both a `useLightbox` hook and a default-export Lightbox component (both kept).
- Case-study pages use captioned image grids with captions in the content/captions data layer; grids collapse to one column on mobile and integrate with the lightbox for paging through image sets.
- Responsive: multi-column desktop, two-column tablet, single-column mobile.

## Decisions, constraints & rationale

- Vite + React setup; Tailwind, Framer Motion, react-router installed. `.bolt/prompt` instructions (JSX, Tailwind, lucide-react, `@/` alias) followed throughout.
- Identity pivot completed: placeholder photographer persona replaced with real interior-designer identity across identity data layer, Footer, Contact, Home, About, and site metadata. No Instagram handle provided — Instagram links replaced with a phone/email connect block; restorable in one pass if a handle is supplied.
- Images looked up by index/position in the data layer (`data/content`); image library rebuilt to cover every position, remapped to actual uploaded assets (TerraForm concepts, materials, lighting, development studies, technical drawings, building history). Some slots share the same image since there are more positions than unique uploads — acceptable but flagged.
- Section 4 (design development) extended: original three images unchanged, with a new two-column grid below for `development-05`–`development-08`, captioned **Bubble Diagram 1, Bubble Diagram 2, Zoning 1, Zoning 2**; all four clickable into the shared lightbox set.
- User edits the captions data file directly — coordinate additions with existing caption list indexes.
- Broken paths corrected; previously missing modules (`Animations`, `router`, `data/content`, `useLightbox`) exist; typecheck and production build pass cleanly.

## Open questions & assumptions

- No Instagram handle yet — add site-wide in one pass if user provides one.
- Whether the user will supply their own project photography; the case study currently uses licensed interior/brick-architecture stock imagery. User may want unique images per slot or pages rewired to only available images.
- "Back to all projects" link points to a projects-listing page that doesn't exist yet (falls back to home); a proper projects index may be needed.
- Enquiry form stores to Supabase; email/notification delivery not yet addressed.
- Pattern to watch: any page change that indexes beyond the data layer's array length will crash rendering — keep data and page indexes in sync.