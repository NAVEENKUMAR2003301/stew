import axios from 'axios';

export const TOKEN_KEY = 'evora_admin_token';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://stew-sxe6.vercel.app/api',
  timeout: 60000,
});

api.interceptors.request.use((cfg) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

api.interceptors.response.use(
  (r) => r,
  (err) => {
    const onAdmin = window.location.pathname.startsWith('/admin');
    const onLogin = window.location.pathname.startsWith('/admin/login');
    if (err.response?.status === 401 && onAdmin && !onLogin) {
      localStorage.removeItem(TOKEN_KEY);
      window.location.href = '/admin/login';
    }
    return Promise.reject(err);
  }
);

export const errMsg = (e) => e?.response?.data?.message || e?.message || 'Something went wrong';
