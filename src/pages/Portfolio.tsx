import { Fragment, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { FadeIn, SectionLabel } from '@/components/Animations';
import { Link } from '@/router';
import { IMAGES, SPACES } from '@/data/content';
import { useLightbox } from '@/components/Lightbox';

function ProjectHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[620px] overflow-hidden bg-[#090909]">
      <video
        className="absolute inset-0 h-full w-full scale-105 object-cover"
        src="/btd-background.mp4"
        autoPlay muted loop playsInline preload="auto"
      />
      <div className="absolute inset-0 bg-[#090909]/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
      <div className="absolute inset-x-0 bottom-0 px-6 pb-16 text-white md:px-12 md:pb-24">
        <FadeIn>
          <img src="/btd-logo.png" alt="Behind The Desk BTD logo" className="mb-8 h-24 w-auto object-contain object-left md:h-32" />
          <p className="text-[11px] uppercase tracking-[0.3em] font-light text-white/65">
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
      <h2 className="mt-6 max-w-4xl font-serif text-4xl font-light leading-[1.15] md:text-6xl">{title}</h2>
      {intro && (
        <p className="mt-8 max-w-2xl text-base font-light leading-[1.9] text-white/70">{intro}</p>
      )}
    </FadeIn>
  );
}

function Gallery({
  images,
  captions,
  onOpen,
}: {
  images: string[];
  captions?: string[];
  onOpen: (i: number) => void;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2 md:gap-10">
      {images.map((src, i) => (
        <FadeIn
          key={src + i}
          delay={(i % 2) * 0.1}
          className={i % 3 === 0 ? 'md:col-span-2' : undefined}
        >
          <button onClick={() => onOpen(i)} className="group block w-full text-left">
            <div className={`img-zoom ${i % 3 === 0 ? 'aspect-[21/9]' : 'aspect-[4/3]'} overflow-hidden`}>
              <img src={src} alt={captions?.[i] ?? ''} className="h-full w-full object-cover" />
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

const FINAL_SPACES = [
  { title: 'Private Working Booths', detail: 'Enclosed settings for focused work and acoustic privacy.', image: SPACES[3].image },
  { title: 'Social Interaction Zone', detail: 'A relaxed setting for informal exchange and connection.', image: SPACES[5].image },
  { title: 'Concentration Zone', detail: 'A quieter work setting designed to support sustained focus.', image: SPACES[7].image },
  { title: 'Café', detail: 'A welcoming social anchor within the co-working environment.', image: SPACES[6].image },
  { title: 'Material & Book Gallery', detail: 'A curated resource space for material discovery and reference.', image: SPACES[11].image },
  { title: 'Meeting Room', detail: 'A dedicated place for team discussions and client conversations.', image: SPACES[4].image },
  { title: 'Model-Making Room', detail: 'A practical creative space for testing ideas and making physical models.', image: SPACES[8].image },
  { title: 'Waiting Lounge & Reception', detail: 'A calm arrival sequence that welcomes visitors into the building.', image: SPACES[0].image },
];


function FinalSpatialSlideshow() {
  const [active, setActive] = useState(0);
  const current = FINAL_SPACES[active];
  const imageFirst = active % 2 === 1;

  const next = () => setActive((v) => (v + 1) % FINAL_SPACES.length);
  const previous = () =>
    setActive((v) => (v - 1 + FINAL_SPACES.length) % FINAL_SPACES.length);

  return (
    <div className="border border-white/10 bg-[#111111]">

      <div className="grid grid-cols-1 md:grid-cols-2">

        {/* CONTEXT */}
        <div className={`flex min-h-[350px] items-center p-8 md:p-12 ${
          imageFirst ? 'md:order-2' : 'md:order-1'
        }`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#C8102E]">
                Final Spatial Design — {String(active + 1).padStart(2, '0')}
              </p>

              <h3 className="mt-6 font-serif text-3xl font-light leading-tight text-white md:text-5xl">
                {current.title}
              </h3>

              <p className="mt-6 max-w-lg text-sm font-light leading-[1.9] text-white/65">
                {current.detail}
              </p>

              <div className="mt-8 h-px w-16 bg-[#C8102E]" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* IMAGE */}
        <div className={`relative aspect-[4/3] overflow-hidden bg-[#090909] md:aspect-auto md:min-h-[480px] ${
          imageFirst ? 'md:order-1' : 'md:order-2'
        }`}>
          <AnimatePresence mode="wait">
            <motion.img
              key={current.image}
              src={current.image}
              alt={current.title}
              className="absolute inset-0 h-full w-full object-cover"
              initial={{ opacity: 0, scale: 1.025 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55 }}
            />
          </AnimatePresence>
        </div>

      </div>

      {/* SLIDESHOW CONTROLS */}
      <div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/10 px-6 py-5 md:px-10">
        <p className="text-[10px] tracking-[0.25em] text-white/50">
          SPACE {String(active + 1).padStart(2, '0')} / {String(FINAL_SPACES.length).padStart(2, '0')}
        </p>

        <div className="flex items-center gap-2">
          <button
            onClick={previous}
            aria-label="Previous space"
            className="grid h-10 w-10 place-items-center border border-white/30 text-white hover:bg-[#C8102E]"
          >
            ←
          </button>
          <button
            onClick={next}
            aria-label="Next space"
            className="grid h-10 w-10 place-items-center border border-white/30 text-white hover:bg-[#C8102E]"
          >
            →
          </button>
        </div>

        <div className="flex gap-2">
          {FINAL_SPACES.map((space, i) => (
            <button
              key={space.title}
              onClick={() => setActive(i)}
              aria-label={`Show ${space.title}`}
              className={`h-1.5 transition-all ${
                active === i ? 'w-9 bg-[#C8102E]' : 'w-4 bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>

    </div>
  );
}


const CAPTIONS = {
  history: [
    'Original façade — red brickwork and stone detailing',
    'Arched engine entrances',
    'Decorative architectural features',
    'Exterior elevation study',
    'Street elevation',
    'Arched window detail',
  ],
  site: [
    'Site location map',
    'Site analysis — surrounding context',
    'Building analysis',
    'Daylight study',
  ],
  development: [
    'Bubble diagrams',
    'Spatial planning studies',
    'Zoning diagrams',
    'Concept sketches',
  ],
  terraform: [
    'Terraced landscape references',
    'Concept sketches',
    'Physical test models',
    'Furniture development',
  ],
};

function TechnicalDesignSlideshow() {
  const [active, setActive] = useState(0);

  const details = [
    {
      title: 'General Arrangement Plan',
      text: 'The overall spatial organisation of the proposed workplace, showing functional zones, circulation routes and the relationship between different areas.',
    },
    {
      title: 'Furniture Layout Plan',
      text: 'The furniture arrangement demonstrates the positioning of workstations, private booths, collaborative spaces and shared facilities.',
    },
    {
      title: 'Interior Elevations',
      text: 'Interior elevations communicate the proposed finishes, furniture details, storage elements and architectural features.',
    },
    {
      title: 'Sectional Drawings',
      text: 'Sectional drawings illustrate spatial heights, ceiling treatments and the relationship between the existing building structure and proposed interiors.',
    },
    {
      title: 'Lighting Layout',
      text: 'The lighting layout identifies ambient, task and accent lighting to support visual comfort and different workplace activities.',
    },
  ];

  const total = IMAGES.technical.length;
  const current = details[active % details.length];
  const imageFirst = active % 2 === 1;

  const next = () => setActive((v) => (v + 1) % total);
  const previous = () => setActive((v) => (v - 1 + total) % total);

  if (total === 0) return null;

  return (
    <div className="border border-white/10 bg-[#111111]">
      <div className="grid grid-cols-1 md:grid-cols-2">

        {/* CONTEXT */}
        <div className={`flex min-h-[350px] items-center p-8 md:p-12 ${
          imageFirst ? 'md:order-2' : 'md:order-1'
        }`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#C8102E]">
                Technical Drawing — {String(active + 1).padStart(2, '0')}
              </p>

              <h3 className="mt-6 font-serif text-3xl font-light leading-tight md:text-5xl">
                {current.title}
              </h3>

              <p className="mt-6 max-w-lg text-sm font-light leading-[1.9] text-white/65">
                {current.text}
              </p>

              <div className="mt-8 h-px w-16 bg-[#C8102E]" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* IMAGE */}
        <div className={`relative aspect-[4/3] overflow-hidden bg-[#090909] md:aspect-auto md:min-h-[480px] ${
          imageFirst ? 'md:order-1' : 'md:order-2'
        }`}>
          <AnimatePresence mode="wait">
            <motion.img
              key={IMAGES.technical[active]}
              src={IMAGES.technical[active]}
              alt={current.title}
              className="absolute inset-0 h-full w-full object-contain"
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            />
          </AnimatePresence>
        </div>

      </div>

      {/* SLIDESHOW CONTROLS */}
      <div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/10 px-6 py-5 md:px-10">
        <p className="text-[10px] tracking-[0.25em] text-white/50">
          DRAWING {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </p>

        <div className="flex items-center gap-2">
          <button
            onClick={previous}
            aria-label="Previous drawing"
            className="grid h-10 w-10 place-items-center border border-white/30 text-white hover:bg-[#C8102E]"
          >
            ←
          </button>
          <button
            onClick={next}
            aria-label="Next drawing"
            className="grid h-10 w-10 place-items-center border border-white/30 text-white hover:bg-[#C8102E]"
          >
            →
          </button>
        </div>

        <div className="flex gap-2">
          {IMAGES.technical.map((src, i) => (
            <button
              key={src + i}
              onClick={() => setActive(i)}
              aria-label={`Show drawing ${i + 1}`}
              className={`h-1.5 transition-all ${
                active === i ? 'w-9 bg-[#C8102E]' : 'w-4 bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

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

      {/* 01 — Introduction */}
      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          {/* LEFT — PROJECT CONTENT */}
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
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-white/40">{label}</dt>
                  <dd className="mt-2 text-sm font-light">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* RIGHT — IMAGE */}
          <FadeIn delay={0.2}>
            <div className="h-[350px] overflow-hidden md:h-[520px]">
              <img
                src="/section-01-old-fire-station.png"
                alt="Old Fire Station Coventry architectural collage"
                className="h-full w-full object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 02 — Building History */}
      <section className="border-t border-white/10 bg-[#111111] text-white">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
          <SectionHeading
            number="02"
            title="BUILDING HISTORY."
            intro="The Old Fire Station was constructed in 1902 and extended in 1934. It served as Coventry's main fire brigade headquarters until 1976. Its architectural character includes red brickwork, stone detailing, decorative features and arched engine entrances."
          />
          <Gallery images={IMAGES.history} captions={CAPTIONS.history} onOpen={(i) => open(IMAGES.history, i)} />
        </div>
      </section>

      {/* 03 — Site Analysis */}
      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
        <SectionHeading number="03" title="SITE ANALYSIS." intro="Understanding the building, its context, its light and its constraints before a single line of design." />
        <Gallery images={IMAGES.siteAnalysis} captions={CAPTIONS.site} onOpen={(i) => open(IMAGES.siteAnalysis, i)} />
      </section>

      {/* 04 — Design Development */}
      <section className="border-t border-white/10 bg-[#111111] text-white">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
          <SectionHeading number="04" title="DESIGN DEVELOPMENT." intro="From bubble diagrams and zoning studies to spatial planning and design sketches — the process of giving the brief a shape." />
          <Gallery images={IMAGES.designDevelopment} captions={CAPTIONS.development} onOpen={(i) => open(IMAGES.designDevelopment, i)} />
        </div>
      </section>

      {/* 05 — TerraForm */}
      <section className="bg-[#111111] text-white">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
          <FadeIn className="mb-14 md:mb-20">
            <SectionLabel>Section 05 — Concept</SectionLabel>
            <h2 className="mt-6 font-serif text-4xl font-light leading-[1.15] md:text-7xl">
              TERRAFORM — <span className="italic text-[#C8102E]">A LANDSCAPE OF LAYERS.</span>
            </h2>
            <p className="mt-8 max-w-2xl text-base font-light leading-[1.9] text-white/70">
              The design concept, TerraForm — A Landscape of Layers, is inspired by the layered formations and
              stepped arrangements found in terraced landscapes. These natural layers are translated into the
              interior through stepped seating, layered shelving, modular workstations and integrated display
              features.
            </p>
          </FadeIn>
          <div className="grid gap-6 md:grid-cols-2 md:gap-10">
            {IMAGES.terraform.map((src, i) => (
              <FadeIn key={src} delay={(i % 2) * 0.1} className={i === 0 ? 'md:col-span-2' : undefined}>
                <button onClick={() => open(IMAGES.terraform, i)} className="group block w-full text-left">
                  <div className={`img-zoom ${i === 0 ? 'aspect-[21/9]' : 'aspect-[4/3]'} overflow-hidden`}>
                    <img src={src} alt={CAPTIONS.terraform[i]} className="h-full w-full object-cover" />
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

      {/* 06 — Final Spatial Design */}
      <section className="bg-[#090909] px-6 py-24 text-white md:px-12 md:py-36">
        <div className="mx-auto max-w-[1600px]">
          <FadeIn className="mb-12 md:mb-16">
            <SectionLabel>Section 06 — Final Proposal</SectionLabel>
            <h2 className="mt-6 max-w-4xl font-serif text-4xl font-light leading-[1.15] md:text-6xl">FINAL SPATIAL DESIGN.</h2>
            <p className="mt-7 max-w-2xl text-sm font-light leading-[1.9] text-white/65 md:text-base">A continuous visual walkthrough of the proposed interiors. Move through each space using the controls while the presentation, image and design context transition together.</p>
          </FadeIn>
          <FadeIn><FinalSpatialSlideshow /></FadeIn>
        </div>
      </section>

      {/* 07 — Material Palette */}
      <section className="border-t border-white/10 bg-[#111111] text-white">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
          <SectionHeading number="07" title="MATERIAL PALETTE." intro="A restrained family of materials — warm, tactile and honest to the building's character." />
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 md:gap-10">
            {IMAGES.materials.map((m, i) => (
              <FadeIn key={m.label} delay={(i % 3) * 0.1}>
                <button onClick={() => open(IMAGES.materials.map((x) => x.image), i)} className="group block w-full text-left">
                  <div className="img-zoom aspect-square overflow-hidden">
                    <img src={m.image} alt={m.label} className="h-full w-full object-cover" />
                  </div>
                  <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-white/60">{m.label}</p>
                </button>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 08 — Lighting Strategy */}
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
              text: 'Discreet grape-red accent lighting marks thresholds and display features, echoing the building’s fire-station heritage and adding depth after dark.',
            },
          ].map((item, i) => (
            <FadeIn key={item.temp} delay={i * 0.12}>
              <div className="border-t border-white/15 pt-8">
                <span className="font-serif text-3xl font-light text-[#C8102E]">{item.temp}</span>
                <h3 className="mt-4 text-sm uppercase tracking-[0.3em] font-light">{item.title}</h3>
                <p className="mt-4 text-sm font-light leading-[1.8] text-white/60">{item.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* 09 — Technical Design */}
<section className="border-t border-white/10 bg-[#111111] text-white">
  <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
    <SectionHeading
      number="09"
      title="TECHNICAL DESIGN."
      intro="A closer look at the technical drawings that translate the design proposal into a functional interior."
    />
    <FadeIn>
      <TechnicalDesignSlideshow />
    </FadeIn>
  </div>
</section>

      {/* 10 — Final Gallery */}
      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
        <SectionHeading number="10" title="FINAL GALLERY." />
        <div className="grid gap-6 md:grid-cols-12 md:gap-10">
          {SPACES.slice(0, 8).map((space, i) => (
            <FadeIn
              key={space.name}
              delay={(i % 3) * 0.08}
              className={i % 4 === 0 ? 'md:col-span-7' : i % 4 === 1 ? 'md:col-span-5' : 'md:col-span-12'}
            >
              <button onClick={() => open(SPACES.slice(0, 8).map((s) => s.image), i)} className="group block w-full">
                <div
                  className={`img-zoom overflow-hidden ${
                    i % 4 === 0 ? 'aspect-[4/3]' : i % 4 === 1 ? 'aspect-[4/3]' : 'aspect-[21/9]'
                  }`}
                >
                  <img src={space.image} alt={space.name} className="h-full w-full object-cover" />
                </div>
              </button>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="bg-[#111111] text-white">
        <div className="mx-auto max-w-[1600px] px-6 py-28 text-center md:px-12 md:py-40">
          <FadeIn>
            <h2 className="font-serif text-4xl font-light leading-tight md:text-7xl">BEHIND THE DESK</h2>
            <p className="mt-6 text-sm font-light tracking-wide text-white/70 md:text-base">
              A workplace designed around people, not just productivity.
            </p>

          </FadeIn>
        </div>
      </section>
    </main>
  );
}
