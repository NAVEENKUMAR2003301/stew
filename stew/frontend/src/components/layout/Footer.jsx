import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import useFetch from '../../hooks/useFetch';

export default function Footer() {
  const { settings: s } = useSite();
  const { data: cats } = useFetch('/categories', []);
  const social = [
    ['Instagram', s.instagram],
    ['Facebook', s.facebook],
    ['YouTube', s.youtube],
  ].filter(([, url]) => url);

  return (
    <footer className="relative overflow-hidden bg-ink text-ivory">
      <div className="container-x pt-20 md:pt-28">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/15 pb-14 md:flex-row md:items-end">
          <h2 className="title-lg max-w-3xl">
            Let’s create something <em className="font-normal italic text-gold">unforgettable</em> together.
          </h2>
          <Link to="/contact" className="btn btn-gold">
            Start Planning <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-3xl">{s.brandName}</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/60">{s.tagline}</p>
            {social.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {social.map(([name, url]) => (
                  <a key={name} href={url} target="_blank" rel="noreferrer" className="rounded-full border border-white/25 px-4 py-2 text-xs uppercase tracking-widest transition hover:bg-white hover:text-ink">
                    {name}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <h4 className="mb-5 font-sans text-xs uppercase tracking-[0.25em] text-gold">Explore</h4>
            <ul className="space-y-3 text-sm text-ivory/70">
              {[['/', 'Home'], ['/about', 'About Us'], ['/services', 'All Events'], ['/portfolio', 'Portfolio'], ['/gallery', 'Gallery'], ['/contact', 'Contact']].map(([to, l]) => (
                <li key={to}><Link to={to} className="transition hover:text-gold">{l}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 font-sans text-xs uppercase tracking-[0.25em] text-gold">Events We Do</h4>
            <ul className="space-y-3 text-sm text-ivory/70">
              {(cats || []).slice(0, 8).map((c) => (
                <li key={c._id}><Link to={`/services/${c.slug}`} className="transition hover:text-gold">{c.name}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 font-sans text-xs uppercase tracking-[0.25em] text-gold">Get in touch</h4>
            <ul className="space-y-4 text-sm text-ivory/70">
              <li className="flex gap-3"><Phone size={16} className="mt-0.5 shrink-0 text-gold" /><a href={`tel:${s.phone}`} className="hover:text-gold">{s.phone}</a></li>
              <li className="flex gap-3"><Mail size={16} className="mt-0.5 shrink-0 text-gold" /><a href={`mailto:${s.email}`} className="break-all hover:text-gold">{s.email}</a></li>
              <li className="flex gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-gold" /><span>{s.address}</span></li>
            </ul>
          </div>
        </div>
      </div>

      <p aria-hidden="true" className="pointer-events-none select-none whitespace-nowrap text-center font-display text-[22vw] font-semibold leading-[0.8] text-white/[0.05]">
        {(s.brandName || '').split(' ')[0]}
      </p>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-ivory/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {s.brandName}. All rights reserved.</p>
          <p>Crafted with care for every celebration.</p>
        </div>
      </div>
    </footer>
  );
}
