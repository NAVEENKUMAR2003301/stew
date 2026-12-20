export const cn = (...a) => a.filter(Boolean).join(' ');

// Use the original uploaded Cloudinary photo directly (already WebP, max 2400px).
// This avoids Cloudinary resize links, which some accounts block.
export const cld = (url) => url;

export const fmtDate = (d) =>
  d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '';

export const pad = (n) => String(n).padStart(2, '0');

export const whatsappLink = (num, text = 'Hello! I would like to plan an event.') =>
  `https://wa.me/${String(num || '').replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;