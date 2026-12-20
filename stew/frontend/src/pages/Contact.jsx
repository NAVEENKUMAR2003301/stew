import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { api, errMsg } from '../lib/api';
import useFetch from '../hooks/useFetch';
import { useSite } from '../context/SiteContext';
import PageHeader from '../components/ui/PageHeader';
import Reveal from '../components/ui/Reveal';
import { whatsappLink } from '../lib/utils';

const guestOptions = ['Under 50', '50 – 100', '100 – 250', '250 – 500', '500 – 1000', '1000+'];
const budgetOptions = ['Under ₹1 Lakh', '₹1 – 3 Lakh', '₹3 – 5 Lakh', '₹5 – 10 Lakh', '₹10 Lakh+', 'Not sure yet'];

const empty = { name: '', phone: '', email: '', eventType: '', eventDate: '', guests: '', budget: '', location: '', message: '' };

export default function Contact() {
  const { settings: s } = useSite();
  const { data: cats } = useFetch('/categories', []);
  const [params] = useSearchParams();
  const [form, setForm] = useState(empty);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const type = params.get('type');
    const pkg = params.get('package');
    setForm((f) => ({
      ...f,
      ...(type && { eventType: type }),
      ...(pkg && { message: `I am interested in the ${pkg} package.` }),
    }));
  }, [params]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await api.post('/inquiries', form);
      setDone(true);
      setForm(empty);
      toast.success('Request sent! We will contact you shortly.');
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setSending(false);
    }
  };

  const info = [
    [Phone, 'Call us', s.phone, `tel:${s.phone}`],
    [MessageCircle, 'WhatsApp', 'Chat with us now', whatsappLink(s.whatsapp)],
    [Mail, 'Email', s.email, `mailto:${s.email}`],
    [MapPin, 'Visit our studio', s.address, null],
    [Clock, 'Hours', 'Mon – Sat, 9:30 AM – 7:00 PM', null],
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={<>Let’s plan your <em>celebration</em></>}
        text="Share a few details and our team will call you within 24 hours with ideas and a clear quote."
      />

      <section className="section bg-ivory !pt-12 md:!pt-20">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-20">
          {/* info */}
          <div className="space-y-4 lg:col-span-5">
            {info.map(([Icon, label, value, href], i) => {
              const Tag = href ? 'a' : 'div';
              return (
                <Reveal key={label} delay={i * 0.06}>
                  <Tag {...(href ? { href, target: href.startsWith('http') ? '_blank' : undefined, rel: 'noreferrer' } : {})} className="group flex items-center gap-5 rounded-2xl border border-ink/10 bg-white p-5 transition hover:border-gold hover:shadow-lg">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-cream text-gold-dark transition group-hover:bg-gold group-hover:text-white"><Icon size={22} /></span>
                    <span>
                      <span className="block text-[0.68rem] uppercase tracking-[0.22em] text-stone">{label}</span>
                      <span className="mt-0.5 block font-medium">{value}</span>
                    </span>
                  </Tag>
                </Reveal>
              );
            })}
            {s.mapEmbed && (
              <Reveal>
                <iframe title="Our location" src={s.mapEmbed} loading="lazy" className="h-64 w-full rounded-2xl border border-ink/10" />
              </Reveal>
            )}
          </div>

          {/* form */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="rounded-[2rem] border border-ink/10 bg-white p-6 shadow-sm md:p-10">
                {done ? (
                  <div className="py-16 text-center">
                    <CheckCircle2 className="mx-auto text-gold" size={64} />
                    <h2 className="title-md mt-6">Thank you!</h2>
                    <p className="mx-auto mt-3 max-w-sm text-stone">We have received your details. Our event manager will contact you within 24 hours.</p>
                    <button onClick={() => setDone(false)} className="btn btn-outline mt-8">Send another request</button>
                  </div>
                ) : (
                  <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
                    <h2 className="title-md sm:col-span-2">Tell us about your event</h2>

                    <div><label className="label">Your name *</label><input required className="input" value={form.name} onChange={set('name')} placeholder="Full name" /></div>
                    <div><label className="label">Phone *</label><input required type="tel" className="input" value={form.phone} onChange={set('phone')} placeholder="+91 …" /></div>
                    <div className="sm:col-span-2"><label className="label">Email *</label><input required type="email" className="input" value={form.email} onChange={set('email')} placeholder="you@example.com" /></div>

                    <div>
                      <label className="label">Type of event</label>
                      <select className="input" value={form.eventType} onChange={set('eventType')}>
                        <option value="">Select…</option>
                        {(cats || []).map((c) => <option key={c._id} value={c.name}>{c.name}</option>)}
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div><label className="label">Event date</label><input type="date" className="input" value={form.eventDate} onChange={set('eventDate')} /></div>

                    <div>
                      <label className="label">Expected guests</label>
                      <select className="input" value={form.guests} onChange={set('guests')}>
                        <option value="">Select…</option>
                        {guestOptions.map((g) => <option key={g}>{g}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="label">Budget</label>
                      <select className="input" value={form.budget} onChange={set('budget')}>
                        <option value="">Select…</option>
                        {budgetOptions.map((g) => <option key={g}>{g}</option>)}
                      </select>
                    </div>

                    <div className="sm:col-span-2"><label className="label">Venue / city</label><input className="input" value={form.location} onChange={set('location')} placeholder="Where will it be held?" /></div>
                    <div className="sm:col-span-2"><label className="label">Anything else?</label><textarea rows={4} className="input resize-none" value={form.message} onChange={set('message')} placeholder="Theme ideas, special requests, questions…" /></div>

                    <button disabled={sending} className="btn btn-primary sm:col-span-2">
                      {sending ? 'Sending…' : <>Send request <Send size={16} /></>}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
