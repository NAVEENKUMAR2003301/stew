import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Trash2, Upload } from 'lucide-react';
import { api, errMsg } from '../lib/api';
import Img from '../components/ui/Img';
import Loader from '../components/ui/Loader';
import { prepareImage } from '../lib/toWebp';

// Bulk uploader: pick a category, select many photos, each becomes one gallery item.
export default function ManageGallery() {
  const [items, setItems] = useState(null);
  const [cats, setCats] = useState([]);
  const [category, setCategory] = useState('');
  const [filter, setFilter] = useState('all');
  const [progress, setProgress] = useState(null); // {done,total}

  const load = () => api.get('/gallery/admin/all').then((r) => setItems(r.data)).catch((e) => { toast.error(errMsg(e)); setItems([]); });

  useEffect(() => {
    load();
    api.get('/categories/admin/all').then((r) => setCats(r.data));
  }, []);

  const upload = async (files) => {
    const list = Array.from(files || []);
    if (!list.length) return;
    setProgress({ done: 0, total: list.length });
    let failed = 0;
    for (let i = 0; i < list.length; i += 1) {
      const fd = new FormData();
      fd.append('image', await prepareImage(list[i]));
      if (category) fd.append('category', category);
      try {
        // eslint-disable-next-line no-await-in-loop
        await api.post('/gallery', fd);
      } catch (e) {
        failed += 1;
        toast.error(`${list[i].name}: ${errMsg(e)}`);
      }
      setProgress({ done: i + 1, total: list.length });
    }
    setProgress(null);
    if (failed < list.length) toast.success(`${list.length - failed} photo(s) uploaded`);
    load();
  };

  const remove = async (g) => {
    if (!window.confirm('Delete this photo?')) return;
    try {
      await api.delete(`/gallery/${g._id}`);
      setItems((arr) => arr.filter((x) => x._id !== g._id));
      toast.success('Deleted');
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  const shown = (items || []).filter((g) => filter === 'all' || g.category?._id === filter || (filter === 'none' && !g.category));

  return (
    <div className="space-y-6">
      <section className="admin-card">
        <h2 className="font-display text-2xl">Upload photos</h2>
        <p className="mt-1 text-sm text-stone">Choose which event type the photos belong to, then select one or many images.</p>
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="sm:w-72">
            <label className="label">Event type (optional)</label>
            <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">No category</option>
              {cats.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
          </div>
          <label className={`btn btn-primary cursor-pointer ${progress ? 'pointer-events-none opacity-60' : ''}`}>
            <Upload size={16} /> {progress ? `Uploading ${progress.done}/${progress.total}…` : 'Select photos'}
            <input type="file" accept="image/*" multiple hidden onChange={(e) => { upload(e.target.files); e.target.value = ''; }} />
          </label>
        </div>
      </section>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {[{ _id: 'all', name: 'All' }, ...cats, { _id: 'none', name: 'No category' }].map((c) => (
          <button key={c._id} onClick={() => setFilter(c._id)} className={`shrink-0 rounded-full border px-4 py-2 text-sm transition ${filter === c._id ? 'border-ink bg-ink text-ivory' : 'border-ink/20 bg-white hover:border-gold'}`}>
            {c.name}
          </button>
        ))}
      </div>

      {items === null ? (
        <Loader />
      ) : shown.length === 0 ? (
        <div className="admin-card py-16 text-center text-stone">No photos here yet.</div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
          {shown.map((g) => (
            <div key={g._id} className="group relative overflow-hidden rounded-xl bg-white shadow-sm">
              <Img src={g.image?.url} alt={g.title} label="Photo" w={500} className="aspect-square" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/70 to-transparent p-2 text-xs text-white">
                <span className="truncate">{g.category?.name || ''}</span>
                <button onClick={() => remove(g)} className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-red-600 transition hover:bg-red-700 md:opacity-0 md:group-hover:opacity-100" aria-label="Delete"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
