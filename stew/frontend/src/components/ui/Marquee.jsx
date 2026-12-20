// Infinite horizontal ticker. items: string[]
export default function Marquee({ items = [], className = '' }) {
  if (!items.length) return null;
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
        {row.concat(row).map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl italic md:text-3xl">
            {t}
            <span className="text-[0.7em] not-italic opacity-70">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
