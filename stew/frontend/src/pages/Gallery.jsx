import { useState } from 'react';
import useFetch from '../hooks/useFetch';
import PageHeader from '../components/ui/PageHeader';
import Img from '../components/ui/Img';
import Lightbox from '../components/ui/Lightbox';
import Loader from '../components/ui/Loader';
import Reveal from '../components/ui/Reveal';
import CTABanner from '../components/ui/CTABanner';

export default function Gallery() {
  const { data: cats } = useFetch('/categories', []);
  const [cat, setCat] = useState('all');
  const { data: items, loading } = useFetch(`/gallery?category=${cat}`, []);
  const [lb, setLb] = useState(null);

  const images = (items || []).map((g) => ({ url: g.image?.url, title: g.title || g.category?.name }));

  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title={<>Frames from our <em>favourite</em> days</>}
        text="Tap any photo to view it full-screen."
      />
      <section className="section bg-ivory !pt-12 md:!pt-16">
        <div className="container-x">
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0 [scrollbar-width:none]">
            {[{ _id: 'all', slug: 'all', name: 'All' }, ...(cats || [])].map((c) => (
              <button
                key={c._id}
                onClick={() => setCat(c.slug)}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-sm transition ${cat === c.slug ? 'border-ink bg-ink text-ivory' : 'border-ink/20 hover:border-gold hover:text-gold-dark'}`}
              >
                {c.name}
              </button>
            ))}
          </div>

          {loading ? (
            <Loader />
          ) : images.length ? (
            <div className="masonry mt-12">
              {images.map((g, i) => (
                <Reveal key={g.url + i} y={24}>
                  <button onClick={() => setLb(i)} className="group relative block w-full overflow-hidden rounded-2xl">
                    <Img src={g.url} alt={g.title} w={900} className="w-full" imgClassName="!h-auto transition duration-700 group-hover:scale-105" />
                    <span className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/60 to-transparent p-4 text-left text-sm text-white opacity-0 transition group-hover:opacity-100">{g.title}</span>
                  </button>
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="mt-20 text-center text-stone">No photos in this category yet.</p>
          )}
        </div>
        <Lightbox images={images} index={lb} onChange={setLb} />
      </section>
      <CTABanner />
    </>
  );
}
