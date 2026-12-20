import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Palette, Users, Check, Play } from 'lucide-react';
import useFetch from '../hooks/useFetch';
import Loader from '../components/ui/Loader';
import Reveal from '../components/ui/Reveal';
import Img from '../components/ui/Img';
import Lightbox from '../components/ui/Lightbox';
import EventCard from '../components/ui/EventCard';
import SectionHeading from '../components/ui/SectionHeading';
import CTABanner from '../components/ui/CTABanner';
import NotFound from './NotFound';
import { fmtDate } from '../lib/utils';
import SafeImg from '../components/ui/SafeImg';

export default function EventDetail() {
  const { slug } = useParams();
  const { data: ev, loading, error } = useFetch(`/events/${slug}`);
  const catSlug = ev?.category?.slug;
  const { data: related } = useFetch(catSlug ? `/events?category=${catSlug}&limit=4` : null, []);
  const [lb, setLb] = useState(null);

  if (loading) return <Loader full />;
  if (error || !ev) return <NotFound />;

  const gallery = (ev.images || []).map((i) => ({ url: i.url, title: ev.title }));
  const meta = [
    [Calendar, 'Date', fmtDate(ev.eventDate)],
    [MapPin, 'Location', ev.location],
    [Users, 'Guests', ev.guests ? ev.guests.toLocaleString('en-IN') : ''],
    [Clock, 'Duration', ev.duration],
    [Palette, 'Theme', ev.theme],
  ].filter(([, , v]) => v);

  return (
    <>
      <section className="relative isolate flex min-h-[80svh] items-end overflow-hidden bg-ink text-ivory">
        <div className="absolute inset-0 -z-10">
          {ev.image?.url ? (
            <SafeImg src={ev.image.url} w={2000} alt={ev.title} className="h-full w-full object-cover" />
          ) : (
            <div className="h-full w-full bg-[radial-gradient(ellipse_at_70%_30%,#8c6a35,transparent_60%),linear-gradient(160deg,#2a1519,#1d1a17)]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/60" />
        </div>
        <div className="container-x pb-14 pt-44 md:pb-20">
          <nav className="mb-6 text-xs uppercase tracking-[0.2em] text-ivory/70">
            <Link to="/portfolio" className="hover:text-white">Portfolio</Link> / <span className="text-white">{ev.category?.name}</span>
          </nav>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="title-lg max-w-5xl !text-[clamp(2.4rem,6.5vw,6rem)]">{ev.title}</motion.h1>
        </div>
      </section>

      {/* meta bar */}
      <section className="border-b border-ink/10 bg-cream">
        <div className="container-x grid grid-cols-2 gap-6 py-8 md:grid-cols-3 lg:grid-cols-5">
          {meta.map(([Icon, l, v]) => (
            <div key={l} className="flex items-start gap-3">
              <Icon size={18} className="mt-1 shrink-0 text-gold-dark" />
              <div>
                <p className="text-[0.65rem] uppercase tracking-[0.22em] text-stone">{l}</p>
                <p className="mt-0.5 font-medium">{v}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* story */}
      <section className="section bg-ivory">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-24">
          <div className="lg:col-span-7">
            <Reveal><span className="eyebrow">The story</span></Reveal>
            {ev.summary && <Reveal delay={0.1}><p className="mt-6 font-display text-3xl leading-snug md:text-4xl">{ev.summary}</p></Reveal>}
            {ev.description && (
              <Reveal delay={0.2}><div className="mt-8 space-y-5 text-lg leading-relaxed text-stone">
                {ev.description.split('\n').filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
              </div></Reveal>
            )}
            {ev.videoUrl && (
              <Reveal delay={0.3}>
                <a href={ev.videoUrl} target="_blank" rel="noreferrer" className="btn btn-outline mt-8"><Play size={16} /> Watch the film</a>
              </Reveal>
            )}
          </div>
          {ev.highlights?.length > 0 && (
            <div className="lg:col-span-5">
              <Reveal>
                <div className="rounded-3xl bg-cream p-8 md:p-10">
                  <h3 className="text-3xl">Highlights</h3>
                  <ul className="mt-6 space-y-4">
                    {ev.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3"><span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold text-white"><Check size={12} /></span>{h}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          )}
        </div>
      </section>

      {/* gallery */}
      {gallery.length > 0 && (
        <section className="bg-cream pb-20 pt-4 md:pb-28">
          <div className="container-x">
            <SectionHeading eyebrow="Gallery" title={<>Inside the <em>celebration</em></>} />
            <div className="masonry mt-12">
              {gallery.map((g, i) => (
                <button key={g.url} onClick={() => setLb(i)} className="group block w-full overflow-hidden rounded-2xl">
                  <Img src={g.url} alt={g.title} w={900} className="w-full" imgClassName="!h-auto transition duration-700 group-hover:scale-105" />
                </button>
              ))}
            </div>
          </div>
          <Lightbox images={gallery} index={lb} onChange={setLb} />
        </section>
      )}

      {/* related */}
      {related?.filter((r) => r._id !== ev._id).length > 0 && (
        <section className="section bg-ivory !pt-20">
          <div className="container-x">
            <SectionHeading eyebrow="More like this" title={<>Similar <em>celebrations</em></>} />
            <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {related.filter((r) => r._id !== ev._id).slice(0, 3).map((e, i) => <EventCard key={e._id} event={e} index={i} />)}
            </div>
          </div>
        </section>
      )}

      <CTABanner type={ev.category?.name} />
    </>
  );
}
