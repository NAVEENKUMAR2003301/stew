import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';

export const faqs = [
  ['What types of events do you handle?', 'Everything — weddings, engagements, birthdays, baby showers, corporate events, concerts, anniversaries, housewarmings and destination celebrations. If you can imagine it, we can plan it.'],
  ['How far in advance should we book?', 'For weddings and large events we recommend 4–6 months. Smaller functions can often be arranged in 2–3 weeks. Contact us even if your date is close — we will tell you honestly what is possible.'],
  ['Do you plan events outside your city?', 'Yes. We regularly travel across the state and country, and manage venue scouting, guest travel and stay for destination events.'],
  ['Can we hire you for decor or one part only?', 'Absolutely. You can book full planning, or only decor, stage and lighting, or only day-of coordination — whatever you need.'],
  ['How does pricing work?', 'Every event is quoted individually based on scale, venue and design. After the first consultation you receive a clear itemised quote with no hidden costs.'],
  ['What is included in your packages?', 'Each package lists exactly what is included — from design consultation to vendor management and on-site team. Custom additions can always be made.'],
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section bg-cream">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="Questions & answers" title={<>A few things you might be <em>wondering</em></>} text="Planning something meaningful brings up questions. Here are ours, answered with care." />
        </div>
        <div className="lg:col-span-8">
          <div className="divide-y divide-ink/15 border-y border-ink/15">
            {faqs.map(([q, a], i) => (
              <Reveal key={q} delay={i * 0.04}>
                <div>
                  <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left" aria-expanded={open === i}>
                    <span className="font-display text-xl md:text-2xl">{q}</span>
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/25 transition-transform duration-300 ${open === i ? 'rotate-45 bg-gold text-white' : ''}`}>
                      <Plus size={18} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open === i && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }} className="overflow-hidden">
                        <p className="max-w-2xl pb-7 leading-relaxed text-stone">{a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
