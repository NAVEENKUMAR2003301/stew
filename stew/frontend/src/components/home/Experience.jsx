import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';

export const steps = [
  ['Discovery & Consultation', 'We start with a relaxed conversation to understand the occasion, your guests, your budget and the feeling you want people to take home.'],
  ['Concept & Planning', 'We build a theme, mood boards, a timeline and a transparent budget — so you can see the whole event before a single rupee is spent.'],
  ['Design & Curation', 'Stage, decor, lighting, food, entertainment — we shortlist and style every element, and you approve each one.'],
  ['Coordination & Logistics', 'Vendors, transport, stay, permissions and rehearsals are managed by one dedicated event manager. You get one phone number to call.'],
  ['Event Day Execution', 'Our team arrives before sunrise and leaves after the last guest. Everything runs on time, and you simply enjoy.'],
];

export default function Experience() {
  return (
    <section className="section relative overflow-hidden bg-ink text-ivory">
      <div className="pointer-events-none absolute -right-32 top-20 h-[28rem] w-[28rem] rounded-full bg-gold/10 blur-3xl" />
      <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              light
              eyebrow="How it works"
              title={<>The <em>Evora</em> experience</>}
              text="A clear five-step journey. You always know where we are, what happens next and what it costs."
            />
          </div>
        </div>

        <ol className="lg:col-span-7">
          {steps.map(([t, d], i) => (
            <Reveal key={t} delay={0.05}>
              <li className="group grid grid-cols-[3.5rem_1fr] gap-5 border-t border-white/15 py-9 first:border-t-0 first:pt-0 md:grid-cols-[6rem_1fr] md:gap-8 md:py-12">
                <span className="font-display text-5xl italic text-gold/70 transition group-hover:text-gold md:text-7xl">{i + 1}</span>
                <div>
                  <h3 className="text-2xl md:text-4xl">{t}</h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-ivory/65">{d}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
