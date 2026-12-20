import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';

export default function Packages() {
  const { data: pkgs } = useFetch('/packages', []);
  if (!pkgs?.length) return null;

  return (
    <section className="section bg-cream">
      <div className="container-x">
        <SectionHeading
          center
          eyebrow="Packages"
          title={<>An investment in a <em>story</em>, not just a day</>}
          text="Starting points to help you plan. Every event is quoted individually once we understand your needs."
        />
        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
          {pkgs.map((p, i) => (
            <Reveal key={p._id} delay={i * 0.1} className="h-full">
              <div className={`relative flex h-full flex-col rounded-[2rem] p-8 md:p-10 ${p.popular ? 'bg-ink text-ivory shadow-2xl lg:-translate-y-4' : 'border border-ink/10 bg-ivory'}`}>
                {p.popular && <span className="absolute right-6 top-6 rounded-full bg-gold px-3 py-1 text-[0.65rem] font-medium uppercase tracking-widest text-white">Most chosen</span>}
                <h3 className="text-3xl">{p.name}</h3>
                <p className={`mt-4 font-display text-3xl italic ${p.popular ? 'text-gold' : 'text-gold-dark'}`}>{p.price}</p>
                <p className={`mt-4 text-sm leading-relaxed ${p.popular ? 'text-ivory/70' : 'text-stone'}`}>{p.description}</p>
                <ul className="mt-8 flex-1 space-y-3">
                  {(p.features || []).map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <Check size={16} className="mt-0.5 shrink-0 text-gold" /> {f}
                    </li>
                  ))}
                </ul>
                <Link to={`/contact?package=${encodeURIComponent(p.name)}`} className={`btn mt-10 ${p.popular ? 'btn-gold' : 'btn-outline'}`}>
                  Book a consultation
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
