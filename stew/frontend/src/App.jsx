import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SiteProvider } from './context/SiteContext';
import PublicLayout from './components/layout/PublicLayout';
import Loader from './components/ui/Loader';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Portfolio from './pages/Portfolio';
import EventDetail from './pages/EventDetail';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

// admin side is code-split so the public site stays light
const AdminLayout = lazy(() => import('./admin/AdminLayout'));
const Login = lazy(() => import('./admin/Login'));
const Dashboard = lazy(() => import('./admin/Dashboard'));
const ManageEvents = lazy(() => import('./admin/ManageEvents'));
const ManageCategories = lazy(() => import('./admin/ManageCategories'));
const ManageGallery = lazy(() => import('./admin/ManageGallery'));
const ManageTestimonials = lazy(() => import('./admin/ManageTestimonials'));
const ManagePackages = lazy(() => import('./admin/ManagePackages'));
const ManageTeam = lazy(() => import('./admin/ManageTeam'));
const Inquiries = lazy(() => import('./admin/Inquiries'));
const SiteSettings = lazy(() => import('./admin/SiteSettings'));

function RequireAuth({ children }) {
  const { admin, ready } = useAuth();
  const location = useLocation();
  if (!ready) return <Loader full />;
  if (!admin) return <Navigate to="/admin/login" state={{ from: location }} replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <SiteProvider>
        <Toaster position="top-center" toastOptions={{ style: { fontFamily: 'Jost, sans-serif' } }} />
        <Suspense fallback={<Loader full />}>
          <Routes>
            {/* ---------- user side ---------- */}
            <Route element={<PublicLayout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="services" element={<Services />} />
              <Route path="services/:slug" element={<ServiceDetail />} />
              <Route path="portfolio" element={<Portfolio />} />
              <Route path="portfolio/:slug" element={<EventDetail />} />
              <Route path="gallery" element={<Gallery />} />
              <Route path="contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Route>

            {/* ---------- admin side ---------- */}
            <Route path="/admin/login" element={<Login />} />
            <Route path="/admin" element={<RequireAuth><AdminLayout /></RequireAuth>}>
              <Route index element={<Dashboard />} />
              <Route path="events" element={<ManageEvents />} />
              <Route path="categories" element={<ManageCategories />} />
              <Route path="gallery" element={<ManageGallery />} />
              <Route path="testimonials" element={<ManageTestimonials />} />
              <Route path="packages" element={<ManagePackages />} />
              <Route path="team" element={<ManageTeam />} />
              <Route path="inquiries" element={<Inquiries />} />
              <Route path="settings" element={<SiteSettings />} />
            </Route>
          </Routes>
        </Suspense>
      </SiteProvider>
    </AuthProvider>
  );
}
