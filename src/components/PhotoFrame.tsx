import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Photo } from '@/lib/photos';

interface PhotoFrameProps {
  photo: Photo;
  className?: string;
  imgClassName?: string;
  caption?: string;
  category?: string;
  href?: string;
  onClick?: () => void;
  priority?: boolean;
}

export default function PhotoFrame({
  photo,
  className = '',
  imgClassName = '',
  caption,
  category,
  href,
  onClick,
  priority = false,
}: PhotoFrameProps) {
  const [loaded, setLoaded] = useState(false);
  const interactive = Boolean(href || onClick || caption);

  const frame = (
    <motion.div
      className={`group relative overflow-hidden bg-wash ${className}`}
      initial={{ opacity: 0, scale: 0.99 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <img
        src={photo.url}
        alt={photo.alt}
        loading={priority ? 'eager' : 'lazy'}
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-[opacity,transform] duration-[1200ms] ease-out group-hover:scale-[1.04] ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />

      {interactive && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/0 opacity-0 transition-all duration-500 group-hover:bg-black/35 group-hover:opacity-100">
          {caption && (
            <p className="px-4 text-center font-serif text-xl text-white md:text-2xl">{caption}</p>
          )}
          {category && (
            <p className="text-[10px] tracking-wide3 text-white/80">{category}</p>
          )}
          <span className="mt-2 flex items-center gap-2 text-[10px] tracking-wide2 text-white/90">
            VIEW PROJECT
            <ArrowUpRight size={14} strokeWidth={1.5} />
          </span>
        </div>
      )}
    </motion.div>
  );

  if (href) {
    return (
      <Link to={href} className="block" aria-label={caption ?? photo.alt}>
        {frame}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button onClick={onClick} className="block w-full cursor-pointer text-left" aria-label={caption ?? photo.alt}>
        {frame}
      </button>
    );
  }

  return frame;
}
