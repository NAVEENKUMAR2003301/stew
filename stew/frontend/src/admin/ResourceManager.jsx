import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Pencil, Plus, Search, Trash2, Upload, X } from 'lucide-react';
import { api, errMsg } from '../lib/api';
import Img from '../components/ui/Img';
import Loader from '../components/ui/Loader';
import { prepareImage } from '../lib/toWebp';

/*
  Generic admin CRUD screen driven by a config.

  field = {
    name, label, type: text|textarea|number|date|select|checkbox|list|image|images,
    required, full, rows, placeholder, hint, default,
    optionsFrom: { endpoint, label, value }   // for select (loaded from API)
  }
*/

const initialValues = (fields, item) => {
  const v = {};
  fields.forEach((f) => {
    if (f.type === 'image' || f.type === 'images') return;
    let val = item ? item[f.name] : f.default;
    if (f.type === 'select' && val && typeof val === 'object') val = val._id;
    if (f.type === 'date' && val) val = String(val).slice(0, 10);
    if (f.type === 'list') val = Array.isArray(val) ? val.join('\n') : '';
    if (f.type === 'checkbox') val = item ? !!val : !!f.default;
    if (val === undefined || val === null) val = f.type === 'checkbox' ? false : '';
    v[f.name] = val;
  });
  return v;
};

