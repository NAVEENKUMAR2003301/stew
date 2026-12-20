import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import Reveal from './Reveal';
import { useSite } from '../../context/SiteContext';
import { whatsappLink } from '../../lib/utils';

export default function CTABanner({ title, text, type }) {
  const { settings } = useSite();
  return (
    <section className="px-4 pb-20 md:px-8 md:pb-28">
      <Reveal>
        <div className="relative mx-auto max-w-[92rem] overflow-hidden rounded-[2rem] bg-wine px-6 py-20 text-center text-ivory md:rounded-[3rem] md:py-28 grain">
          <div className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-gold/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-96 w-96 rounded-full bg-gold/20 blur-3xl" />
          <div className="relative mx-auto max-w-3xl">
            <span className="eyebrow justify-center text-gold">Let’s begin</span>
            <h2 className="title-lg mt-5 [&_em]:italic [&_em]:text-gold">
              {title || <>Ready to plan your <em>perfect</em> event?</>}
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ivory/75 md:text-lg">
              {text || 'Tell us your idea — a wedding, a birthday, a launch or a concert. We will reply within 24 hours with a plan and a quote.'}
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to={type ? `/contact?type=${encodeURIComponent(type)}` : '/contact'} className="btn btn-gold">
                Plan Your Event <ArrowUpRight size={16} />
              </Link>
              <a href={whatsappLink(settings.whatsapp)} target="_blank" rel="noreferrer" className="btn btn-light">
                <MessageCircle size={16} /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
