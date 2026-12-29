
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PhotoFrame from '@/components/PhotoFrame';
import Reveal from '@/components/Reveal';
import { hero, landscape, photographer, portrait } from '@/lib/photos';
import { site } from '@/lib/site';

const featured = [
  {
    title: 'Silk & Shadow',
    category: 'INTERIOR DESIGN',
    cover: portrait[3],
    layout: 'col-span-12 aspect-[3/4] md:col-span-5',
    href: '/project/silk-and-shadow',
  },
  {
    title: 'Faces of the City',
    category: 'WORKPLACE DESIGN',
    cover: landscape[0],
    layout: 'col-span-12 aspect-[4/3] md:col-span-7 md:mt-24',
    href: '/project/faces-of-the-city',
  },
  {
    title: 'Golden Hour Diaries',
    category: 'HOSPITALITY DESIGN',
    cover: landscape[3],
    layout: 'col-span-12 aspect-[3/2] md:col-span-7',
    href: '/project/golden-hour-diaries',
  },
  {
    title: 'Monochrome Journals',
    category: 'RESIDENTIAL DESIGN',
    cover: portrait[9],
    layout: 'col-span-12 aspect-[3/4] md:col-span-5 md:mt-24',
    href: '/project/monochrome-journals',
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-svh min-h-[560px] w-full overflow-hidden bg-ink">

        {/* Background image with translucent grey shade */}
        <div className="absolute inset-0">
          <img
            src="/hero.png"
            alt="Interior design portfolio background"
            className="h-full w-full object-cover"
          />

          {/* Grey glass-style shade across the entire image */}
          <div className="absolute inset-0 bg-slate-400/25 backdrop-blur-[1px]" />

          {/* Subtle gradient to improve foreground text visibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
        </div>

        {/* Main heading */}
        <div className="absolute left-6 top-[calc(58%-4cm)] -translate-y-1/2 text-white md:left-24">
          <p className="mb-7 text-xs tracking-[0.25em] text-white/80">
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

        {/* Name - bottom left */}
        <div className="absolute bottom-10 left-6 text-white md:bottom-12 md:left-24">
          <p className="text-lg tracking-[0.3em]">
            ESHWAR GOSANGI
          </p>
          <p className="mt-2 text-sm tracking-[0.25em] text-[#c9ad8c]">
            INTERIOR DESIGNER
          </p>
        </div>

        {/* Explore projects - bottom right */}
        <Link
          to="/portfolio"
          className="absolute bottom-12 right-6 flex items-center gap-4 border-b border-white pb-2 text-xs tracking-[0.2em] text-white md:right-24"
        >
          EXPLORE PROJECTS
          <span className="text-lg">↓</span>
        </Link>
      </section>

      {/* Introduction Section */}
      <section className="relative overflow-hidden bg-[#090909] px-6 py-24 text-white md:px-12 md:py-32">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-14 md:grid-cols-12 md:gap-10">

          {/* Left side - Text */}
          <div className="relative z-10 md:col-span-7">

            {/* Section label */}
            <Reveal>
              <div className="mb-12 flex items-center gap-6">
                <span className="h-[2px] w-16 bg-[#C8102E]" />
                <p className="font-serif text-xs tracking-[0.4em] text-white/80">
                  INTRODUCTION
                </p>
              </div>
            </Reveal>

            {/* Main heading */}
            <Reveal delay={0.1}>
              <h2 className="font-serif text-5xl font-normal leading-[1.08] tracking-tight md:text-6xl lg:text-7xl">
                Designing
                <br />
                Beyond the
                <br />
                <span className="text-[#C8102E]">Ordinary.</span>
              </h2>
            </Reveal>

            {/* Description */}
            <Reveal delay={0.2}>
              <div className="mt-12 max-w-2xl border-l-2 border-[#C8102E] pl-6 md:pl-8">
                <div className="space-y-6 font-serif text-base leading-[1.9] text-white/80 md:text-lg">
                  <p>
                    I am Eshwar Gosangi, an MA Interior Design graduate with an
                    interest in creating thoughtful, functional and experience-led
                    interior environments. My design approach explores the
                    relationship between people, architecture, materials and
                    spatial experience.
                  </p>

                  <p>
                    My work focuses on adaptive reuse, workplace environments,
                    wellbeing, material exploration and contemporary interior design.
                  </p>
                </div>
              </div>
            </Reveal>

          </div>

          {/* Right side - Interior Image */}
          <Reveal delay={0.2} className="relative md:col-span-5">
            <div className="relative">
              <img
                src="images/introduction-01.png"
                alt="Interior design architectural composition"
                className="h-[500px] w-full object-cover md:h-[650px]"
              />
              <div className="pointer-events-none absolute inset-0 border border-white/10" />
            </div>
          </Reveal>

        </div>
      </section>

      {/* Selected Work Section */}
      <section className="overflow-hidden bg-[#090909] py-20 text-white md:py-28">

        <div className="mx-auto max-w-[1600px] px-6 md:px-12">

          {/* Section heading */}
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
                ideas and <span className="italic text-[#C8102E]">explorations.</span>
              </h2>

              <Link
                to="/portfolio"
                className="mb-2 flex shrink-0 items-center gap-4 border-b border-[#C8102E] pb-3 text-xs tracking-[0.25em] transition-colors hover:text-[#C8102E]"
              >
                VIEW ALL WORK <span className="text-xl">→</span>
              </Link>
            </div>
          </Reveal>

          {/* Main video */}
          <Reveal delay={0.2}>
            <div className="mx-auto mt-12 w-full max-w-[750px] overflow-hidden bg-[#171717] md:mt-16">
              <video
                className="block aspect-video h-auto w-full object-cover"
                src="/btd-background.mp4"
                muted
                loop
                playsInline
                controls
                poster="/video-poster.jpg"
              />
            </div>
          </Reveal>

        </div>

        {/* Moving image gallery */}
        <div className="mt-12 overflow-hidden border-y border-white/10 bg-[#090909] py-6 md:mt-16 md:py-8">

          <motion.div
            className="flex w-max gap-4"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              duration: 75,
              ease: 'linear',
              repeat: Infinity,
            }}
          >

            {[...landscape, ...portrait, ...landscape, ...portrait].map(
              (photo, index) => (
                <div
                  key={index}
                  className="h-[170px] w-[230px] shrink-0 overflow-hidden md:h-[240px] md:w-[340px]"
                >
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              )
            )}

          </motion.div>

        </div>
      </section>

      {/* Contact preview */}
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
            <ArrowRight
              size={14}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
