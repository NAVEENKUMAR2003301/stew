import { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { cn } from '../../lib/utils';
import SafeImg from './SafeImg';

const tones = [
  ['#eadfce', '#c7ae86'],
  ['#dccab2', '#8c6a35'],
  ['#f0e5d6', '#b8977a'],
  ['#d3c7b6', '#6b5a47'],
  ['#ead8d2', '#a77b72'],
  ['#e2dccb', '#8a8f6a'],
];

/*
  Image with:
  - shimmer skeleton while loading, then a smooth fade-in
  - the uploaded photo ALWAYS wins; the gradient placeholder (no letters) shows only
    when there is no photo yet or the link is broken
  - while developing (npm run dev) an empty card explains WHY it is empty
*/
// debug labels show while developing, or on the live site when the address ends with ?debug=1
const debugOn = () =>
  import.meta.env.DEV || (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('debug'));

export default function Img({ src, alt = '', label = '', w = 1200, className = '', imgClassName = '' }) {
  const [state, setState] = useState(src ? 'loading' : 'empty');
  const ref = useRef(null);

  useEffect(() => {
    setState(src ? 'loading' : 'empty');
  }, [src]);

  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth > 0) setState('loaded');
  }, [src]);

  useEffect(() => {
    if (state === 'error' && debugOn()) console.warn('[Img] photo failed to load:', src);
  }, [state, src]);

  if (!src || state === 'error') {
    const t = tones[(label || alt).length % tones.length];
    return (
      <div
        className={cn('relative flex items-center justify-center overflow-hidden', className)}
        style={{ background: `linear-gradient(135deg, ${t[0]}, ${t[1]})` }}
        role="img"
        aria-label={alt || label}
      >
        <svg className="absolute inset-0 h-full w-full opacity-[0.12]" aria-hidden="true">
          <defs>
            <pattern id="evora-p" width="36" height="36" patternUnits="userSpaceOnUse">
              <path d="M18 2l4 12 12 4-12 4-4 12-4-12L2 18l12-4z" fill="#fff" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#evora-p)" />
        </svg>
        <Sparkles className="relative text-white/70" size={34} />
        {debugOn() && (
          <p className="absolute inset-x-2 bottom-2 break-all rounded bg-black/60 p-2 text-[10px] leading-tight text-white">
            {!src ? 'DEBUG: no photo link is saved for this item' : `DEBUG: photo link failed to load: ${src}`}
          </p>
        )}
      </div>
    );
  }

  const loaded = state === 'loaded';

  return (
    <div className={cn('relative overflow-hidden', !loaded && 'min-h-[9rem]', className)}>
      <SafeImg
        ref={ref}
        src={src}
        w={w}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setState('loaded')}
        onError={() => setState('error')}
        className={cn('block h-full w-full object-cover', imgClassName)}
      />
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 animate-shimmer bg-gradient-to-r from-sand via-cream to-sand bg-[length:200%_100%] transition-opacity duration-700',
          loaded ? 'opacity-0' : 'opacity-100'
        )}
      />
    </div>
  );
}
