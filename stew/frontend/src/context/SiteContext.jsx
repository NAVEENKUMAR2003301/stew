import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../lib/api';

const defaults = {
  brandName: 'Evora Events',
  tagline: 'Every celebration, beautifully orchestrated.',
  heroTitle: 'Grand Events. Seamlessly Orchestrated.',
  heroSubtitle:
    'Weddings, birthdays, corporate galas, concerts and more — we plan, design and deliver celebrations people remember for life.',
  heroImage: null,
  phone: '+91 98765 43210',
  whatsapp: '919876543210',
  email: 'hello@evora.com',
  address: '12, Royal Plaza, Madurai, Tamil Nadu, India',
  mapEmbed: '',
  instagram: '',
  facebook: '',
  youtube: '',
  stats: { events: 850, years: 12, clients: 700, cities: 25 },
};

const SiteContext = createContext({ settings: defaults });
export const useSite = () => useContext(SiteContext);

export function SiteProvider({ children }) {
  const [settings, setSettings] = useState(defaults);

  const load = () =>
    api
      .get('/settings')
      .then((r) => setSettings({ ...defaults, ...r.data, stats: { ...defaults.stats, ...(r.data.stats || {}) } }))
      .catch(() => {});

  useEffect(() => {
    load();
  }, []);

  return <SiteContext.Provider value={{ settings, reloadSettings: load }}>{children}</SiteContext.Provider>;
}
