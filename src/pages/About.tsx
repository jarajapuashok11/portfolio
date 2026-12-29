
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import PhotoFrame from '@/components/PhotoFrame';
import Reveal from '@/components/Reveal';
import { p } from '@/lib/photos';
import { site } from '@/lib/site';

// Images with the least overlap elsewhere on the site: development-03 is not
// shown in any portfolio section, technical-11 only in the technical slideshow.
const aboutPortrait = p(2001, '/development-03.png', 'Spatial planning and design development study');
const aboutFeature = p(2002, '/technical-11.png', 'Technical drawing — Behind The Desk, Old Fire Station');

const experience = [
  {
    year: 'DEC 2024 — MAY 2025',
    role: 'Junior Interior Designer',
    company: 'IM Constructions — India',
    note: 'Worked on residential and commercial interior projects, contributing to client discussions, site coordination, technical drawings and 3D visualisations in collaboration with Triquetra Architects.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function About() {
  return (
    <main className="min-h-screen bg-[#090909] text-white mx-auto max-w-[1600px] px-6 pb-28 pt-32 md:px-12 md:pt-44">

      {/* INTRODUCTION */}
      <section className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">

        <Reveal className="md:col-span-5" delay={0.15}>
          <div className="overflow-hidden">
            <PhotoFrame
              photo={aboutPortrait}
              className="aspect-[4/5] w-full transition-transform duration-700 hover:scale-[1.025]"
              priority
            />
          </div>

          <p className="mt-4 text-[10px] tracking-wide2 text-white/40">
            INTERIOR DESIGN — SPATIAL EXPLORATION
          </p>
        </Reveal>

        <div className="flex flex-col justify-center md:col-span-6 md:col-start-7">

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-[10px] uppercase tracking-[0.3em] text-[#C8102E]"
          >
            ABOUT ME
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-4 font-serif text-4xl leading-tight text-white md:text-6xl"
          >
            Designing spaces that shape the way we live and work.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <p className="mt-8 max-w-xl leading-relaxed text-white/60">
              I am Eshwar Gosangi, an interior designer with an academic
              background in Urban Planning and postgraduate studies in
              Interior Design. My approach to design brings together
              functionality, spatial experience and visual expression.
            </p>

            <p className="mt-6 max-w-xl leading-relaxed text-white/60">
              I am interested in understanding how people interact with
              spaces and how thoughtful design decisions can improve
              everyday experiences. From spatial planning and material
              exploration to lighting, furniture and visualisation, I
              approach each project as an opportunity to create interiors
              with purpose and identity.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-6">

            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                EDUCATION
              </p>

              <p className="mt-2 font-serif text-lg text-white">
                MA Interior Design
              </p>

              <p className="mt-1 text-xs text-white/50">
                Coventry University, UK
              </p>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                BACKGROUND
              </p>

              <p className="mt-2 font-serif text-lg text-white">
                Urban Planning
              </p>

              <p className="mt-1 text-xs text-white/50">
                Built Environment
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* PROFESSIONAL EXPERIENCE */}
      <section className="mt-24 grid grid-cols-1 gap-12 border-t border-white/10 pt-16 md:mt-36 md:grid-cols-12 md:pt-24">

        <Reveal className="md:col-span-4">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#C8102E]">
            PROFESSIONAL EXPERIENCE
          </p>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-4 font-serif text-3xl leading-tight text-white md:text-4xl"
          >
            Learning through practice.
          </motion.h2>
        </Reveal>

        <div className="md:col-span-7 md:col-start-6">
          {experience.map((item, i) => (
            <Reveal key={item.role} delay={i * 0.05}>
              <div className="border-b border-white/10 py-6">

                <p className="text-[10px] tracking-wide2 text-[#C8102E]">
                  {item.year}
                </p>

                <h3 className="mt-3 font-serif text-xl text-white md:text-2xl">
                  {item.role}
                </h3>

                <p className="mt-2 text-xs text-white/50">
                  {item.company}
                </p>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60">
                  {item.note}
                </p>

              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURED MAJOR PROJECT */}
      <section className="mt-24 bg-[#111111] md:mt-36">

        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 px-6 py-16 md:grid-cols-12 md:items-center md:px-12 md:py-24">

          <Reveal className="md:col-span-5">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#C8102E]">
              FEATURED MAJOR PROJECT
            </p>

            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-4 font-serif text-4xl leading-tight text-white md:text-5xl"
            >
              BEHIND THE DESK.
            </motion.h2>

            <p className="mt-3 text-[10px] tracking-wide2 text-white/40">
              TERRAFORM — A LANDSCAPE OF LAYERS
            </p>

            <p className="mt-7 max-w-md leading-relaxed text-white/60">
              An adaptive reuse proposal for Coventry's historic Old Fire
              Station, reimagined as a wellbeing-focused co-working
              environment for creative professionals.
            </p>

            <p className="mt-5 max-w-md leading-relaxed text-white/60">
              The project explores the relationship between work,
              collaboration and restoration through carefully considered
              spatial planning, layered interiors, material choices and
              environmental comfort.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                'Adaptive Reuse',
                'Workplace',
                'Wellbeing',
                'Interior Design',
              ].map((tag) => (
                <span
                  key={tag}
                  className="border border-white/15 px-3 py-2 text-[9px] uppercase tracking-wide2 text-white/70 transition-colors duration-300 hover:border-[#C8102E] hover:text-white"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal className="md:col-span-6 md:col-start-7" delay={0.15}>
            <div className="overflow-hidden">
              <PhotoFrame
                photo={aboutFeature}
                className="aspect-[4/3] w-full transition-transform duration-700 hover:scale-[1.025]"
              />
            </div>
          </Reveal>

        </div>
      </section>

      {/* CLOSING */}
      <Reveal className="mt-24 text-center md:mt-36">

        <p className="text-[10px] uppercase tracking-[0.3em] text-[#C8102E]">
          LET'S CONNECT
        </p>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight text-white md:text-6xl"
        >
          Creating thoughtful spaces, one idea at a time.
        </motion.h2>

        <div className="mt-8 flex flex-col items-center gap-3 text-sm text-white/70 md:flex-row md:justify-center md:gap-8">
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex items-center gap-3 text-[11px] tracking-wide2 text-white transition-colors duration-300 hover:text-[#C8102E]"
          >
            {site.email.toUpperCase()}
          </a>
          <span className="hidden h-1 w-1 rounded-full bg-white/30 md:block" />
          <a
            href={`tel:${site.phone}`}
            className="group inline-flex items-center gap-3 text-[11px] tracking-wide2 text-white transition-colors duration-300 hover:text-[#C8102E]"
          >
            {site.phone}
          </a>
          <span className="hidden h-1 w-1 rounded-full bg-white/30 md:block" />
          <p className="text-[11px] tracking-wide2">{site.location.toUpperCase()}</p>
        </div>

      </Reveal>

    </main>
  );
}
