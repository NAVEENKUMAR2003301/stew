import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import useFetch from '../hooks/useFetch';
import PageHeader from '../components/ui/PageHeader';
import Reveal from '../components/ui/Reveal';
import Img from '../components/ui/Img';
import Loader from '../components/ui/Loader';
import CTABanner from '../components/ui/CTABanner';
import Packages from '../components/home/Packages';
import { pad } from '../lib/utils';

export default function Services() {
  const { data: cats, loading } = useFetch('/categories', []);

  return (
    <>
      <PageHeader
        eyebrow="Events we do"
        title={<>Every occasion, <em>beautifully</em> handled</>}
        text="Below is everything we plan and deliver. Open any event type to see what is included, real examples and how to book."
      />

      <section className="section bg-ivory !pt-16 md:!pt-24">
        <div className="container-x space-y-20 md:space-y-32">
          {loading && <Loader />}
          {(cats || []).map((c, i) => (
            <div key={c._id} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
              <Reveal className={`lg:col-span-6 ${i % 2 ? 'lg:order-2' : ''}`}>
                <Link to={`/services/${c.slug}`} className="group relative block overflow-hidden rounded-[2rem]">
                  <Img src={c.image?.url} alt={c.name} label={c.name} className="aspect-[4/3.4]" imgClassName="transition duration-[1200ms] group-hover:scale-105" />
                  <span className="absolute left-5 top-5 rounded-full bg-ivory/90 px-4 py-1.5 font-display text-xl italic backdrop-blur">{pad(i + 1)}</span>
                </Link>
              </Reveal>

              <div className={`lg:col-span-6 ${i % 2 ? 'lg:order-1' : ''}`}>
                <Reveal><span className="eyebrow">{c.tagline}</span></Reveal>
                <Reveal delay={0.08}><h2 className="title-lg mt-4">{c.name}</h2></Reveal>
                <Reveal delay={0.16}><p className="mt-6 max-w-xl leading-relaxed text-stone md:text-lg">{c.description}</p></Reveal>
                <Reveal delay={0.24}>
                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {(c.features || []).map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm"><Check size={16} className="mt-0.5 shrink-0 text-gold" /> {f}</li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal delay={0.32}>
                  <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                    <Link to={`/services/${c.slug}`} className="btn btn-primary">See details <ArrowUpRight size={16} /></Link>
                    <Link to={`/contact?type=${encodeURIComponent(c.name)}`} className="btn btn-outline">Plan this event</Link>
                  </div>
                </Reveal>
              </div>
            </div>
          ))}
          {!loading && !cats?.length && <p className="text-stone">No event types added yet.</p>}
        </div>
      </section>

      <Packages />
      <CTABanner />
    </>
  );
}
