import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Img from '../ui/Img';

export default function GalleryStrip() {
  const { data } = useFetch('/gallery?limit=12', []);
  if (!data?.length) return null;

  return (
    <section className="section overflow-hidden bg-ivory">
      <div className="container-x flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading eyebrow="Gallery" title={<>A glimpse into our <em>world</em></>} />
        <Reveal>
          <Link to="/gallery" className="btn btn-outline">Open gallery <ArrowRight size={16} /></Link>
        </Reveal>
      </div>

      {/* every card has the same size so the row is perfectly aligned */}
      <div className="mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 md:gap-6 md:px-10 xl:px-16 [scrollbar-width:thin]">
        {data.map((g) => (
          <Link
            to="/gallery"
            key={g._id}
            className="group w-60 shrink-0 snap-start overflow-hidden rounded-3xl md:w-72"
          >
            <Img
              src={g.image?.url}
              label={g.title || 'Evora'}
              alt={g.title}
              w={800}
              className="aspect-[3/4]"
              imgClassName="transition duration-[1200ms] group-hover:scale-110"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
