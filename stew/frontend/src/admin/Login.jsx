import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSite } from '../context/SiteContext';
import { errMsg } from '../lib/api';

export default function Login() {
  const { admin, ready, login } = useAuth();
  const { settings } = useSite();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  if (ready && admin) return <Navigate to="/admin" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await login(email, password);
      navigate(location.state?.from?.pathname || '/admin', { replace: true });
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden bg-ink px-4">
      <div className="pointer-events-none absolute -left-20 top-10 h-96 w-96 rounded-full bg-gold/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-[28rem] w-[28rem] rounded-full bg-wine blur-3xl" />
      <form onSubmit={submit} className="relative w-full max-w-md rounded-[2rem] bg-ivory p-8 shadow-2xl md:p-10">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gold text-white"><Lock size={22} /></span>
        <h1 className="mt-5 text-center font-display text-4xl">{settings.brandName}</h1>
        <p className="mt-1 text-center text-xs uppercase tracking-[0.3em] text-gold-dark">Admin login</p>

        <div className="mt-8 space-y-5">
          <div><label className="label">Email</label><input type="email" required autoFocus className="input" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
          <div><label className="label">Password</label><input type="password" required className="input" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
        </div>
        <button disabled={busy} className="btn btn-primary mt-8 w-full">{busy ? 'Signing in…' : 'Sign in'}</button>
        <Link to="/" className="mt-5 block text-center text-sm text-stone hover:text-ink">← Back to website</Link>
      </form>
    </div>
  );
}
