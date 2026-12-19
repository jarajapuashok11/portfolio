import { Fragment, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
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
    <section ref={ref} className="relative h-[100vh] overflow-hidden bg-charcoal">
      <motion.img
        src={SPACES[0].image}
        alt="Behind The Desk — reception render"
        style={{ y: imgY, scale: 1.12 }}
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="absolute inset-0 bg-charcoal/40" />
      <div className="absolute inset-x-0 bottom-0 px-6 pb-16 text-cream md:px-12 md:pb-24">
        <FadeIn>
          <p className="text-[11px] uppercase tracking-[0.3em] font-light text-cream/70">
            Old Fire Station, Hales Street, Coventry, CV1 1JA — 302 sqm — 2026
          </p>
          <h1 className="mt-6 max-w-5xl font-serif text-5xl font-light leading-[1.05] md:text-8xl">
            BEHIND THE DESK
          </h1>
          <p className="mt-6 max-w-xl text-sm font-light leading-relaxed text-cream/85 md:text-base">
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
        <p className="mt-8 max-w-2xl text-base font-light leading-[1.9] text-charcoal/70">{intro}</p>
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
              <p className="mt-3 text-[11px] font-light uppercase tracking-[0.2em] text-charcoal/50">
                {captions[i]}
              </p>
            )}
          </button>
        </FadeIn>
      ))}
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