function FormModal({ title, fields, item, options, endpoint, onClose, onSaved }) {
  const [values, setValues] = useState(() => initialValues(fields, item));
  const [cover, setCover] = useState(null); // { file, url }
  const [removeCover, setRemoveCover] = useState(false);
  const [newFiles, setNewFiles] = useState([]); // [{file,url}]
  const [removeIds, setRemoveIds] = useState([]);
  const [saving, setSaving] = useState(false);

  const existingImages = (item?.images || []).filter((i) => !removeIds.includes(i.publicId));
  const set = (name, val) => setValues((v) => ({ ...v, [name]: val }));

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const pickCover = async (picked) => {
    if (!picked) return;
    const file = await prepareImage(picked);
    setCover({ file, url: URL.createObjectURL(file) });
    setRemoveCover(false);
  };

  const pickMany = async (files) => {
    const arr = await Promise.all(
      Array.from(files || []).map(async (picked) => {
        const file = await prepareImage(picked);
        return { file, url: URL.createObjectURL(file) };
      })
    );
    setNewFiles((n) => [...n, ...arr]);
  };

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      fields.forEach((f) => {
        if (f.type === 'image' || f.type === 'images') return;
        const val = values[f.name];
        if (f.type === 'list') fd.append(f.name, JSON.stringify(String(val).split('\n').map((s) => s.trim()).filter(Boolean)));
        else if (f.type === 'checkbox') fd.append(f.name, String(!!val));
        else fd.append(f.name, val ?? '');
      });
      if (cover) fd.append('image', cover.file);
      else if (removeCover) fd.append('removeImage', 'true');
      newFiles.forEach((n) => fd.append('images', n.file));
      if (removeIds.length) fd.append('removeImages', JSON.stringify(removeIds));

      const res = item ? await api.put(`/${endpoint}/${item._id}`, fd) : await api.post(`/${endpoint}`, fd);
      const saved = res.data;
      const coverLost = !!cover && !saved?.image?.url;
      const galleryLost = newFiles.length > 0 && !(saved?.images || []).length;
      if (coverLost || galleryLost) {
        toast.error(
          'Saved, but the server did NOT store the photo. Your live backend is running old code: redeploy the latest backend, then upload the photo again.',
          { duration: 10000 }
        );
      } else {
        toast.success(item ? 'Updated' : 'Created');
      }
      onSaved();
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setSaving(false);
    }
  };

  const coverUrl = cover?.url || (!removeCover ? item?.image?.url : null);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 sm:items-center sm:p-6">
      <form onSubmit={submit} className="flex max-h-[100dvh] w-full max-w-3xl flex-col overflow-hidden bg-ivory shadow-2xl sm:max-h-[92vh] sm:rounded-3xl">
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4 md:px-8">
          <h2 className="font-display text-2xl md:text-3xl">{item ? 'Edit' : 'Add'} {title}</h2>
          <button type="button" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full hover:bg-sand" aria-label="Close"><X size={20} /></button>
        </div>

        <div className="grid flex-1 gap-5 overflow-y-auto px-5 py-6 sm:grid-cols-2 md:px-8">
          {fields.map((f) => {
            const wrap = f.full || f.type === 'textarea' || f.type === 'list' || f.type === 'image' || f.type === 'images' ? 'sm:col-span-2' : '';

            if (f.type === 'checkbox') {
              return (
                <label key={f.name} className={`flex cursor-pointer items-center gap-3 rounded-xl border border-ink/10 bg-white px-4 py-3 ${wrap}`}>
                  <input type="checkbox" checked={!!values[f.name]} onChange={(e) => set(f.name, e.target.checked)} className="h-5 w-5 accent-[#b08a4e]" />
                  <span className="text-sm">{f.label}</span>
                </label>
              );
            }

            if (f.type === 'image') {
              return (
                <div key={f.name} className={wrap}>
                  <label className="label">{f.label}</label>
                  <div className="flex flex-wrap items-center gap-4">
                    {coverUrl ? (
                      <div className="relative">
                        <img src={coverUrl} alt="" className="h-32 w-44 rounded-xl border border-ink/10 object-cover" />
                        <button type="button" onClick={() => { setCover(null); setRemoveCover(true); }} className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-ink text-white" aria-label="Remove image"><X size={14} /></button>
                      </div>
                    ) : null}
                    <label className="flex h-32 w-44 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-ink/20 bg-white text-sm text-stone transition hover:border-gold hover:text-gold-dark">
                      <Upload size={20} /> {coverUrl ? 'Replace' : 'Upload image'}
                      <input type="file" accept="image/*" hidden onChange={(e) => pickCover(e.target.files?.[0])} />
                    </label>
                  </div>
                  {f.hint && <p className="mt-2 text-xs text-stone">{f.hint}</p>}
                </div>
              );
            }

            if (f.type === 'images') {
              return (
                <div key={f.name} className={wrap}>
                  <label className="label">{f.label}</label>
                  <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
                    {existingImages.map((i) => (
                      <div key={i.publicId} className="relative aspect-square">
                        <img src={i.url} alt="" className="h-full w-full rounded-xl object-cover" />
                        <button type="button" onClick={() => setRemoveIds((r) => [...r, i.publicId])} className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-ink text-white" aria-label="Remove"><X size={14} /></button>
                      </div>
                    ))}
                    {newFiles.map((n, idx) => (
                      <div key={n.url} className="relative aspect-square">
                        <img src={n.url} alt="" className="h-full w-full rounded-xl object-cover ring-2 ring-gold" />
                        <button type="button" onClick={() => setNewFiles((arr) => arr.filter((_, k) => k !== idx))} className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-ink text-white" aria-label="Remove"><X size={14} /></button>
                      </div>
                    ))}
                    <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-ink/20 bg-white text-xs text-stone transition hover:border-gold hover:text-gold-dark">
                      <Plus size={20} /> Add photos
                      <input type="file" accept="image/*" multiple hidden onChange={(e) => { pickMany(e.target.files); e.target.value = ''; }} />
                    </label>
                  </div>
                  {f.hint && <p className="mt-2 text-xs text-stone">{f.hint}</p>}
                </div>
              );
            }

            return (
              <div key={f.name} className={wrap}>
                <label className="label">{f.label}{f.required && ' *'}</label>
                {f.type === 'textarea' || f.type === 'list' ? (
                  <textarea
                    rows={f.rows || (f.type === 'list' ? 5 : 4)}
                    required={f.required}
                    value={values[f.name]}
                    onChange={(e) => set(f.name, e.target.value)}
                    placeholder={f.placeholder}
                    className="input resize-y"
                  />
                ) : f.type === 'select' ? (
                  <select required={f.required} value={values[f.name]} onChange={(e) => set(f.name, e.target.value)} className="input">
                    <option value="">{f.required ? 'Select…' : 'None'}</option>
                    {(f.options || options[f.name] || []).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                ) : (
                  <input
                    type={f.type || 'text'}
                    required={f.required}
                    value={values[f.name]}
                    onChange={(e) => set(f.name, e.target.value)}
                    placeholder={f.placeholder}
                    min={f.type === 'number' ? f.min ?? 0 : undefined}
                    max={f.max}
                    className="input"
                  />
                )}
                {(f.hint || f.type === 'list') && <p className="mt-1.5 text-xs text-stone">{f.hint || 'One item per line.'}</p>}
              </div>
            );
          })}
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-ink/10 bg-cream px-5 py-4 sm:flex-row sm:justify-end md:px-8">
          <button type="button" onClick={onClose} className="btn btn-outline">Cancel</button>
          <button disabled={saving} className="btn btn-primary">{saving ? 'Saving…' : 'Save'}</button>
        </div>
      </form>
    </div>
  );
}

