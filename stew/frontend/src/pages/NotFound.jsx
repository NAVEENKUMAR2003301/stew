import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-cream pt-32">
      <div className="container-x text-center">
        <p className="font-display text-[10rem] italic leading-none text-gold md:text-[16rem]">404</p>
        <h1 className="title-md -mt-4">This page left the party early.</h1>
        <p className="mx-auto mt-4 max-w-md text-stone">The page you are looking for does not exist or has moved.</p>
        <Link to="/" className="btn btn-primary mt-8">Back to home</Link>
      </div>
    </section>
  );
}
