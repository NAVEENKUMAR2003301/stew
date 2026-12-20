import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import useFetch from '../hooks/useFetch';
import Loader from '../components/ui/Loader';
import Reveal from '../components/ui/Reveal';
import Img from '../components/ui/Img';
import EventCard from '../components/ui/EventCard';
import SectionHeading from '../components/ui/SectionHeading';
import CTABanner from '../components/ui/CTABanner';
import NotFound from './NotFound';
import SafeImg from '../components/ui/SafeImg';

export default function ServiceDetail() {
  const { slug } = useParams();
  const { data: cat, loading, error } = useFetch(`/categories/${slug}`);
  const { data: events } = useFetch(`/events?category=${slug}&limit=6`, []);
  const { data: all } = useFetch('/categories', []);

  if (loading) return <Loader full />;
  if (error || !cat) return <NotFound />;

  return (
    <>
      {/* hero */}
      <section className="relative isolate flex min-h-[80svh] items-end overflow-hidden bg-ink text-ivory">
        <div className="absolute inset-0 -z-10">
          {cat.image?.url ? (
            <SafeImg src={cat.image.url} w={2000} alt={cat.name} className="h-full w-full animate-kenburns object-cover" />
          ) : (
            <div className="h-full w-full bg-[radial-gradient(ellipse_at_30%_30%,#8c6a35,transparent_60%),linear-gradient(160deg,#2a1519,#1d1a17)]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/60" />
        </div>
        <div className="container-x pb-16 pt-44 md:pb-24">
          <nav className="mb-6 text-xs uppercase tracking-[0.2em] text-ivory/70">
            <Link to="/services" className="hover:text-white">Events</Link> / <span className="text-white">{cat.name}</span>
          </nav>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="title-xl">{cat.name}</motion.h1>
          <p className="mt-5 font-display text-2xl italic text-gold md:text-4xl">{cat.tagline}</p>
          <Link to={`/contact?type=${encodeURIComponent(cat.name)}`} className="btn btn-gold mt-10">Plan this event <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      {/* overview */}
      <section className="section bg-ivory">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-24">
          <div className="lg:col-span-7">
            <Reveal><span className="eyebrow">Overview</span></Reveal>
            <Reveal delay={0.1}><p className="mt-6 font-display text-3xl leading-snug md:text-[2.6rem] md:leading-[1.2]">{cat.description}</p></Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal>
              <div className="rounded-3xl bg-cream p-8 md:p-10">
                <h3 className="text-3xl">What’s included</h3>
                <ul className="mt-6 space-y-4">
                  {(cat.features || []).map((f) => (
                    <li key={f} className="flex items-start gap-3"><span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold text-white"><Check size={12} /></span>{f}</li>
                  ))}
                </ul>
                <Link to={`/contact?type=${encodeURIComponent(cat.name)}`} className="btn btn-primary mt-8 w-full">Get a free quote</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* related events */}
      {events?.length > 0 && (
        <section className="section bg-cream !pt-20">
          <div className="container-x">
            <SectionHeading eyebrow="Real examples" title={<>{cat.name} we’ve <em>created</em></>} />
            <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {events.map((e, i) => <EventCard key={e._id} event={e} index={i} />)}
            </div>
          </div>
        </section>
      )}

      {/* other types */}
      <section className="section bg-ivory !py-16">
        <div className="container-x">
          <p className="mb-6 text-xs uppercase tracking-[0.25em] text-stone">Explore other events</p>
          <div className="flex flex-wrap gap-3">
            {(all || []).filter((c) => c.slug !== slug).map((c) => (
              <Link key={c._id} to={`/services/${c.slug}`} className="rounded-full border border-ink/20 px-5 py-2.5 text-sm transition hover:border-gold hover:bg-gold hover:text-white">{c.name}</Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner type={cat.name} title={<>Planning a <em>{cat.name.toLowerCase()}</em>?</>} />
    </>
  );
}
