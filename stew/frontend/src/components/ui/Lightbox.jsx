import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import SafeImg from './SafeImg';

// images: [{url, title?}]  index: number|null  onChange(newIndex|null)
export default function Lightbox({ images = [], index, onChange }) {
  const open = index !== null && index !== undefined;

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onChange(null);
      if (e.key === 'ArrowRight') onChange((index + 1) % images.length);
      if (e.key === 'ArrowLeft') onChange((index - 1 + images.length) % images.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, index, images.length, onChange]);

  return (
    <AnimatePresence>
      {open && images[index] && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onChange(null)}
        >
          <button className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20" onClick={() => onChange(null)} aria-label="Close">
            <X size={22} />
          </button>
          {images.length > 1 && (
            <>
              <button
                className="absolute left-3 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 md:left-8"
                onClick={(e) => { e.stopPropagation(); onChange((index - 1 + images.length) % images.length); }}
                aria-label="Previous"
              >
                <ChevronLeft size={26} />
              </button>
              <button
                className="absolute right-3 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 md:right-8"
                onClick={(e) => { e.stopPropagation(); onChange((index + 1) % images.length); }}
                aria-label="Next"
              >
                <ChevronRight size={26} />
              </button>
            </>
          )}
          <motion.figure
            key={index}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-h-[90vh] max-w-[92vw]"
            onClick={(e) => e.stopPropagation()}
          >
            <SafeImg src={images[index].url} w={1800} alt={images[index].title || ''} className="max-h-[84vh] max-w-full rounded-lg object-contain" />
            <figcaption className="mt-3 text-center text-sm text-white/70">
              {images[index].title} {images.length > 1 && <span className="ml-2 opacity-60">{index + 1} / {images.length}</span>}
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
