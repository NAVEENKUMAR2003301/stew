import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Heart, Eye, Sparkles, Handshake } from 'lucide-react';
import useFetch from '../hooks/useFetch';
import { useSite } from '../context/SiteContext';
import Reveal from '../components/ui/Reveal';
import Counter from '../components/ui/Counter';
import SectionHeading from '../components/ui/SectionHeading';
import Img from '../components/ui/Img';
import Marquee from '../components/ui/Marquee';
import CTABanner from '../components/ui/CTABanner';
import Experience from '../components/home/Experience';

/* ---------- scroll-lit manifesto ---------- */
const manifesto =
  'We believe an event is not a schedule, it is a feeling. The hush before the vows. The roar when the lights drop. The laughter that outlasts the night. We do not plan events — we choreograph emotion, one detail at a time, so that every guest remembers how it felt long after they forget what it looked like.'.split(' ');

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">{children}</motion.span>;
}

function Manifesto() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] });
  return (
    <section className="section bg-ivory">
      <div className="container-x">
        <span className="eyebrow">Our manifesto</span>
        <p ref={ref} className="mt-8 max-w-6xl font-display text-[clamp(1.9rem,4.6vw,4.2rem)] leading-[1.15]">
          {manifesto.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / manifesto.length, (i + 1) / manifesto.length]}>{w}</Word>
          ))}
        </p>
      </div>
    </section>
  );
}

/* ---------- journey ---------- */
const journey = [
  ['2014', 'A small table, a big dream', 'Evora began as a two-person team planning family functions from a rented room. Our first event had 80 guests and one borrowed sound system — and a client who still calls us for every celebration.'],
  ['2017', 'The first grand wedding', 'A three-day wedding for 1,000 guests taught us the art of scale: logistics, hospitality and keeping a hundred moving parts calm.'],
  ['2020', 'Reinventing celebration', 'When the world paused, we learned to celebrate differently — intimate gatherings, hybrid events and safer, smarter planning that we still use today.'],
  ['2023', 'From weddings to everything', 'Corporate summits, concerts and destination events joined our portfolio. One team, every kind of celebration.'],
  ['Today', 'A studio of storytellers', 'Designers, producers, stylists and coordinators working as one — building events that feel personal, whatever the size.'],
];

