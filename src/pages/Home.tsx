import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import PhotoFrame from '@/components/PhotoFrame';
import Reveal from '@/components/Reveal';
import { hero, landscape, photographer, portrait } from '@/lib/photos';
import { site } from '@/lib/site';

const featured = [
  {
    title: 'Silk & Shadow',
    category: 'FASHION PHOTOGRAPHY',
    cover: portrait[3],
    layout: 'col-span-12 aspect-[3/4] md:col-span-5',
    href: '/project/silk-and-shadow',
  },
  {
    title: 'Faces of the City',
    category: 'PORTRAIT PHOTOGRAPHY',
    cover: landscape[0],
    layout: 'col-span-12 aspect-[4/3] md:col-span-7 md:mt-24',
    href: '/project/faces-of-the-city',
  },
  {
    title: 'Golden Hour Diaries',
    category: 'LIFESTYLE PHOTOGRAPHY',
    cover: landscape[3],
    layout: 'col-span-12 aspect-[3/2] md:col-span-7',
    href: '/project/golden-hour-diaries',
  },
  {
    title: 'Monochrome Journals',
    category: 'PERSONAL WORK',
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
        <motion.img
          src={hero.url}
          alt={hero.alt}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/35" />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-[11px] tracking-wide3 text-white/80"
          >
            {site.tagline.toUpperCase()}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-serif text-5xl leading-[1.05] md:text-8xl"
          >
            {site.name.toUpperCase()}
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-3 text-white/70"
        >
          <span className="text-[10px] tracking-wide3">SCROLL TO EXPLORE</span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown size={16} strokeWidth={1.25} />
          </motion.span>
        </motion.div>
      </section>

      {/* Featured portfolio */}
      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
        <Reveal>
          <p className="eyebrow">FEATURED WORK</p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
            Stories told in light and shadow.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-14 md:mt-24 md:gap-x-8">
          {featured.map((item, i) => (
            <Reveal key={item.title} className={item.layout} delay={(i % 2) * 0.1}>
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
                <p className="text-[10px] tracking-wide2 text-smoke">{item.category}</p>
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
            <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>

      {/* About preview */}
      <section className="bg-wash">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 px-6 py-24 md:grid-cols-12 md:gap-8 md:px-12 md:py-36">
          <Reveal className="md:col-span-5">
            <PhotoFrame photo={photographer} className="aspect-[2/3] w-full" />
          </Reveal>

          <div className="flex flex-col justify-center md:col-span-6 md:col-start-7">
            <Reveal>
              <p className="eyebrow">ABOUT</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
                I photograph the quiet moments the world overlooks.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-xl leading-relaxed text-smoke">
                I am a photographer working between fashion, editorial and portraiture. My practice
                is built on patience — waiting for the gesture, the light and the silence to line
                up. Every commission is treated as a collaboration, every frame as part of a larger
                story.
              </p>
              <p className="mt-6 max-w-xl leading-relaxed text-smoke">
                Over the past decade my work has appeared in magazines, campaigns and private
                collections across three continents — always with the same intention: images that
                feel as considered as they are beautiful.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="mt-10">
              <Link
                to="/about"
                className="link-underline text-[11px] tracking-wide2 text-ink"
              >
                DISCOVER MORE
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Contact preview */}
      <section className="mx-auto max-w-[1600px] px-6 py-24 text-center md:px-12 md:py-40">
        <Reveal>
          <h2 className="mx-auto max-w-4xl font-serif text-4xl leading-tight md:text-7xl">
            Let&rsquo;s create something together.
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-col items-center gap-4 text-sm text-smoke md:flex-row md:justify-center md:gap-12">
            <a href={`mailto:${site.email}`} className="link-underline text-ink">
              {site.email}
            </a>
            <a href={site.instagram} target="_blank" rel="noreferrer" className="link-underline text-ink">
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
            <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
