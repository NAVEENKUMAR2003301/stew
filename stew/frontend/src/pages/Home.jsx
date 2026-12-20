import useFetch from '../hooks/useFetch';
import Hero from '../components/home/Hero';
import Marquee from '../components/ui/Marquee';
import Intro from '../components/home/Intro';
import EventTypes from '../components/home/EventTypes';
import Experience from '../components/home/Experience';
import FeaturedEvents from '../components/home/FeaturedEvents';
import AboutTeaser from '../components/home/AboutTeaser';
import WhyUs from '../components/home/WhyUs';
import Packages from '../components/home/Packages';
import Testimonials from '../components/home/Testimonials';
import GalleryStrip from '../components/home/GalleryStrip';
import Faq from '../components/home/Faq';
import CTABanner from '../components/ui/CTABanner';

export default function Home() {
  const { data: cats } = useFetch('/categories', []);
  const list = cats || [];

  return (
    <>
      <Hero />
      <Marquee items={list.map((c) => c.name)} className="bg-gold py-5 text-white" />
      <Intro />
      <EventTypes cats={list} />
      <Experience />
      <FeaturedEvents />
      <AboutTeaser />
      <WhyUs />
      <Packages />
      <Testimonials />
      <GalleryStrip />
      <Faq />
      <CTABanner />
    </>
  );
}
