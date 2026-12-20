import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { cn } from '../../lib/utils';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Events' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

// pages whose top section is a dark hero -> navbar starts transparent with white text
const darkTop = (p) => p === '/' || p === '/about' || p.startsWith('/portfolio/') || p.startsWith('/services/');

export default function Navbar() {
  const { settings } = useSite();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const light = darkTop(pathname) && !scrolled; // white text over hero
  const brand = settings.brandName || 'Evora Events';
  const [first, ...rest] = brand.split(' ');

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled ? 'bg-ivory/90 py-3 shadow-[0_1px_0_rgba(29,26,23,0.08)] backdrop-blur-xl' : 'py-5 md:py-7',
          open && 'bg-transparent shadow-none backdrop-blur-none'
        )}
      >
        <div className="container-x flex items-center justify-between">
          <Link to="/" className={cn('relative z-[60] font-display text-3xl font-semibold tracking-tight md:text-[2rem]', (light || open) ? 'text-white' : 'text-ink')}>
            {first}
            {rest.length > 0 && <span className="ml-1.5 text-[0.55em] font-sans font-normal uppercase tracking-[0.3em] opacity-80">{rest.join(' ')}</span>}
          </Link>

          <nav className="hidden items-center gap-9 lg:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  cn(
                    'relative text-[0.74rem] font-medium uppercase tracking-[0.22em] transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100',
                    light ? 'text-white/90 hover:text-white' : 'text-ink/80 hover:text-ink',
                    isActive && 'after:scale-x-100'
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/contact" className={cn('btn hidden !px-6 !py-3 sm:inline-flex', light ? 'btn-light' : 'btn-primary')}>
              Plan Your Event
            </Link>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Menu"
              className={cn('relative z-[60] grid h-11 w-11 place-items-center rounded-full border lg:hidden', (light || open) ? 'border-white/40 text-white' : 'border-ink/25 text-ink')}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'circle(0% at 92% 6%)' }}
            animate={{ clipPath: 'circle(150% at 92% 6%)' }}
            exit={{ clipPath: 'circle(0% at 92% 6%)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[55] flex flex-col justify-between overflow-y-auto bg-ink px-6 pb-10 pt-28 text-ivory"
          >
            <nav className="flex flex-col gap-2">
              {links.map((l, i) => (
                <motion.div key={l.to} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.06 }}>
                  <NavLink to={l.to} end={l.end} className={({ isActive }) => cn('block font-display text-5xl leading-tight sm:text-6xl', isActive ? 'italic text-gold' : 'text-ivory')}>
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <div className="mt-10 space-y-4">
              <Link to="/contact" className="btn btn-gold w-full">Plan Your Event</Link>
              <a href={`tel:${settings.phone}`} className="flex items-center justify-center gap-2 text-sm text-ivory/70">
                <Phone size={16} /> {settings.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
