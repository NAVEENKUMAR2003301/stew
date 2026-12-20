import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../ui/Reveal';

export default function Intro() {
  return (
    <section className="section bg-ivory">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <Reveal><span className="eyebrow">Who we are</span></Reveal>
          <Reveal delay={0.1}>
            <h2 className="title-lg mt-5">
              One team. <em className="font-normal italic text-gold">Every</em> kind of celebration.
            </h2>
          </Reveal>
        </div>
        <div className="space-y-7 lg:col-span-7 lg:pt-12">
          <Reveal delay={0.1}>
            <p className="font-display text-2xl leading-snug text-ink md:text-[2rem] md:leading-[1.25]">
              Weddings to world-class concerts, birthdays to boardroom summits — we design, manage and deliver every detail so you can simply be present.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="max-w-2xl leading-relaxed text-stone md:text-lg">
              You tell us the occasion. We take care of the concept, decor, stage, sound, food, guests, vendors and the live execution — with one dedicated manager who stays with you from the first call to the last guest’s goodbye.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <Link to="/about" className="group inline-flex items-center gap-3 text-sm font-medium uppercase tracking-[0.2em] text-ink">
              Our story
              <span className="grid h-10 w-10 place-items-center rounded-full border border-ink/25 transition group-hover:border-gold group-hover:bg-gold group-hover:text-white">
                <ArrowRight size={16} />
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
