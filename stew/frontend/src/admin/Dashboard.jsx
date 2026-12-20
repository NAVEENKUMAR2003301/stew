import { Link } from 'react-router-dom';
import { CalendarDays, Images, Inbox, Layers, MessageSquareQuote, Plus } from 'lucide-react';
import useFetch from '../hooks/useFetch';
import Loader from '../components/ui/Loader';
import { fmtDate } from '../lib/utils';
import { statusStyle } from './Inquiries';

export default function Dashboard() {
  const { data: st, loading } = useFetch('/stats');
  if (loading || !st) return <Loader />;

  const cards = [
    [Inbox, 'Total enquiries', st.inquiries, '/admin/inquiries', `${st.newInquiries} new`],
    [CalendarDays, 'Events', st.events, '/admin/events'],
    [Layers, 'Event types', st.categories, '/admin/categories'],
    [Images, 'Gallery photos', st.gallery, '/admin/gallery'],
    [MessageSquareQuote, 'Testimonials', st.testimonials, '/admin/testimonials'],
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-5">
        {cards.map(([Icon, label, value, to, sub]) => (
          <Link key={label} to={to} className="admin-card group transition hover:-translate-y-1 hover:border-gold hover:shadow-lg">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-cream text-gold-dark transition group-hover:bg-gold group-hover:text-white"><Icon size={18} /></span>
            <p className="mt-4 font-display text-4xl">{value}</p>
            <p className="text-sm text-stone">{label}</p>
            {sub && <p className="mt-1 text-xs font-medium text-gold-dark">{sub}</p>}
          </Link>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <section className="admin-card xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-2xl">Latest enquiries</h2>
            <Link to="/admin/inquiries" className="text-sm text-gold-dark hover:underline">View all</Link>
          </div>
          {st.recent.length === 0 ? (
            <p className="py-8 text-center text-stone">No enquiries yet.</p>
          ) : (
            <ul className="divide-y divide-ink/10">
              {st.recent.map((q) => (
                <li key={q._id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{q.name} <span className="font-normal text-stone">· {q.eventType || 'Event'}</span></p>
                    <p className="truncate text-sm text-stone">{q.phone} · {fmtDate(q.createdAt)}</p>
                  </div>
                  <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium capitalize ${statusStyle[q.status]}`}>{q.status}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="admin-card">
          <h2 className="mb-4 font-display text-2xl">Quick actions</h2>
          <div className="grid gap-3">
            {[['/admin/events', 'Add a new event'], ['/admin/gallery', 'Upload gallery photos'], ['/admin/categories', 'Add an event type'], ['/admin/testimonials', 'Add a testimonial']].map(([to, l]) => (
              <Link key={to} to={to} className="flex items-center justify-between rounded-xl border border-ink/10 px-4 py-3 text-sm transition hover:border-gold hover:bg-cream">
                {l} <Plus size={16} className="text-gold-dark" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