export default function ResourceManager({ title, plural, endpoint, fields, getTitle, getMeta, getBadges, subtitle }) {
  const [items, setItems] = useState(null);
  const [options, setOptions] = useState({});
  const [editing, setEditing] = useState(undefined); // undefined=closed, null=new, obj=edit
  const [q, setQ] = useState('');
  const hasPhotoField = fields.some((f) => f.type === 'image' || f.type === 'images');

  const load = () =>
    api.get(`/${endpoint}/admin/all`).then((r) => setItems(r.data)).catch((e) => { toast.error(errMsg(e)); setItems([]); });

  useEffect(() => {
    load();
    fields.filter((f) => f.optionsFrom).forEach((f) => {
      api.get(`/${f.optionsFrom.endpoint}/admin/all`).then((r) =>
        setOptions((o) => ({ ...o, [f.name]: r.data.map((d) => ({ value: d[f.optionsFrom.value || '_id'], label: d[f.optionsFrom.label || 'name'] })) }))
      );
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endpoint]);

  const remove = async (it) => {
    if (!window.confirm(`Delete "${getTitle(it)}"? This also removes its images.`)) return;
    try {
      await api.delete(`/${endpoint}/${it._id}`);
      toast.success('Deleted');
      load();
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  const filtered = useMemo(
    () => (items || []).filter((i) => getTitle(i).toLowerCase().includes(q.toLowerCase())),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [items, q]
  );

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative sm:w-80">
          <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${plural}…`} className="input !rounded-full !pl-11" />
        </div>
        <button onClick={() => setEditing(null)} className="btn btn-primary"><Plus size={16} /> Add {title}</button>
      </div>
      {subtitle && <p className="-mt-2 mb-6 text-sm text-stone">{subtitle}</p>}

      {items === null ? (
        <Loader />
      ) : filtered.length === 0 ? (
        <div className="admin-card py-16 text-center text-stone">No {plural} found. Click “Add {title}” to create one.</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((it) => (
            <article key={it._id} className="admin-card flex flex-col !p-0 overflow-hidden">
              <Img src={it.image?.url || it.images?.[0]?.url} alt={getTitle(it)} label={getTitle(it)} w={700} className="aspect-[16/10]" />
              <div className="flex flex-1 flex-col p-4">
                <div className="flex flex-wrap gap-1.5">
                  {hasPhotoField && !(it.image?.url || it.images?.[0]?.url) && (
                    <span className="chip !bg-red-100 !text-red-700">No photo saved</span>
                  )}
                  {(getBadges?.(it) || []).map((b) => <span key={b} className="chip">{b}</span>)}
                </div>
                <h3 className="mt-2 font-display text-xl leading-snug">{getTitle(it)}</h3>
                {getMeta && <p className="mt-1 line-clamp-2 text-sm text-stone">{getMeta(it)}</p>}
                <div className="mt-auto flex gap-2 pt-4">
                  <button onClick={() => setEditing(it)} className="btn btn-outline !px-4 !py-2.5 flex-1"><Pencil size={14} /> Edit</button>
                  <button onClick={() => remove(it)} className="btn !px-4 !py-2.5 border border-red-200 text-red-600 hover:bg-red-600 hover:text-white" aria-label="Delete"><Trash2 size={14} /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {editing !== undefined && (
        <FormModal
          title={title}
          fields={fields}
          item={editing}
          options={options}
          endpoint={endpoint}
          onClose={() => setEditing(undefined)}
          onSaved={() => { setEditing(undefined); load(); }}
        />
      )}
    </div>
  );
}