export default function Project() {
  const [lightboxSet, setLightboxSet] = useState<string[]>([]);
  const lightbox = useLightbox(lightboxSet);
  const open = (images: string[], index = 0) => {
    setLightboxSet(images);
    lightbox.openAt(index);
  };

  return (
    <main>
      {lightbox.element}
      <ProjectHero />

      {/* 01 — Introduction */}
      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
        <SectionHeading
          number="01"
          title="PROJECT INTRODUCTION."
          intro="Behind The Desk represents the idea that a workplace is more than desks, screens and daily tasks. It explores the people, emotions, experiences and wellbeing behind professional life. The design intent is to transform the historic Old Fire Station into a contemporary workplace that supports focus, collaboration, creativity and restoration — primarily for architects, interior designers, creative professionals, freelancers, start-ups and small teams."
        />
        <FadeIn>
          <button onClick={() => open([SPACES[12].image])} className="block w-full">
            <div className="img-zoom aspect-[21/9] overflow-hidden">
              <img
                src={SPACES[12].image}
                alt="Final interior render — workstations"
                className="h-full w-full object-cover"
              />
            </div>
          </button>
        </FadeIn>
        <FadeIn delay={0.15}>
          <dl className="mt-12 grid grid-cols-2 gap-8 border-t border-charcoal/10 pt-10 md:grid-cols-4">
            {[
              ['Location', 'Old Fire Station, Coventry, UK'],
              ['Area', '302 sqm'],
              ['Year', '2026'],
              ['Type', 'Co-working / Adaptive Reuse'],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-[11px] uppercase tracking-[0.25em] text-charcoal/40 font-light">{label}</dt>
                <dd className="mt-3 text-sm font-light leading-relaxed">{value}</dd>
              </div>
            ))}
          </dl>
        </FadeIn>
      </section>

      {/* 02 — Building History */}
      <section className="border-t border-charcoal/10 bg-white">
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
      <section className="border-t border-charcoal/10 bg-white">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
          <SectionHeading number="04" title="DESIGN DEVELOPMENT." intro="From bubble diagrams and zoning studies to spatial planning and design sketches — the process of giving the brief a shape." />
          <Gallery images={IMAGES.designDevelopment} captions={CAPTIONS.development} onOpen={(i) => open(IMAGES.designDevelopment, i)} />
        </div>
      </section>

      {/* 05 — TerraForm */}
      <section className="bg-charcoal text-cream">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
          <FadeIn className="mb-14 md:mb-20">
            <SectionLabel>Section 05 — Concept</SectionLabel>
            <h2 className="mt-6 font-serif text-4xl font-light leading-[1.15] md:text-7xl">
              TERRAFORM — <span className="italic text-burgundy-light">A LANDSCAPE OF LAYERS.</span>
            </h2>
            <p className="mt-8 max-w-2xl text-base font-light leading-[1.9] text-cream/70">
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
                  <p className="mt-3 text-[11px] font-light uppercase tracking-[0.2em] text-cream/50">
                    {CAPTIONS.terraform[i]}
                  </p>
                </button>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — Final Spatial Design */}
      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
        <SectionHeading
          number="06"
          title="FINAL SPATIAL DESIGN."
          intro="The proposed spaces, presented as a visual sequence — from arrival to creation."
        />
        <div className="space-y-24 md:space-y-40">
          {SPACES.map((space, i) => (
            <Fragment key={space.name}>
              <FadeIn>
                <div className={`grid items-center gap-8 md:grid-cols-12 md:gap-16`}>
                  <button
                    onClick={() => open([space.image])}
                    className={`group block text-left ${space.aspect === 'portrait' ? 'md:col-span-5' : 'md:col-span-7'} ${i % 2 === 1 ? 'md:order-2' : ''}`}
                  >
                    <div
                      className={`img-zoom overflow-hidden ${space.aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-[16/10]'}`}
                    >
                      <img src={space.image} alt={space.name} className="h-full w-full object-cover" />
                    </div>
                  </button>
                  <div className={space.aspect === 'portrait' ? 'md:col-span-7' : 'md:col-span-5'}>
                    <p className="font-serif text-lg italic text-burgundy">
                      {String(i + 1).padStart(2, '0')}
                    </p>
                    <h3 className="mt-3 font-serif text-3xl font-light md:text-5xl">{space.name}</h3>
                    <p className="mt-5 max-w-md text-sm font-light leading-[1.8] text-charcoal/60">
                      {space.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            </Fragment>
          ))}
        </div>
      </section>

      {/* 07 — Material Palette */}
      <section className="border-t border-charcoal/10 bg-white">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
          <SectionHeading number="07" title="MATERIAL PALETTE." intro="A restrained family of materials — warm, tactile and honest to the building's character." />
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 md:gap-10">
            {IMAGES.materials.map((m, i) => (
              <FadeIn key={m.label} delay={(i % 3) * 0.1}>
                <button onClick={() => open(IMAGES.materials.map((x) => x.image), i)} className="group block w-full text-left">
                  <div className="img-zoom aspect-square overflow-hidden">
                    <img src={m.image} alt={m.label} className="h-full w-full object-cover" />
                  </div>
                  <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-charcoal/60">{m.label}</p>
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
              <div className="border-t border-charcoal/15 pt-8">
                <span className="font-serif text-3xl font-light text-burgundy">{item.temp}</span>
                <h3 className="mt-4 text-sm uppercase tracking-[0.3em] font-light">{item.title}</h3>
                <p className="mt-4 text-sm font-light leading-[1.8] text-charcoal/60">{item.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* 09 — Technical Design */}
      <section className="border-t border-charcoal/10 bg-white">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
          <SectionHeading number="09" title="TECHNICAL DESIGN." intro="General arrangement plans, furniture layouts, elevations, sections and lighting layouts. Click any drawing to view it at full size." />
          <div className="grid gap-6 md:grid-cols-2 md:gap-10">
            {IMAGES.technical.map((src, i) => (
              <FadeIn key={src + i} delay={(i % 2) * 0.1} className={i === 0 ? 'md:col-span-2' : undefined}>
                <button onClick={() => open(IMAGES.technical, i)} className="group block w-full text-left">
                  <div className={`img-zoom ${i === 0 ? 'aspect-[21/9]' : 'aspect-[4/3]'} overflow-hidden`}>
                    <img src={src} alt="Technical drawing" className="h-full w-full object-cover" />
                  </div>
                </button>
              </FadeIn>
            ))}
          </div>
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

      <section className="bg-charcoal text-cream">
        <div className="mx-auto max-w-[1600px] px-6 py-28 text-center md:px-12 md:py-40">
          <FadeIn>
            <h2 className="font-serif text-4xl font-light leading-tight md:text-7xl">BEHIND THE DESK</h2>
            <p className="mt-6 text-sm font-light tracking-wide text-cream/70 md:text-base">
              A workplace designed around people, not just productivity.
            </p>
            <Link
              to="/work"
              className="link-underline mt-12 inline-block text-[11px] uppercase tracking-[0.25em] text-burgundy-light"
            >
              Back to all projects
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
