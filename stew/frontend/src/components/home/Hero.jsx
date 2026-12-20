import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import SafeImg from '../ui/SafeImg';
import Counter from '../ui/Counter';

export default function Hero() {
  const { settings: s } = useSite();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const lines = (s.heroTitle || '').split(/(?<=[.!?])\s+/).filter(Boolean);

  const stats = [
    [s.stats.events, '+', 'Events delivered'],
    [s.stats.years, '', 'Years of craft'],
    [s.stats.clients, '+', 'Happy families & brands'],
  ];

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-ivory">
      {/* background */}
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        {s.heroImage?.url ? (
          <SafeImg src={s.heroImage.url} w={2000} alt="" className="h-full w-full animate-kenburns object-cover" />
        ) : (
          <div className="relative h-full w-full bg-[radial-gradient(ellipse_at_20%_20%,#6b3a2a_0%,transparent_55%),radial-gradient(ellipse_at_80%_70%,#8c6a35_0%,transparent_50%),linear-gradient(160deg,#2a1519,#1d1a17)]">
            <div className="absolute left-[8%] top-[18%] h-72 w-72 animate-float rounded-full bg-gold/25 blur-3xl" />
            <div className="absolute bottom-[12%] right-[10%] h-96 w-96 animate-float rounded-full bg-wine/60 blur-3xl [animation-delay:2s]" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/60" />
      </motion.div>

      <motion.div style={{ opacity: fade }} className="container-x relative pb-16 pt-44 md:pb-24">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="eyebrow text-gold"
        >
          Event Planners &amp; Designers
        </motion.span>

        <h1 className="title-xl mt-6 max-w-6xl">
          {lines.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ delay: 0.35 + i * 0.18, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className={`block ${i > 0 ? 'italic font-normal text-gold' : ''}`}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.9 }}
          className="mt-8 max-w-xl text-base leading-relaxed text-ivory/80 md:text-lg"
        >
          {s.heroSubtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.9 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <Link to="/contact" className="btn btn-gold">
            Plan Your Event <ArrowUpRight size={16} />
          </Link>
          <Link to="/services" className="btn btn-light">Explore All Events</Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-14 grid max-w-3xl grid-cols-3 gap-4 border-t border-white/20 pt-6 md:mt-20"
        >
          {stats.map(([n, suffix, label]) => (
            <div key={label}>
              <p className="font-display text-3xl md:text-5xl"><Counter to={n} suffix={suffix} /></p>
              <p className="mt-1 text-[0.68rem] uppercase tracking-[0.18em] text-ivory/60 md:text-xs">{label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <div className="absolute bottom-6 right-6 hidden items-center gap-3 text-[0.7rem] uppercase tracking-[0.3em] text-white/60 md:flex">
        Scroll <ArrowDown size={14} className="animate-bounce" />
      </div>
    </section>
  );
}
