import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Calendar, ChevronDown, Mail, MapPin, MessageCircle, Phone, Trash2, Users, Wallet } from 'lucide-react';
import { api, errMsg } from '../lib/api';
import Loader from '../components/ui/Loader';
import { fmtDate, whatsappLink } from '../lib/utils';

export const statusStyle = {
  new: 'bg-amber-100 text-amber-800',
  contacted: 'bg-blue-100 text-blue-800',
  booked: 'bg-green-100 text-green-800',
  closed: 'bg-stone-200 text-stone-700',
};
const statuses = ['new', 'contacted', 'booked', 'closed'];

function Row({ q, onChange, onDelete }) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState(q.note || '');

  const update = async (patch) => {
    try {
      const { data } = await api.put(`/inquiries/${q._id}`, patch);
      onChange(data);
      toast.success('Saved');
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  const details = [
    [Calendar, q.eventDate && fmtDate(q.eventDate)],
    [Users, q.guests && `${q.guests} guests`],
    [Wallet, q.budget],
    [MapPin, q.location],
  ].filter(([, v]) => v);

  return (
    <article className="admin-card !p-0 overflow-hidden">
      <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between gap-3 p-4 text-left md:p-5">
        <div className="min-w-0">
          <p className="truncate font-medium">{q.name} <span className="font-normal text-stone">· {q.eventType || 'Event'}</span></p>
          <p className="truncate text-sm text-stone">{q.phone} · {fmtDate(q.createdAt)}</p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <span className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${statusStyle[q.status]}`}>{q.status}</span>
          <ChevronDown size={18} className={`transition ${open ? 'rotate-180' : ''}`} />
        </div>
      </button>

      {open && (
        <div className="space-y-5 border-t border-ink/10 bg-ivory p-4 md:p-6">
          <div className="flex flex-wrap gap-2">
            <a href={`tel:${q.phone}`} className="btn btn-outline !px-4 !py-2.5"><Phone size={14} /> Call</a>
            <a href={whatsappLink(q.phone, `Hi ${q.name}, thanks for contacting us about your ${q.eventType || 'event'}.`)} target="_blank" rel="noreferrer" className="btn btn-outline !px-4 !py-2.5"><MessageCircle size={14} /> WhatsApp</a>
            <a href={`mailto:${q.email}`} className="btn btn-outline !px-4 !py-2.5"><Mail size={14} /> Email</a>
          </div>

          {details.length > 0 && (
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {details.map(([Icon, v]) => <li key={v} className="flex items-center gap-2"><Icon size={15} className="text-gold-dark" /> {v}</li>)}
            </ul>
          )}
          <p className="text-sm text-stone">Email: {q.email}</p>
          {q.message && <p className="rounded-xl bg-white p-4 text-sm leading-relaxed">{q.message}</p>}

          <div className="grid gap-4 md:grid-cols-[14rem_1fr]">
            <div>
              <label className="label">Status</label>
              <select className="input" value={q.status} onChange={(e) => update({ status: e.target.value })}>
                {statuses.map((s) => <option key={s} value={s} className="capitalize">{s}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Internal note</label>
              <div className="flex gap-2">
                <input className="input" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add a private note…" />
                <button onClick={() => update({ note })} className="btn btn-primary !px-5">Save</button>
              </div>
            </div>
          </div>

          <button onClick={onDelete} className="inline-flex items-center gap-2 text-sm text-red-600 hover:underline"><Trash2 size={14} /> Delete enquiry</button>
        </div>
      )}
    </article>
  );
}

export default function Inquiries() {
  const [items, setItems] = useState(null);
  const [status, setStatus] = useState('all');

  const load = () =>
    api.get(`/inquiries?status=${status}`).then((r) => setItems(r.data)).catch((e) => { toast.error(errMsg(e)); setItems([]); });

  useEffect(() => {
    setItems(null);
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  const del = async (q) => {
    if (!window.confirm('Delete this enquiry?')) return;
    try {
      await api.delete(`/inquiries/${q._id}`);
      setItems((a) => a.filter((x) => x._id !== q._id));
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {['all', ...statuses].map((s) => (
          <button key={s} onClick={() => setStatus(s)} className={`shrink-0 rounded-full border px-4 py-2 text-sm capitalize transition ${status === s ? 'border-ink bg-ink text-ivory' : 'border-ink/20 bg-white hover:border-gold'}`}>{s}</button>
        ))}
      </div>
      {items === null ? (
        <Loader />
      ) : items.length === 0 ? (
        <div className="admin-card py-16 text-center text-stone">No enquiries here.</div>
      ) : (
        <div className="space-y-3">
          {items.map((q) => (
            <Row key={q._id} q={q} onChange={(n) => setItems((a) => a.map((x) => (x._id === n._id ? n : x)))} onDelete={() => del(q)} />
          ))}
        </div>
      )}
    </div>
  );
}
