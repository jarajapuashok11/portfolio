import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Lightbox from '@/components/Lightbox';
import { categories, projects, type Project } from '@/lib/projects';

type Filter = (typeof categories)[number];

const yearLabel = (pr: Project) => `${pr.title} — ${pr.year}`;

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>('ALL WORK');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visible = useMemo(
    () => (filter === 'ALL WORK' ? projects : projects.filter((pr) => pr.category === filter)),
    [filter],
  );

  const lightboxPhotos = visible.map((pr) => ({ ...pr.cover, alt: yearLabel(pr) }));

  return (
    <main className="mx-auto max-w-[1600px] px-6 pb-28 pt-32 md:px-12 md:pt-44">
      <header className="max-w-3xl">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl leading-[1.05] md:text-7xl"
        >
          Selected Work
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 leading-relaxed text-smoke"
        >
          A collection of fashion, editorial, portrait and creative photography —
          commissions and personal projects from the past few years.
        </motion.p>
      </header>

      <nav
        className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-b border-line pb-6"
        aria-label="Portfolio filters"
      >
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`text-[11px] tracking-wide2 transition-colors duration-300 ${
              filter === c ? 'text-ink' : 'text-smoke hover:text-ink'
            }`}
            aria-pressed={filter === c}
          >
            {c}
          </button>
        ))}
      </nav>

      <motion.div layout className="mt-14 columns-1 gap-6 md:columns-2 lg:columns-3">
        <AnimatePresence mode="popLayout">
          {visible.map((pr, i) => (
            <motion.figure
              key={pr.slug}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 break-inside-avoid"
            >
              <button
                onClick={() => setLightboxIndex(i)}
                className="group block w-full text-left"
                aria-label={`Open ${pr.title} in gallery view`}
              >
                <div className="overflow-hidden bg-wash">
                  <img
                    src={pr.cover.url}
                    alt={pr.cover.alt}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between">
                  <span className="font-serif text-base">{pr.title}</span>
                  <span className="text-[10px] tracking-wide2 text-smoke">{pr.year}</span>
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </AnimatePresence>
      </motion.div>

      <Lightbox
        photos={lightboxPhotos}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </main>
  );
}
