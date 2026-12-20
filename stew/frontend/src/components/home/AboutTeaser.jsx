import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import Img from '../ui/Img';
import Reveal from '../ui/Reveal';
import Counter from '../ui/Counter';
import { useSite } from '../../context/SiteContext';

export default function AboutTeaser() {
  const { settings: s } = useSite();
  const { data: imgs } = useFetch('/gallery?limit=3', []);
  const g = imgs || [];

  const stats = [
    [s.stats.events, '+', 'Events'],
    [s.stats.years, '', 'Years'],
    [s.stats.clients, '+', 'Clients'],
    [s.stats.cities, '+', 'Cities'],
  ];

  return (
    <section className="section overflow-hidden bg-cream">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        {/* collage: fixed-height grid so the three photos line up perfectly and never overlap */}
        <Reveal>
          <div className="relative mx-auto w-full max-w-xl">
            <div className="grid h-[26rem] grid-cols-5 grid-rows-2 gap-3 sm:h-[34rem] md:gap-4">
              <Img src={g[0]?.image?.url} label="Evora" alt="Event" w={1000} className="col-span-3 row-span-2 rounded-[2rem]" imgClassName="transition duration-[1400ms] hover:scale-105" />
              <Img src={g[1]?.image?.url} label="Joy" alt="Event" w={700} className="col-span-2 rounded-3xl" imgClassName="transition duration-[1400ms] hover:scale-105" />
              <Img src={g[2]?.image?.url} label="Grand" alt="Event" w={700} className="col-span-2 rounded-3xl" imgClassName="transition duration-[1400ms] hover:scale-105" />
            </div>
            <div className="absolute bottom-4 left-4 rounded-2xl bg-ivory/95 px-5 py-3 shadow-xl backdrop-blur md:bottom-6 md:left-6 md:px-6 md:py-4">
              <p className="font-display text-3xl text-gold md:text-4xl"><Counter to={s.stats.years} />+</p>
              <p className="text-[0.65rem] uppercase tracking-[0.2em] text-stone md:text-xs">Years of celebrations</p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal><span className="eyebrow">About us</span></Reveal>
          <Reveal delay={0.1}>
            <h2 className="title-lg mt-5">Behind every celebration is a <em className="font-normal italic text-gold">story</em>.</h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-stone">
              {s.brandName} was born from one belief: an event should feel like the people it honours. We listen first, plan second — and then execute with the calm confidence of a team that has done it hundreds of times.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 grid grid-cols-2 gap-6 border-y border-ink/15 py-8 sm:grid-cols-4">
              {stats.map(([n, suf, l]) => (
                <div key={l}>
                  <p className="font-display text-4xl md:text-5xl"><Counter to={n} suffix={suf} /></p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-stone">{l}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <Link to="/about" className="btn btn-primary mt-10">Meet the team <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
