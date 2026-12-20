import { forwardRef, useEffect, useState } from 'react';
import { cld } from '../../lib/utils';

/*
  <img> for Cloudinary photos that never gives up too early:
  1) tries the optimised URL (auto format / quality / width)
  2) if that fails for ANY reason, retries the original uploaded URL
  3) only then calls onError (so the placeholder is the very last resort)
*/
const SafeImg = forwardRef(function SafeImg({ src, w = 1200, onError, ...props }, ref) {
  const [raw, setRaw] = useState(false);

  useEffect(() => {
    setRaw(false);
  }, [src]);

  return (
    <img
      ref={ref}
      {...props}
      src={raw ? src : cld(src, w)}
      onError={(e) => {
        if (!raw && cld(src, w) !== src) setRaw(true);
        else onError?.(e);
      }}
    />
  );
});

export default SafeImg;
