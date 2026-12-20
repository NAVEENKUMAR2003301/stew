import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import SectionHeading from '../ui/SectionHeading';
import Img from '../ui/Img';

export default function Testimonials() {
  const { data } = useFetch('/testimonials', []);
  const list = data || [];
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || list.length < 2) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % list.length), 6500);
    return () => clearInterval(t);
  }, [paused, list.length]);

  if (!list.length) return null;
  const t = list[i % list.length];

  return (
    <section className="section relative overflow-hidden bg-wine text-ivory grain">
      <div className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-gold/20 blur-3xl" />
      <div className="container-x relative">
        <SectionHeading light center eyebrow="Kind words" title={<>Loved by the people we <em>celebrate</em> with</>} />

        <div
          className="mx-auto mt-16 max-w-4xl text-center"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <Quote className="mx-auto text-gold" size={44} />
          <div className="relative mt-8 min-h-[16rem] md:min-h-[14rem]">
            <AnimatePresence mode="wait">
              <motion.figure
                key={t._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <blockquote className="font-display text-2xl italic leading-snug md:text-4xl md:leading-snug">“{t.message}”</blockquote>
                <figcaption className="mt-8 flex flex-col items-center gap-3">
                  <Img src={t.image?.url} label={t.name} alt={t.name} w={200} className="h-14 w-14 rounded-full" />
                  <div>
                    <p className="font-medium tracking-wide">{t.name}</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-gold">{t.eventType}</p>
                  </div>
                  <div className="flex gap-1 text-gold">
                    {Array.from({ length: t.rating || 5 }).map((_, k) => <Star key={k} size={14} fill="currentColor" />)}
                  </div>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {list.length > 1 && (
            <div className="mt-10 flex items-center justify-center gap-5">
              <button onClick={() => setI((x) => (x - 1 + list.length) % list.length)} className="grid h-12 w-12 place-items-center rounded-full border border-white/30 transition hover:bg-white hover:text-ink" aria-label="Previous">
                <ChevronLeft size={20} />
              </button>
              <div className="flex gap-2">
                {list.map((_, k) => (
                  <button key={k} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} className={`h-1.5 rounded-full transition-all ${k === i % list.length ? 'w-8 bg-gold' : 'w-3 bg-white/30'}`} />
                ))}
              </div>
              <button onClick={() => setI((x) => (x + 1) % list.length)} className="grid h-12 w-12 place-items-center rounded-full border border-white/30 transition hover:bg-white hover:text-ink" aria-label="Next">
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
