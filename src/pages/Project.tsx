import { Navigate, Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Lightbox from '@/components/Lightbox';
import Reveal from '@/components/Reveal';
import { projectFor, relatedProjects } from '@/lib/projects';
import { useState } from 'react';

export default function Project() {
  const { slug } = useParams<{ slug: string }>();
  const project = projectFor(slug);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!project) {
    return <Navigate to="/portfolio" replace />;
  }

  const related = relatedProjects(project);

  return (
    <main className="pt-16">
      {/* Opening image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="h-[70svh] min-h-[420px] w-full overflow-hidden bg-ink"
      >
        <img
          src={project.cover.full}
          alt={project.cover.alt}
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Title block */}
      <header className="mx-auto max-w-[1600px] px-6 py-16 md:px-12 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">{project.category}</p>
          <h1 className="mt-4 font-serif text-5xl leading-[1.05] md:text-7xl">{project.title}</h1>
          <div className="mt-8 flex flex-col gap-2 text-sm text-smoke md:flex-row md:gap-12">
            <p>
              <span className="text-[10px] tracking-wide2">LOCATION</span>
              <span className="ml-4 text-ink">{project.location}</span>
            </p>
            <p>
              <span className="text-[10px] tracking-wide2">YEAR</span>
              <span className="ml-4 text-ink">{project.year}</span>
            </p>
          </div>
          <p className="mt-10 max-w-2xl leading-relaxed text-smoke">{project.description}</p>
        </motion.div>
      </header>

      {/* Image sequence */}
      <section className="mx-auto max-w-[1600px] px-6 pb-24 md:px-12">
        <div className="flex flex-col gap-16 md:gap-24">
          {project.images.map((photo, i) => {
            const isLandscape = photo.url.includes('h=800');
            const fullWidth = isLandscape || i % 4 === 0;
            return (
              <Reveal key={photo.url} className={fullWidth ? 'w-full' : 'mx-auto w-full max-w-3xl'}>
                <button
                  onClick={() => setLightboxIndex(i)}
                  className="group block w-full text-left"
                  aria-label={`Open image ${i + 1} of ${project.title}`}
                >
                  <div className="overflow-hidden bg-wash">
                    <img
                      src={photo.full}
                      alt={photo.alt}
                      loading="lazy"
                      className="w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-3 text-[10px] tracking-wide2 text-smoke">
                    {String(i + 1).padStart(2, '0')} — {project.title}
                  </p>
                </button>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Related projects */}
      <section className="border-t border-line bg-wash">
        <div className="mx-auto max-w-[1600px] px-6 py-20 md:px-12 md:py-28">
          <Reveal>
            <p className="eyebrow">RELATED PROJECTS</p>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
            {related.map((rel) => (
              <Reveal key={rel.slug}>
                <Link to={`/project/${rel.slug}`} className="group block">
                  <div className="overflow-hidden bg-wash">
                    <img
                      src={rel.cover.url}
                      alt={rel.cover.alt}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between">
                    <p className="font-serif text-xl">{rel.title}</p>
                    <span className="flex items-center gap-2 text-[10px] tracking-wide2 text-smoke">
                      {rel.category}
                      <ArrowRight
                        size={12}
                        strokeWidth={1.5}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16">
            <Link
              to="/portfolio"
              className="link-underline inline-flex items-center gap-3 text-[11px] tracking-wide2"
            >
              <ArrowLeft size={14} strokeWidth={1.5} />
              BACK TO PORTFOLIO
            </Link>
          </Reveal>
        </div>
      </section>

      <Lightbox
        photos={project.images}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </main>
  );
}
