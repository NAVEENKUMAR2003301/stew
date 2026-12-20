import { Gem, Handshake, Lightbulb, ShieldCheck, Timer, Users } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';

const items = [
  [Lightbulb, 'Original concepts', 'No copy-paste themes. Every event is designed around your story and your guests.'],
  [Users, 'One dedicated manager', 'A single point of contact from first call to final farewell — no chasing vendors.'],
  [Gem, 'Premium quality', 'Hand-picked decor, sound, lighting and catering partners we have trusted for years.'],
  [ShieldCheck, 'Transparent pricing', 'Clear itemised quotes. No hidden costs, no last-minute surprises.'],
  [Timer, 'Flawless timing', 'Detailed run-sheets and rehearsals so every moment happens exactly when it should.'],
  [Handshake, 'Any scale, anywhere', 'From 30 guests to 5,000 — in your city or across the country.'],
];

export default function WhyUs() {
  return (
    <section className="section bg-ivory">
      <div className="container-x">
        <SectionHeading
          center
          eyebrow="Why choose us"
          title={<>Planning made <em>effortless</em></>}
          text="Six promises we keep on every single event."
        />
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 0.08}>
              <div className="group h-full bg-ivory p-8 transition duration-500 hover:bg-cream md:p-10">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-sand text-gold-dark transition group-hover:bg-gold group-hover:text-white">
                  <Icon size={24} />
                </span>
                <h3 className="mt-6 text-2xl">{t}</h3>
                <p className="mt-3 leading-relaxed text-stone">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
