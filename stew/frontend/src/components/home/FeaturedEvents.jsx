import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import SectionHeading from '../ui/SectionHeading';
import EventCard from '../ui/EventCard';
import Reveal from '../ui/Reveal';

export default function FeaturedEvents() {
  const { data: events } = useFetch('/events?featured=true&limit=6', []);
  if (!events?.length) return null;

  return (
    <section className="section bg-ivory">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured events"
            title={<>Moments that took <em>everyone’s</em> breath away</>}
          />
          <Reveal>
            <Link to="/portfolio" className="btn btn-outline">View full portfolio <ArrowRight size={16} /></Link>
          </Reveal>
        </div>

        {/* equal columns + equal image ratio = perfectly aligned rows */}
        <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((e, i) => (
            <EventCard key={e._id} event={e} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
