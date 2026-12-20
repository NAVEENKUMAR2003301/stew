import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  CalendarDays, ExternalLink, Images, Inbox, Layers, LayoutDashboard, LogOut, Menu, MessageSquareQuote, Package, Settings, Users, X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSite } from '../context/SiteContext';

const nav = [
  ['/admin', 'Dashboard', LayoutDashboard, true],
  ['/admin/inquiries', 'Enquiries', Inbox],
  ['/admin/events', 'Events (Portfolio)', CalendarDays],
  ['/admin/categories', 'Event Types', Layers],
  ['/admin/gallery', 'Gallery', Images],
  ['/admin/testimonials', 'Testimonials', MessageSquareQuote],
  ['/admin/packages', 'Packages', Package],
  ['/admin/team', 'Team', Users],
  ['/admin/settings', 'Site Settings', Settings],
];

export default function AdminLayout() {
  const { admin, logout } = useAuth();
  const { settings } = useSite();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const current = nav.find(([to, , , end]) => (end ? pathname === to : pathname.startsWith(to) && to !== '/admin'))?.[1] || 'Dashboard';

  const Sidebar = (
    <div className="flex h-full flex-col bg-ink text-ivory">
      <div className="border-b border-white/10 px-6 py-6">
        <p className="font-display text-2xl">{settings.brandName}</p>
        <p className="text-[0.65rem] uppercase tracking-[0.3em] text-gold">Admin panel</p>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
        {nav.map(([to, label, Icon, end]) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${isActive ? 'bg-gold text-white' : 'text-ivory/70 hover:bg-white/10 hover:text-white'}`
            }
          >
            <Icon size={18} /> {label}
          </NavLink>
        ))}
      </nav>
      <div className="space-y-2 border-t border-white/10 p-4">
        <Link to="/" target="_blank" className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-ivory/70 hover:bg-white/10 hover:text-white">
          <ExternalLink size={18} /> View website
        </Link>
        <button
          onClick={() => { logout(); navigate('/admin/login'); }}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-ivory/70 hover:bg-white/10 hover:text-white"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream">
      {/* desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">{Sidebar}</aside>

      {/* mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw]">{Sidebar}</aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-ink/10 bg-cream/90 px-4 py-4 backdrop-blur md:px-8">
          <div className="flex items-center gap-3">
            <button onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 lg:hidden" aria-label="Open menu">
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
            <h1 className="font-display text-2xl md:text-3xl">{current}</h1>
          </div>
          <p className="hidden max-w-[16rem] truncate text-sm text-stone sm:block">{admin?.email}</p>
        </header>
        <main className="p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
