import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Photo } from '@/lib/photos';

interface LightboxProps {
  photos: Photo[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({ photos, index, onClose, onNavigate }: LightboxProps) {
  const isOpen = index !== null;

  const step = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onNavigate((index + dir + photos.length) % photos.length);
    },
    [index, photos.length, onNavigate],
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose, step]);

  const photo = index !== null ? photos[index] : null;

  return (
    <AnimatePresence>
      {isOpen && photo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex flex-col bg-black/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery"
        >
          <div className="flex items-center justify-between px-6 py-5 text-white/70 md:px-12">
            <p className="text-[11px] tracking-wide2">
              {String((index ?? 0) + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
            </p>
            <button
              onClick={onClose}
              aria-label="Close gallery"
              className="p-2 transition-opacity hover:opacity-60"
            >
              <X size={24} strokeWidth={1.25} />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24">
            <button
              onClick={() => step(-1)}
              aria-label="Previous image"
              className="absolute left-2 z-10 flex h-12 w-12 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white md:left-8"
            >
              <ChevronLeft size={30} strokeWidth={1.25} />
            </button>

            <AnimatePresence mode="wait">
              <motion.img
                key={photo.url}
                src={photo.full}
                alt={photo.alt}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="max-h-full max-w-full object-contain"
              />
            </AnimatePresence>

            <button
              onClick={() => step(1)}
              aria-label="Next image"
              className="absolute right-2 z-10 flex h-12 w-12 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white md:right-8"
            >
              <ChevronRight size={30} strokeWidth={1.25} />
            </button>
          </div>

          <p className="px-6 py-6 text-center text-xs text-white/50 md:px-12">
            {photo.alt}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
export function useLightbox(photos: string[]) {
  const [index, setIndex] = useState<number | null>(null);

  const openAt = useCallback((i: number) => setIndex(i), []);
  const close = useCallback(() => setIndex(null), []);

  const step = useCallback(
    (dir: 1 | -1) => {
      setIndex((cur) => (cur === null ? null : (cur + dir + photos.length) % photos.length));
    },
    [photos.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [index, close, step]);

  const isOpen = index !== null && photos.length > 0;
  const src = isOpen ? photos[index as number] : null;

  const element = (
    <AnimatePresence>
      {isOpen && src && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex flex-col bg-black/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery"
        >
          <div className="flex items-center justify-between px-6 py-5 text-white/70 md:px-12">
            <p className="text-[11px] tracking-wide2">
              {String((index ?? 0) + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
            </p>
            <button onClick={close} aria-label="Close gallery" className="p-2 transition-opacity hover:opacity-60">
              <X size={24} strokeWidth={1.25} />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24">
            <button
              onClick={() => step(-1)}
              aria-label="Previous image"
              className="absolute left-2 z-10 flex h-12 w-12 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white md:left-8"
            >
              <ChevronLeft size={30} strokeWidth={1.25} />
            </button>

            <AnimatePresence mode="wait">
              <motion.img
                key={src}
                src={src}
                alt="Enlarged project view"
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="max-h-full max-w-full object-contain"
              />
            </AnimatePresence>

            <button
              onClick={() => step(1)}
              aria-label="Next image"
              className="absolute right-2 z-10 flex h-12 w-12 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white md:right-8"
            >
              <ChevronRight size={30} strokeWidth={1.25} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return { openAt, close, element };
}
