import Reveal from './Reveal';
import { cn } from '../../lib/utils';

// <SectionHeading eyebrow="Services" title={<>From concept to <em>celebration</em></>} text="..." center light />
export default function SectionHeading({ eyebrow, title, text, center = false, light = false, className = '' }) {
  return (
    <div className={cn(center && 'mx-auto text-center', 'max-w-3xl', className)}>
      {eyebrow && (
        <Reveal>
          <span className={cn('eyebrow', light && 'text-gold', center && 'justify-center')}>{eyebrow}</span>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2 className={cn('title-lg mt-5 [&_em]:font-normal [&_em]:italic [&_em]:text-gold', light && 'text-ivory')}>{title}</h2>
      </Reveal>
      {text && (
        <Reveal delay={0.16}>
          <p className={cn('mt-6 text-base leading-relaxed md:text-lg', light ? 'text-ivory/70' : 'text-stone')}>{text}</p>
        </Reveal>
      )}
    </div>
  );
}
