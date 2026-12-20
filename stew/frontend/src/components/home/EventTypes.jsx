import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Img from '../ui/Img';
import { pad } from '../../lib/utils';

export default function EventTypes({ cats = [] }) {
  const [active, setActive] = useState(0);
  const current = cats[active] || cats[0];

  return (
    <section className="section bg-cream">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Events we do"
            title={<>Whatever you’re <em>celebrating</em>, we’ve done it.</>}
            text="Pick an occasion to see exactly what we plan, design and deliver for it."
          />
          <Reveal>
            <Link to="/services" className="btn btn-outline">View all events <ArrowRight size={16} /></Link>
          </Reveal>
        </div>

        {/* desktop: interactive list + live preview */}
        <div className="mt-16 hidden gap-16 lg:grid lg:grid-cols-12">
          <ul className="col-span-6 divide-y divide-ink/15 border-y border-ink/15">
            {cats.map((c, i) => (
              <li key={c._id}>
                <Link
                  to={`/services/${c.slug}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group flex items-center gap-6 py-6 transition-all duration-500"
                >
                  <span className={`w-10 font-sans text-sm tracking-widest transition ${active === i ? 'text-gold' : 'text-stone/60'}`}>{pad(i + 1)}</span>
                  <span className={`flex-1 font-display text-4xl transition-all duration-500 xl:text-5xl ${active === i ? 'translate-x-3 italic text-ink' : 'text-ink/45'}`}>{c.name}</span>
                  <ArrowUpRight className={`transition-all duration-500 ${active === i ? 'translate-x-0 text-gold opacity-100' : '-translate-x-3 opacity-0'}`} size={26} />
                </Link>
              </li>
            ))}
          </ul>

          <div className="col-span-6">
            <div className="sticky top-28">
              <AnimatePresence mode="wait">
                {current && (
                  <motion.div
                    key={current._id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.45 }}
                    className="relative overflow-hidden rounded-[2rem]"
                  >
                    <Img src={current.image?.url} alt={current.name} label={current.name} className="aspect-[4/4.6] w-full" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-8 text-ivory">
                      <p className="font-display text-3xl italic text-gold">{current.tagline}</p>
                      <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/80">{current.description}</p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {(current.features || []).slice(0, 4).map((f) => (
                          <li key={f} className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs backdrop-blur">
                            <Check size={12} /> {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* mobile / tablet: cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:hidden">
          {cats.map((c, i) => (
            <Reveal key={c._id} delay={(i % 2) * 0.08}>
              <Link to={`/services/${c.slug}`} className="group relative block overflow-hidden rounded-3xl">
                <Img src={c.image?.url} alt={c.name} label={c.name} className="aspect-[4/4.2]" imgClassName="transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                  <span className="text-xs tracking-[0.25em] text-gold">{pad(i + 1)}</span>
                  <h3 className="mt-1 text-3xl">{c.name}</h3>
                  <p className="mt-1 text-sm text-ivory/75">{c.tagline}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {cats.length === 0 && <p className="mt-12 text-stone">Event types will appear here once added from the admin panel.</p>}
      </div>
    </section>
  );
}
