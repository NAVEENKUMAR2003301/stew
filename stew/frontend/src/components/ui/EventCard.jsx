import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Users } from 'lucide-react';
import Img from './Img';
import Reveal from './Reveal';
import { fmtDate } from '../../lib/utils';

export default function EventCard({ event, index = 0, tall = false }) {
  return (
    <Reveal delay={(index % 3) * 0.08}>
      <Link to={`/portfolio/${event.slug}`} className="group block">
        <Img
          src={event.image?.url}
          alt={event.title}
          label={event.title}
          className={`${tall ? 'aspect-[4/5]' : 'aspect-[4/3.4]'} rounded-2xl`}
          imgClassName="transition duration-[1200ms] ease-out group-hover:scale-105"
        />
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-gold-dark">
              {event.category?.name || 'Event'}
              {event.eventDate && <span className="text-stone"> · {fmtDate(event.eventDate)}</span>}
            </p>
            <h3 className="mt-2 text-2xl leading-tight md:text-[1.7rem]">{event.title}</h3>
            <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-stone">
              {event.location && (
                <span className="inline-flex items-center gap-1.5"><MapPin size={14} /> {event.location}</span>
              )}
              {event.guests > 0 && (
                <span className="inline-flex items-center gap-1.5"><Users size={14} /> {event.guests.toLocaleString('en-IN')} guests</span>
              )}
            </p>
          </div>
          <span className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/20 transition group-hover:border-gold group-hover:bg-gold group-hover:text-white">
            <ArrowUpRight size={18} />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
