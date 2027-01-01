
import { useState, useRef } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { FadeIn, SectionLabel } from '@/components/Animations';
import { IMAGES, SPACES } from '@/data/content';
import { useLightbox } from '@/components/Lightbox';

function ProjectHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  return (
    <section
      ref={ref}
      className="relative h-[100svh] min-h-[620px] overflow-hidden bg-[#090909]"
    >
      <video
        className="absolute inset-0 h-full w-full scale-105 object-cover"
        src="/btd-background.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />

      <div className="absolute inset-0 bg-[#090909]/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

      <div className="absolute inset-x-0 bottom-0 px-6 pb-16 text-white md:px-12 md:pb-24">
        <FadeIn>
          <img
            src="/btd-logo.png"
            alt="Behind The Desk BTD logo"
            className="mb-8 h-24 w-auto object-contain object-left md:h-32"
          />

          <p className="text-[11px] font-light uppercase tracking-[0.3em] text-white/65">
            Old Fire Station, Hales Street, Coventry, CV1 1JA — 302 sqm — 2026
          </p>

          <h1 className="mt-6 max-w-5xl font-serif text-5xl font-light leading-[1.05] md:text-8xl">
            BEHIND THE DESK
          </h1>

          <p className="mt-6 max-w-xl text-sm font-light leading-relaxed text-white/80 md:text-base">
            A wellbeing-focused co-working environment for working professionals.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

function SectionHeading({
  number,
  title,
  intro,
}: {
  number: string;
  title: string;
  intro?: string;
}) {
  return (
    <FadeIn className="mb-14 md:mb-20">
      <SectionLabel>Section {number}</SectionLabel>

      <h2 className="mt-6 max-w-4xl font-serif text-4xl font-light leading-[1.15] md:text-6xl">
        {title}
      </h2>

      {intro && (
        <p className="mt-8 max-w-2xl text-base font-light leading-[1.9] text-white/70">
          {intro}
        </p>
      )}
    </FadeIn>
  );
}

function Gallery({
  images,
  captions,
  onOpen,
  imageBackground = 'bg-[#DADADA]',
}: {
  images: string[];
  captions?: string[];
  onOpen: (i: number) => void;
  imageBackground?: string;
})  {
  return (
    <div className="grid gap-6 md:grid-cols-2 md:gap-10">
      {images.map((src, i) => (
        <FadeIn
          key={src + i}
          delay={(i % 2) * 0.1}
          className={i % 3 === 0 ? 'md:col-span-2' : undefined}
        >
          <button
            onClick={() => onOpen(i)}
            className="group block w-full text-left"
          >
            <div
              className={`img-zoom ${
                i % 3 === 0 ? 'aspect-[21/9]' : 'aspect-[4/3]'
              } overflow-hidden ${imageBackground}`}
            >
              <img
                src={src}
                alt={captions?.[i] ?? ''}
                className="h-full w-full object-contain"
              />
            </div>

            {captions?.[i] && (
              <p className="mt-3 text-[11px] font-light uppercase tracking-[0.2em] text-white/50">
                {captions[i]}
              </p>
            )}
          </button>
        </FadeIn>
      ))}
    </div>
  );
}

// Reusable slideshow used for Section 06 and Section 09.
// Each slideshow displays every image in its folder, one image at a time.
type SlideItem = {
  title: string;
  detail: string;
  image: string;
};

function ImageSlideshow({
  items,
  eyebrow,
  counterLabel,
}: {
  items: SlideItem[];
  eyebrow: string;
  counterLabel: string;
}) {
  const [active, setActive] = useState(0);
  const current = items[active];

  const next = () => setActive((value) => (value + 1) % items.length);
  const previous = () =>
    setActive((value) => (value - 1 + items.length) % items.length);

  if (!current) return null;

  return (
    <div className="relative overflow-hidden border border-white/10 bg-[#111]">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#171717] md:aspect-[21/10]">
        <AnimatePresence mode="wait">
          <motion.img
            key={current.image}
            src={current.image}
            alt={current.title}
            className="absolute inset-0 h-full w-full object-contain"
            initial={{ opacity: 0, scale: 1.015 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/10" />

        <div className="absolute bottom-5 left-5 text-[10px] tracking-[0.25em] text-white/70 md:bottom-8 md:left-8">
          {counterLabel} {String(active + 1).padStart(2, '0')} /{' '}
          {String(items.length).padStart(2, '0')}
        </div>

        <div className="absolute bottom-5 right-5 flex gap-2 md:bottom-8 md:right-8">
          <button
            onClick={previous}
            aria-label={`Previous ${counterLabel.toLowerCase()}`}
            className="grid h-11 w-11 place-items-center border border-white/50 bg-black/30 text-white transition-colors hover:bg-[#C8102E]"
          >
            ←
          </button>
          <button
            onClick={next}
            aria-label={`Next ${counterLabel.toLowerCase()}`}
            className="grid h-11 w-11 place-items-center border border-white/50 bg-black/30 text-white transition-colors hover:bg-[#C8102E]"
          >
            →
          </button>
        </div>
      </div>

      <div className="grid gap-8 px-6 py-7 md:grid-cols-[1fr_auto] md:items-end md:px-10 md:py-9">
        <div>
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#C8102E]">
            {eyebrow}
          </p>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
            >
              <h3 className="mt-3 font-serif text-3xl font-light text-white md:text-5xl">
                {current.title}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-white/65">
                {current.detail}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex max-w-xs flex-wrap gap-2" aria-label={`Choose ${counterLabel.toLowerCase()}`}>
          {items.map((item, index) => (
            <button
              key={item.image}
              onClick={() => setActive(index)}
              aria-label={`Show ${item.title}`}
              aria-current={active === index ? 'true' : undefined}
              className={`h-1.5 transition-all duration-500 ${
                active === index
                  ? 'w-10 bg-[#C8102E]'
                  : 'w-5 bg-white/25 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const FINAL_SPACES: SlideItem[] = SPACES.map((space) => ({
  title: space.name,
  detail: space.description,
  image: space.image,
}));

const TECHNICAL_SLIDES: SlideItem[] = IMAGES.technical.map((image, index) => ({
  title: `Technical Drawing ${String(index + 1).padStart(2, '0')}`,
  detail: `Technical design image ${index + 1} of ${IMAGES.technical.length}. Use the arrows or slide indicators to view every drawing.`,
  image,
}));

const CAPTIONS = {
  history: [
    'Site Analysis',
    'Building Analysis',
    'Exterior elevation of the building',
  ],
  site: [
    'Site location map',
    'Site analysis — surrounding context',
    'Day light study',
  ],
  development: [
    'Concept sketches – Key space 1',
    'Proposed multi-level interaction zone (inspired by terraced forms)',
    'Photoshop test render',
    'Concept sketches',
  ],
  developmentGrid: [
    'Bubble Diagram 1',
    'Bubble Diagram 2',
    'Zoning 1',
    'Zoning 2',
  ],
  terraform: [
    'Organic strata and stepped topography.',
    'Translating landscape layers into interior form',
    'Volumetric studies in depth and light',
    'Modular joinery and stepped seating',
  ],
  lighting: [
    'Lighting strategy study 01',
    'Lighting strategy study 02',
  ],
};

export default function Project() {
  const [lightboxSet, setLightboxSet] = useState<string[]>([]);
  const lightbox = useLightbox(lightboxSet);

  const open = (images: string[], index = 0) => {
    setLightboxSet(images);
    lightbox.openAt(index);
  };

  return (
    <main className="bg-[#090909] text-white">
      {lightbox.element}

      <ProjectHero />

      {/* 01 — PROJECT INTRODUCTION */}
      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div>
            <SectionHeading
              number="01"
              title="PROJECT INTRODUCTION."
              intro="Behind The Desk explores how a workplace can support the people, emotions and wellbeing behind professional life. The proposal transforms Coventry's historic Old Fire Station into a contemporary co-working environment for architects, interior designers and creative professionals."
            />

            <dl className="grid grid-cols-2 gap-6 border-t border-white/10 pt-8">
              {[
                ['Location', 'Old Fire Station, Coventry, UK'],
                ['Area', '302 sqm'],
                ['Year', '2026'],
                ['Type', 'Co-working / Adaptive Reuse'],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-white/40">
                    {label}
                  </dt>
                  <dd className="mt-2 text-sm font-light">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <FadeIn delay={0.2}>
            <button
              onClick={() =>
                open(IMAGES.introduction)
              }
              className="block w-full"
            >
              <div className="img-zoom h-[350px] overflow-hidden md:h-[520px]">
                <img
                  src={IMAGES.introduction[0]}
                  alt="Old Fire Station Coventry architectural collage"
                  className="h-full w-full object-contain"
                />
              </div>
            </button>
          </FadeIn>
        </div>
      </section>

      {/* 02 — BUILDING HISTORY */}
      <section className="border-t border-white/10 bg-[#111111] text-white">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
          <SectionHeading
            number="02"
            title="BUILDING HISTORY."
            intro="The Old Fire Station was constructed in 1902 and extended in 1934. It served as Coventry's main fire brigade headquarters until 1976. Its architectural character includes red brickwork, stone detailing, decorative features and arched engine entrances."
          />

          <Gallery
            images={IMAGES.history}
            captions={CAPTIONS.history}
            onOpen={(i) => open(IMAGES.history, i)}
          />
        </div>
      </section>

      {/* 03 — SITE ANALYSIS */}
      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
        <SectionHeading
          number="03"
          title="SITE ANALYSIS."
          intro="Understanding the building, its context, its light and its constraints before a single line of design."
        />

        <Gallery
          images={IMAGES.siteAnalysis}
          captions={CAPTIONS.site}
          onOpen={(i) => open(IMAGES.siteAnalysis, i)}
        />
      </section>

      {/* 04 — DESIGN DEVELOPMENT */}
      <section className="border-t border-white/10 bg-[#111111] text-white">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
          <SectionHeading
            number="04"
            title="DESIGN DEVELOPMENT."
            intro="From bubble diagrams and zoning studies to spatial planning and design sketches — the process of giving the brief a shape."
          />

          <div className="grid grid-cols-1 gap-10">
  {IMAGES.designDevelopment.map((image, i) => (
    <FadeIn key={image} delay={i * 0.1}>
      <button
        onClick={() => open(IMAGES.designDevelopment, i)}
        className="group block w-full text-left"
      >
        <div className="img-zoom aspect-[21/9] w-full overflow-hidden bg-[#171717]">
          <img
            src={image}
            alt={CAPTIONS.development[i] ?? `Design development image ${i + 1}`}
            className="h-full w-full object-contain"
          />
        </div>

        <p className="mt-3 text-[11px] font-light uppercase tracking-[0.2em] text-white/50">
          {CAPTIONS.development[i] ?? `Design development image ${i + 1}`}
        </p>
      </button>
    </FadeIn>
  ))}
</div>

        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
          {IMAGES.designDevelopmentGrid.map((image, i) => (
            <FadeIn key={image} delay={(i % 2) * 0.1}>
              <button
                onClick={() => open(IMAGES.designDevelopmentGrid, i)}
                className="group block w-full text-left"
              >
                <div className="img-zoom aspect-[4/3] w-full overflow-hidden bg-[#171717]">
                  <img
                    src={image}
                    alt={CAPTIONS.developmentGrid[i]}
                    className="h-full w-full object-contain"
                  />
                </div>

                <p className="mt-3 text-[11px] font-light uppercase tracking-[0.2em] text-white/50">
                  {CAPTIONS.developmentGrid[i]}
                </p>
              </button>
            </FadeIn>
          ))}
        </div>
        </div>
      </section>

      {/* 05 — TERRAFORM */}
      <section className="bg-[#111111] text-white">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
          <FadeIn className="mb-14 md:mb-20">
            <SectionLabel>Section 05 — Concept</SectionLabel>

            <h2 className="mt-6 font-serif text-4xl font-light leading-[1.15] md:text-7xl">
              TERRAFORM —{' '}
              <span className="italic text-[#C8102E]">
                A LANDSCAPE OF LAYERS.
              </span>
            </h2>

            <p className="mt-8 max-w-2xl text-base font-light leading-[1.9] text-white/70">
              The design concept, TerraForm — A Landscape of Layers, is inspired
              by the layered formations and stepped arrangements found in
              terraced landscapes. These natural layers are translated into the
              interior through stepped seating, layered shelving, modular
              workstations and integrated display features.
            </p>
          </FadeIn>

          <div className="grid gap-6 md:grid-cols-2 md:gap-10">
            {IMAGES.terraform.map((src, i) => (
              <FadeIn
                key={src}
                delay={(i % 2) * 0.1}
                className={i === 0 ? 'md:col-span-2' : undefined}
              >
                <button
                  onClick={() => open(IMAGES.terraform, i)}
                  className="group block w-full text-left"
                >
                  <div
                    className={`img-zoom ${
                      i === 0 ? 'aspect-[21/9]' : 'aspect-[4/3]'
                    } overflow-hidden bg-[#171717]`}
                  >
                    <img
                      src={src}
                      alt={CAPTIONS.terraform[i] ?? 'TerraForm design development'}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <p className="mt-3 text-[11px] font-light uppercase tracking-[0.2em] text-white/50">
                    {CAPTIONS.terraform[i]}
                  </p>
                </button>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — FINAL SPATIAL DESIGN */}
      <section className="bg-[#090909] px-6 py-24 text-white md:px-12 md:py-36">
        <div className="mx-auto max-w-[1600px]">
          <FadeIn className="mb-12 md:mb-16">
            <SectionLabel>Section 06 — Final Proposal</SectionLabel>

            <h2 className="mt-6 max-w-4xl font-serif text-4xl font-light leading-[1.15] md:text-6xl">
              FINAL SPATIAL DESIGN.
            </h2>

            <p className="mt-7 max-w-2xl text-sm font-light leading-[1.9] text-white/65 md:text-base">
              A continuous visual walkthrough of the proposed interiors. Move
              through each space using the controls while the presentation,
              image and design context transition together.
            </p>
          </FadeIn>

          <FadeIn>
            <ImageSlideshow items={FINAL_SPACES} eyebrow="Final spatial design" counterLabel="SPACE" />
          </FadeIn>
        </div>
      </section>

      {/* 07 — MATERIAL PALETTE */}
      <section className="border-t border-white/10 bg-[#111111] text-white">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
          <SectionHeading
            number="07"
            title="MATERIAL PALETTE."
            intro="A restrained family of materials — warm, tactile and honest to the building's character."
          />

          <div className="grid grid-cols-1 gap-10">
            {IMAGES.materials.map((m, i) => (
              <FadeIn key={m.label} delay={i * 0.1}>
                <button
                  onClick={() =>
                    open(
                      IMAGES.materials.map((item) => item.image),
                      i
                    )
                  }
                  className="group block w-full text-left"
                >
                  <div className="img-zoom aspect-[21/9] w-full overflow-hidden bg-[#171717]">
                    <img
                      src={m.image}
                      alt={m.label}
                      className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.01]"
                    />
                  </div>

                  <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-white/60">
                    {m.label}
                  </p>
                </button>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 08 — LIGHTING STRATEGY */}
      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
        <SectionHeading number="08" title="LIGHTING STRATEGY." />

        <div className="grid gap-12 md:grid-cols-3 md:gap-16">
          {[
            {
              temp: '3000K',
              title: 'Warm White',
              text: 'Collaborative and social spaces — the café, waiting lounge and interaction zone — are lit with warm white light, creating an inviting, comfortable atmosphere.',
            },
            {
              temp: '4000K',
              title: 'White',
              text: 'Task-driven areas such as workstations, private booths and the model-making room use cooler white light to support focus, precision and visual clarity.',
            },
            {
              temp: 'Accent',
              title: 'Red Accents',
              text: 'Discreet red accent lighting marks thresholds and display features, echoing the building’s fire-station heritage and adding depth after dark.',
            },
          ].map((item, i) => (
            <FadeIn key={item.temp} delay={i * 0.12}>
              <div className="border-t border-white/15 pt-8">
                <span className="font-serif text-3xl font-light text-[#C8102E]">
                  {item.temp}
                </span>

                <h3 className="mt-4 text-sm font-light uppercase tracking-[0.3em]">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm font-light leading-[1.8] text-white/60">
                  {item.text}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10">
          {IMAGES.lighting.map((image, i) => (
            <FadeIn key={image} delay={i * 0.1}>
              <button
                onClick={() => open(IMAGES.lighting, i)}
                className="group block w-full text-left"
              >
                <div className="img-zoom aspect-[21/9] w-full overflow-hidden bg-[#171717]">
                  <img
                    src={image}
                    alt={CAPTIONS.lighting[i] ?? `Lighting strategy study ${i + 1}`}
                    className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.01]"
                  />
                </div>
                <p className="mt-3 text-[11px] font-light uppercase tracking-[0.2em] text-white/50">
                  {CAPTIONS.lighting[i] ?? `Lighting strategy study ${i + 1}`}
                </p>
              </button>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* 09 — TECHNICAL DESIGN */}
      <section className="border-t border-white/10 bg-[#111111] text-white">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
          <SectionHeading
            number="09"
            title="TECHNICAL DESIGN."
            intro="General arrangement plans, furniture layouts, elevations, sections and lighting layouts. Click any drawing to view it at full size."
          />

          <FadeIn>
            <ImageSlideshow
              items={TECHNICAL_SLIDES}
              eyebrow="Technical documentation"
              counterLabel="DRAWING"
            />
          </FadeIn>
        </div>
      </section>

      {/* 10 — RENDER */}
      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
        <SectionHeading
          number="10"
          title="RENDER."
          intro="The rendered visualisations present the proposed interior design through spatial compositions, material finishes, lighting and furniture arrangements. They illustrate how the design concept is translated into a functional and visually cohesive environment, highlighting the atmosphere and character of each space."
        />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
          {IMAGES.renders.map((image, i) => (
            <FadeIn
              key={image}
              delay={(i % 2) * 0.1}
              className={i === 0 ? 'md:col-span-2' : undefined}
            >
              <button
                onClick={() => open(IMAGES.renders, i)}
                className="group block w-full text-left"
              >
                <div
                  className={`img-zoom ${
                    i === 0 ? 'aspect-[21/9]' : 'aspect-[4/3]'
                  } overflow-hidden bg-[#171717]`}
                >
                  <img
                    src={image}
                    alt={`Rendered visualisation ${i + 1}`}
                    className="h-full w-full object-contain"
                  />
                </div>

                <p className="mt-3 text-[11px] font-light uppercase tracking-[0.2em] text-white/50">
                  Render {String(i + 1).padStart(2, '0')}
                </p>
              </button>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* 11 — FINAL MODEL IMAGES */}
      <section className="border-t border-white/10 bg-[#111111] text-white">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
          <SectionHeading
            number="11"
            title="FINAL MODEL IMAGES."
            intro="The final physical model demonstrates the design proposal through its spatial organisation, layered forms and architectural details. It provides a tangible representation of the concept, showcasing the relationship between different spaces, material expressions and the overall design composition."
          />

          <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-12">
            {IMAGES.finalModel.map((image, i) => {
              // 1st and 4th views are full-width features; everything else
              // flows in the two-column grid (2nd and 3rd form the first pair).
              const featured = i === 0 || i === 3;

              return (
                <FadeIn
                  key={image}
                  delay={0.05}
                  className={featured ? 'md:col-span-2' : undefined}
                >
                  <button
                    onClick={() => open(IMAGES.finalModel, i)}
                    className="group block w-full text-left"
                  >
                    <div className="img-zoom overflow-hidden bg-[#171717]">
                      <img
                        src={image}
                        alt={`Final physical model view ${i + 1}`}
                        className="h-auto w-full object-contain"
                      />
                    </div>

                    <p className="mt-3 text-[11px] font-light uppercase tracking-[0.2em] text-white/50">
                      Model view {String(i + 1).padStart(2, '0')} — {String(IMAGES.finalModel.length).padStart(2, '0')}
                    </p>
                  </button>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>
{/* 13 — FINAL PROPOSAL */}
      <section className="border-t border-white/10 bg-[#111111] text-white">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">

          <SectionHeading
            number="12"
            title="FINAL PROPOSAL."
            intro="The final proposal brings together the design concept, spatial planning, material selection and lighting strategies into a cohesive interior environment. It illustrates the completed vision for the Old Fire Station, demonstrating how the proposed spaces respond to functionality, comfort and wellbeing while respecting the building's architectural character."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-10">

            {IMAGES.finalProposal.map((image, i) => (
              <FadeIn
                key={image}
                delay={(i % 2) * 0.1}
                className={i === 0 ? 'md:col-span-2' : undefined}
              >
                <button
                  onClick={() => open(IMAGES.finalProposal, i)}
                  className="group block w-full text-left"
                >
                  <div
                    className={`img-zoom ${
                      i === 0 ? 'aspect-[21/9]' : 'aspect-[4/3]'
                    } overflow-hidden bg-[#171717]`}
                  >
                    <img
                      src={image}
                      alt={`Final proposal visual ${i + 1}`}
                      className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.01]"
                    />
                  </div>

                  <p className="mt-3 text-[11px] font-light uppercase tracking-[0.2em] text-white/50">
                    Final Proposal {String(i + 1).padStart(2, '0')}
                  </p>
                </button>
              </FadeIn>
            ))}

          </div>
        </div>
      </section>

      {/* PROJECT CLOSING */}
      <section className="bg-[#111111] text-white">
        <div className="mx-auto max-w-[1600px] px-6 py-28 text-center md:px-12 md:py-40">
          <FadeIn>
            <h2 className="font-serif text-4xl font-light leading-tight md:text-7xl">
              BEHIND THE DESK
            </h2>

            <p className="mt-6 text-sm font-light tracking-wide text-white/70 md:text-base">
              A workplace designed around people, not just productivity.
            </p>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
