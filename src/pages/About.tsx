import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import PhotoFrame from '@/components/PhotoFrame';
import Reveal from '@/components/Reveal';
import { landscape, photographer, portrait } from '@/lib/photos';
import { site } from '@/lib/site';

const specialisations = ['Fashion Photography', 'Editorial Photography', 'Portrait Photography', 'Lifestyle Photography', 'Creative Direction'];

const experience = [
  { year: '2020 — NOW', role: 'Independent Photographer', note: 'Fashion, editorial and portrait commissions across India and Europe.' },
  { year: '2017 — 2020', role: 'Senior Photographer, Studio Aperture', note: 'Led campaign shoots for fashion and lifestyle brands.' },
  { year: '2015 — 2017', role: "Photographer's Assistant", note: 'Learned the craft on set — lighting, styling and patience.' },
];

export default function About() {
  return (
    <main className="mx-auto max-w-[1600px] px-6 pb-28 pt-32 md:px-12 md:pt-44">
      {/* Introduction */}
      <section className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-5">
          <PhotoFrame photo={photographer} className="aspect-[2/3] w-full" priority />
          <p className="mt-4 text-[10px] tracking-wide2 text-smoke">
            {site.name.toUpperCase()} — {site.location.split('—')[0].trim().toUpperCase()}
          </p>
        </Reveal>

        <div className="flex flex-col justify-center md:col-span-6 md:col-start-7">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="eyebrow"
          >
            ABOUT
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-serif text-4xl leading-tight md:text-6xl"
          >
            I make photographs that breathe.
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mt-8 max-w-xl leading-relaxed text-smoke">
              I am {site.name}, a photographer based in Mumbai. For the past decade I have been
              chasing the same thing: the split second when a person forgets the camera exists.
              Fashion taught me composition, editorial taught me urgency, and portraiture taught me
              to wait.
            </p>
            <p className="mt-6 max-w-xl leading-relaxed text-smoke">
              My creative philosophy is simple — light first, styling second, everything else
              after. I would rather make one honest frame than a hundred adequate ones. Whether I
              am shooting a couture campaign or a stranger on a Tuesday afternoon, the intention is
              identical: dignity, restraint, and a little bit of magic.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Full-width image break */}
      <Reveal className="mt-24 md:mt-36">
        <PhotoFrame photo={landscape[1]} className="aspect-[3/2] w-full md:aspect-[21/9]" />
      </Reveal>

      {/* Specialisations */}
      <section className="mt-24 grid grid-cols-1 gap-12 md:mt-36 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <p className="eyebrow">SPECIALISATIONS</p>
          <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">
            What I photograph best.
          </h2>
        </Reveal>
        <div className="md:col-span-7 md:col-start-6">
          {specialisations.map((s, i) => (
            <Reveal key={s} delay={i * 0.05}>
              <div className="flex items-baseline gap-6 border-b border-line py-5">
                <span className="text-[10px] tracking-wide2 text-smoke">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="font-serif text-xl md:text-2xl">{s}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mt-24 grid grid-cols-1 gap-12 md:mt-36 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <p className="eyebrow">EXPERIENCE</p>
          <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">A decade behind the lens.</h2>
        </Reveal>
        <div className="md:col-span-7 md:col-start-6">
          {experience.map((e, i) => (
            <Reveal key={e.role} delay={i * 0.05}>
              <div className="border-b border-line py-6">
                <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                  <p className="font-serif text-xl">{e.role}</p>
                  <p className="text-[10px] tracking-wide2 text-smoke">{e.year}</p>
                </div>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-smoke">{e.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Location & availability */}
      <section className="mt-24 bg-wash md:mt-36">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 px-6 py-16 md:grid-cols-12 md:items-center md:px-12 md:py-24">
          <Reveal className="md:col-span-5">
            <p className="eyebrow">LOCATION &amp; AVAILABILITY</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">
              Based in Mumbai. Working everywhere.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-smoke">
              I take on a limited number of commissions each season to keep every project personal.
              Currently booking editorial and fashion work for the coming months, with travel
              welcomed and encouraged.
            </p>
          </Reveal>
          <Reveal className="md:col-span-6 md:col-start-7" delay={0.1}>
            <PhotoFrame photo={portrait[10]} className="aspect-[4/3] w-full" />
          </Reveal>
        </div>
      </section>

      {/* Instagram */}
      <Reveal className="mt-20 text-center md:mt-28">
        <a
          href={site.instagram}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-3 text-[11px] tracking-wide2"
        >
          FOLLOW ON INSTAGRAM — {site.instagramHandle.toUpperCase()}
          <ArrowUpRight size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </Reveal>
    </main>
  );
}