function Journey() {
  return (
    <section className="section bg-cream">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading eyebrow="Our journey" title={<>Twelve years of <em>unforgettable</em> days</>} text="Every milestone taught us something. Together they shaped how we work today." />
          </div>
        </div>
        <div className="relative lg:col-span-7">
          <div className="absolute bottom-0 left-[0.45rem] top-2 w-px bg-ink/20 md:left-[0.55rem]" />
          <ol className="space-y-14">
            {journey.map(([year, title, text]) => (
              <Reveal key={year}>
                <li className="relative pl-10 md:pl-14">
                  <span className="absolute left-0 top-2 h-3.5 w-3.5 rounded-full border-2 border-gold bg-cream md:h-4 md:w-4" />
                  <p className="font-display text-5xl italic text-gold md:text-6xl">{year}</p>
                  <h3 className="mt-2 text-2xl md:text-3xl">{title}</h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-stone">{text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- values ---------- */
const values = [
  [Heart, 'Listen first', 'Great events begin with great listening. We learn your story before we design a single detail.'],
  [Eye, 'Obsess over detail', 'The napkin fold, the light on the stage, the song at 9:42pm — small things make the memory.'],
  [Sparkles, 'Create the new', 'No templates. Every concept is built from scratch, for you, for that day only.'],
  [Handshake, 'Stay calm, always', 'When a hundred things move at once, we stay composed — so you never feel the pressure.'],
];

export default function About() {
  const { settings: s } = useSite();
  const { data: team } = useFetch('/team', []);
  const { data: cats } = useFetch('/categories', []);

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '60%']);
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const op = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const stats = [
    [s.stats.events, '+', 'Events delivered'],
    [s.stats.years, '', 'Years of experience'],
    [s.stats.clients, '+', 'Happy clients'],
    [s.stats.cities, '+', 'Cities covered'],
  ];

  return (
    <>
      {/* HERO */}
      <section ref={heroRef} className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink text-ivory">
        <motion.div style={{ y: y1 }} className="absolute -left-24 top-16 -z-10 h-[26rem] w-[26rem] rounded-full bg-gold/25 blur-3xl" />
        <motion.div style={{ y: y2 }} className="absolute -right-24 bottom-0 -z-10 h-[32rem] w-[32rem] rounded-full bg-wine blur-3xl" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_40%,transparent,rgba(0,0,0,0.5))]" />

        <motion.div style={{ y: textY, opacity: op }} className="container-x relative pt-32 text-center">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="eyebrow justify-center text-gold">About {s.brandName}</motion.span>
          <h1 className="title-xl mx-auto mt-8 max-w-6xl">
            {['We don’t plan events.', 'We choreograph'].map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.08em]">
                <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.3 + i * 0.2, duration: 1.1, ease: [0.22, 1, 0.36, 1] }} className="block">{l}</motion.span>
              </span>
            ))}
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.7, duration: 1.1, ease: [0.22, 1, 0.36, 1] }} className="block font-normal italic text-gold">emotion.</motion.span>
            </span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="mx-auto mt-10 max-w-xl text-lg text-ivory/70">
            A studio of designers, producers and storytellers turning your biggest days into your best memories.
          </motion.p>
        </motion.div>
      </section>

      <Manifesto />

      {/* STATS BAND */}
      <section className="bg-gold py-16 text-white md:py-20">
        <div className="container-x grid grid-cols-2 gap-10 lg:grid-cols-4">
          {stats.map(([n, suf, l]) => (
            <Reveal key={l}>
              <p className="font-display text-6xl md:text-8xl"><Counter to={n} suffix={suf} /></p>
              <p className="mt-2 text-xs uppercase tracking-[0.25em] text-white/80">{l}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Journey />

      {/* VALUES */}
      <section className="section bg-ivory">
        <div className="container-x">
          <SectionHeading center eyebrow="What we stand for" title={<>Four principles behind <em>every</em> event</>} />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(([Icon, t, d], i) => (
              <Reveal key={t} delay={i * 0.08}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-ink/10 bg-white p-8 transition duration-500 hover:-translate-y-2 hover:border-gold hover:shadow-xl">
                  <span className="absolute -right-3 -top-6 font-display text-9xl italic text-sand transition group-hover:text-gold/20">{i + 1}</span>
                  <span className="relative grid h-14 w-14 place-items-center rounded-full bg-cream text-gold-dark"><Icon size={24} /></span>
                  <h3 className="relative mt-8 text-2xl">{t}</h3>
                  <p className="relative mt-3 leading-relaxed text-stone">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Experience />

      {/* TEAM */}
      <section className="section bg-cream">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow="The people" title={<>Meet the team behind the <em>magic</em></>} text="Planners, designers and producers who treat your event like their own." />
          </div>
          <div className="mt-16 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
            {(team || []).map((m, i) => (
              <Reveal key={m._id} delay={(i % 4) * 0.08}>
                <div className="group">
                  <Img src={m.image?.url} alt={m.name} label={m.name} w={800} className="aspect-[3/4] rounded-t-[999px] rounded-b-2xl" imgClassName="transition duration-700 group-hover:scale-105" />
                  <h3 className="mt-5 text-2xl">{m.name}</h3>
                  <p className="text-xs uppercase tracking-[0.2em] text-gold-dark">{m.role}</p>
                  <p className="mt-2 text-sm leading-relaxed text-stone">{m.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="section bg-ink text-center text-ivory">
        <div className="container-x">
          <Reveal>
            <p className="mx-auto max-w-5xl font-display text-3xl italic leading-snug md:text-6xl md:leading-[1.15]">
              “The best compliment we ever get is silence — that moment when a room simply stops and feels.”
            </p>
            <p className="mt-8 text-xs uppercase tracking-[0.3em] text-gold">Founder &amp; Creative Director</p>
          </Reveal>
        </div>
      </section>

      <Marquee items={(cats || []).map((c) => c.name)} className="bg-cream py-6 text-ink/70" />

      <section className="section bg-ivory text-center">
        <div className="container-x">
          <Reveal>
            <h2 className="title-lg mx-auto max-w-4xl">See what we have <em className="font-normal italic text-gold">created</em></h2>
            <Link to="/portfolio" className="btn btn-primary mt-10">Explore the portfolio <ArrowUpRight size={16} /></Link>
          </Reveal>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
