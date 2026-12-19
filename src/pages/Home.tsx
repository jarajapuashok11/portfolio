
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PhotoFrame from '@/components/PhotoFrame';
import Reveal from '@/components/Reveal';
import { hero, landscape, portrait } from '@/lib/photos';
import { site } from '@/lib/site';

const featured = [
  {
    title: 'Workplace Design',
    category: 'WORKPLACE',
    cover: landscape[0],
    layout: 'col-span-12 aspect-[4/3] md:col-span-5',
    href: '/portfolio',
  },
  {
    title: 'Hospitality Spaces',
    category: 'HOSPITALITY',
    cover: landscape[1],
    layout: 'col-span-12 aspect-[4/3] md:col-span-7 md:mt-24',
    href: '/portfolio',
  },
  {
    title: 'Interior Exploration',
    category: 'INTERIOR DESIGN',
    cover: landscape[2],
    layout: 'col-span-12 aspect-[4/3] md:col-span-7',
    href: '/portfolio',
  },
  {
    title: 'Residential Interiors',
    category: 'RESIDENTIAL',
    cover: portrait[0],
    layout: 'col-span-12 aspect-[4/3] md:col-span-5 md:mt-24',
    href: '/portfolio',
  },
];

// Replace these filenames with your own presentation images.
const galleryImages = [
  {
    src: '/images/workplace.jpg',
    alt: 'Contemporary workplace interior',
  },
  {
    src: '/images/wellness.jpg',
    alt: 'Wellness and relaxation interior',
  },
  {
    src: '/images/hospitality.jpg',
    alt: 'Hospitality interior design',
  },
  {
    src: '/images/materials.jpg',
    alt: 'Interior material palette',
  },
  {
    src: '/images/residential.jpg',
    alt: 'Residential interior design',
  },
  {
    src: '/images/lighting.jpg',
    alt: 'Architectural lighting detail',
  },
];

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative h-svh min-h-[560px] w-full overflow-hidden bg-[#090909]">
        <img
          src={hero.url}
          alt={hero.alt}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/25" />

        <div className="absolute left-6 top-[calc(58%-5cm)] -translate-y-1/2 text-white md:left-24">
          <p className="mb-7 text-xs tracking-[0.25em] text-white/70">
            INTERIOR DESIGN PORTFOLIO
          </p>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="font-serif text-3xl leading-tight md:text-5xl lg:text-4xl"
          >
            Interior
            <span className="mx-3 text-2xl md:text-4xl">·</span>
            <span className="text-[#C8102E]">Workplace</span>
            <span className="mx-3 text-2xl md:text-4xl">·</span>
            Hospitality
          </motion.h1>
        </div>

        <div className="absolute bottom-10 left-6 text-white md:bottom-12 md:left-24">
          <p className="text-lg tracking-[0.3em]">
            ESHWAR GOSANGI
          </p>
          <p className="mt-2 text-sm tracking-[0.25em] text-[#C8102E]">
            INTERIOR DESIGNER
          </p>
        </div>

        <Link
          to="/portfolio"
          className="absolute bottom-12 right-6 flex items-center gap-4 border-b border-white pb-2 text-xs tracking-[0.2em] text-white md:right-24"
        >
          EXPLORE PROJECTS <span className="text-lg">↓</span>
        </Link>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
        <Reveal>
          <p className="eyebrow">FEATURED WORK</p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
            Spaces shaped by people and purpose.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-14 md:mt-24 md:gap-x-8">
          {featured.map((item, i) => (
            <Reveal
              key={item.title}
              className={item.layout}
              delay={(i % 2) * 0.1}
            >
              <PhotoFrame
                photo={item.cover}
                caption={item.title}
                category={item.category}
                href={item.href}
                className="h-full w-full"
                priority={i === 0}
              />

              <div className="mt-4 flex items-baseline justify-between">
                <p className="font-serif text-lg">{item.title}</p>
                <p className="text-sm text-smoke">{item.category}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 flex justify-center">
          <Link
            to="/portfolio"
            className="group flex items-center gap-3 border border-ink px-8 py-4 text-[11px] tracking-wide2 transition-colors duration-300 hover:bg-ink hover:text-white"
          >
            VIEW FULL PORTFOLIO
            <ArrowRight size={14} />
          </Link>
        </Reveal>
      </section>

      {/* SELECTED WORK SECTION */}
      <section className="overflow-hidden bg-[#090909] py-20 text-white md:py-28">

        <div className="mx-auto max-w-[1600px] px-6 md:px-12">

          {/* Heading */}
          <Reveal>
            <div className="mb-8 flex items-center gap-6">
              <span className="h-[2px] w-14 bg-[#C8102E]" />
              <p className="text-[11px] tracking-[0.4em] text-white/80">
                SELECTED WORK
              </p>
            </div>

            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <h2 className="max-w-5xl font-serif text-4xl leading-[1.15] md:text-6xl lg:text-7xl">
                A collection of spaces,
                <br />
                ideas and{' '}
                <span className="italic text-[#C8102E]">
                  explorations.
                </span>
              </h2>

              <Link
                to="/portfolio"
                className="mb-2 flex shrink-0 items-center gap-4 border-b border-[#C8102E] pb-3 text-xs tracking-[0.25em] transition-colors hover:text-[#C8102E]"
              >
                VIEW ALL WORK <span className="text-xl">→</span>
              </Link>
            </div>
          </Reveal>

          {/* Video - wide but not full screen */}
          <Reveal delay={0.2}>
            <div className="mx-auto mt-16 w-full max-w-[1350px] overflow-hidden bg-[#171717] md:mt-20">
              <video
                className="aspect-video max-h-[440px] w-full object-cover"
                src="/portfolio-reel.mp4"
                poster="/video-poster.jpg"
                controls
                muted
                loop
                playsInline
              />
            </div>
          </Reveal>

        </div>

        {/* Slowly Moving Image Gallery */}
        <div className="mt-16 overflow-hidden border-y border-white/10 py-8 md:mt-20 md:py-10">

          <motion.div
            className="flex w-max gap-5"
            animate={{ x: ['0px', '-50%'] }}
            transition={{
              duration: 75,
              ease: 'linear',
              repeat: Infinity,
              repeatType: 'loop',
            }}
          >
            {[...galleryImages, ...galleryImages].map((photo, index) => (
              <div
                key={`${photo.src}-${index}`}
                className="h-[200px] w-[270px] shrink-0 overflow-hidden md:h-[280px] md:w-[390px]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            ))}
          </motion.div>

        </div>

      </section>

      {/* CONTACT SECTION */}
      <section className="mx-auto max-w-[1600px] px-6 py-24 text-center md:px-12 md:py-40">
        <Reveal>
          <h2 className="mx-auto max-w-4xl font-serif text-4xl leading-tight md:text-7xl">
            Let&rsquo;s create something meaningful.
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-col items-center gap-4 text-sm text-smoke md:flex-row md:justify-center md:gap-12">
            <a href={`mailto:${site.email}`} className="link-underline text-ink">
              {site.email}
            </a>

            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="link-underline text-ink"
            >
              {site.instagramHandle}
            </a>

            <p>{site.location}</p>
          </div>
        </Reveal>

        <Reveal delay={0.25} className="mt-12 flex justify-center">
          <Link
            to="/contact"
            className="group flex items-center gap-3 bg-ink px-10 py-4 text-[11px] tracking-wide2 text-white transition-opacity duration-300 hover:opacity-85"
          >
            GET IN TOUCH
            <ArrowRight size={14} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
