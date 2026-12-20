import { useState } from 'react';
import { Search } from 'lucide-react';
import useFetch from '../hooks/useFetch';
import PageHeader from '../components/ui/PageHeader';
import EventCard from '../components/ui/EventCard';
import Loader from '../components/ui/Loader';
import CTABanner from '../components/ui/CTABanner';

export default function Portfolio() {
  const { data: cats } = useFetch('/categories', []);
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');
  const { data: events, loading } = useFetch(`/events?category=${cat}${q ? `&search=${encodeURIComponent(q)}` : ''}`, []);

  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title={<>Celebrations we’re <em>proud</em> of</>}
        text="Browse real events from weddings to concerts. Filter by the kind of celebration you are planning."
      />

      <section className="section bg-ivory !pt-12 md:!pt-16">
        <div className="container-x">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-wrap lg:px-0 [scrollbar-width:none]">
              {[{ _id: 'all', slug: 'all', name: 'All events' }, ...(cats || [])].map((c) => (
                <button
                  key={c._id}
                  onClick={() => setCat(c.slug)}
                  className={`shrink-0 rounded-full border px-5 py-2.5 text-sm transition ${cat === c.slug ? 'border-ink bg-ink text-ivory' : 'border-ink/20 hover:border-gold hover:text-gold-dark'}`}
                >
                  {c.name}
                </button>
              ))}
            </div>
            <label className="relative block w-full lg:w-72">
              <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search events…" className="input !rounded-full !pl-11" />
            </label>
          </div>

          {loading ? (
            <Loader />
          ) : events?.length ? (
            <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((e, i) => <EventCard key={e._id} event={e} index={i} />)}
            </div>
          ) : (
            <p className="mt-20 text-center text-stone">No events found in this category yet.</p>
          )}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
