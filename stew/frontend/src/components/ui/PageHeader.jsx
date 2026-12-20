import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// Light inner-page header: breadcrumb + big title
export default function PageHeader({ eyebrow, title, text, crumbs = [] }) {
  return (
    <section className="relative overflow-hidden bg-cream pb-16 pt-36 md:pb-24 md:pt-48">
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
      <div className="container-x relative">
        <nav className="mb-8 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-stone">
          <Link to="/" className="hover:text-ink">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-2">
              / {c.to ? <Link to={c.to} className="hover:text-ink">{c.label}</Link> : <span className="text-ink">{c.label}</span>}
            </span>
          ))}
        </nav>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="title-xl mt-5 max-w-5xl [&_em]:font-normal [&_em]:italic [&_em]:text-gold"
        >
          {title}
        </motion.h1>
        {text && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-stone">{text}</p>}
      </div>
    </section>
  );
}
