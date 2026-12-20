import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Upload } from 'lucide-react';
import { api, errMsg } from '../lib/api';
import { useSite } from '../context/SiteContext';
import Loader from '../components/ui/Loader';
import { prepareImage } from '../lib/toWebp';

const textFields = [
  ['brandName', 'Brand name'],
  ['tagline', 'Tagline'],
  ['heroTitle', 'Home hero title', 'Tip: two sentences make two lines. e.g. “Grand Events. Seamlessly Orchestrated.”'],
  ['heroSubtitle', 'Home hero subtitle', null, true],
  ['phone', 'Phone number'],
  ['whatsapp', 'WhatsApp number (with country code, digits only)', 'e.g. 919876543210'],
  ['email', 'Email'],
  ['address', 'Address', null, true],
  ['mapEmbed', 'Google Map embed URL', 'Google Maps → Share → Embed a map → copy only the src="…" link'],
  ['instagram', 'Instagram URL'],
  ['facebook', 'Facebook URL'],
  ['youtube', 'YouTube URL'],
];

export default function SiteSettings() {
  const { reloadSettings } = useSite();
  const [form, setForm] = useState(null);
  const [hero, setHero] = useState(null);
  const [saving, setSaving] = useState(false);
  const [pw, setPw] = useState({ currentPassword: '', newPassword: '' });

  useEffect(() => {
    api.get('/settings').then((r) => setForm(r.data));
  }, []);

  if (!form) return <Loader />;

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const setStat = (k) => (e) => setForm((f) => ({ ...f, stats: { ...f.stats, [k]: Number(e.target.value) } }));

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      textFields.forEach(([k]) => fd.append(k, form[k] ?? ''));
      fd.append('stats', JSON.stringify(form.stats));
      if (hero) fd.append('image', hero.file);
      const { data } = await api.put('/settings', fd);
      setForm(data);
      setHero(null);
      await reloadSettings();
      toast.success('Settings saved');
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setSaving(false);
    }
  };

  const changePw = async (e) => {
    e.preventDefault();
    try {
      await api.put('/auth/password', pw);
      toast.success('Password updated');
      setPw({ currentPassword: '', newPassword: '' });
    } catch (err) {
      toast.error(errMsg(err));
    }
  };

  const heroUrl = hero?.url || form.heroImage?.url;

  return (
    <div className="space-y-8">
      <form onSubmit={save} className="space-y-6">
        <section className="admin-card">
          <h2 className="font-display text-2xl">Home page hero image</h2>
          <p className="mt-1 text-sm text-stone">The big background photo on the home page. Use a high-quality landscape image.</p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            {heroUrl && <img src={heroUrl} alt="" className="h-32 w-56 rounded-xl object-cover" />}
            <label className="flex h-32 w-56 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-ink/20 text-sm text-stone transition hover:border-gold hover:text-gold-dark">
              <Upload size={20} /> {heroUrl ? 'Replace image' : 'Upload image'}
              <input type="file" accept="image/*" hidden onChange={async (e) => { const f = e.target.files?.[0]; if (!f) return; const file = await prepareImage(f); setHero({ file, url: URL.createObjectURL(file) }); }} />
            </label>
          </div>
        </section>

        <section className="admin-card">
          <h2 className="font-display text-2xl">Site information</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {textFields.map(([k, label, hint, full]) => (
              <div key={k} className={full || k === 'heroTitle' || k === 'mapEmbed' ? 'md:col-span-2' : ''}>
                <label className="label">{label}</label>
                {full ? <textarea rows={3} className="input" value={form[k] || ''} onChange={set(k)} /> : <input className="input" value={form[k] || ''} onChange={set(k)} />}
                {hint && <p className="mt-1.5 text-xs text-stone">{hint}</p>}
              </div>
            ))}
          </div>
        </section>

        <section className="admin-card">
          <h2 className="font-display text-2xl">Numbers shown on the website</h2>
          <div className="mt-5 grid grid-cols-2 gap-5 md:grid-cols-4">
            {[['events', 'Events delivered'], ['years', 'Years of experience'], ['clients', 'Happy clients'], ['cities', 'Cities covered']].map(([k, l]) => (
              <div key={k}><label className="label">{l}</label><input type="number" min="0" className="input" value={form.stats?.[k] ?? 0} onChange={setStat(k)} /></div>
            ))}
          </div>
        </section>

        <button disabled={saving} className="btn btn-primary w-full sm:w-auto">{saving ? 'Saving…' : 'Save settings'}</button>
      </form>

      <form onSubmit={changePw} className="admin-card">
        <h2 className="font-display text-2xl">Change admin password</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div><label className="label">Current password</label><input type="password" required className="input" value={pw.currentPassword} onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} /></div>
          <div><label className="label">New password (min 6)</label><input type="password" required minLength={6} className="input" value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} /></div>
        </div>
        <button className="btn btn-outline mt-5">Update password</button>
      </form>
    </div>
  );
}
