import { motion } from 'framer-motion';

// Scroll-reveal wrapper. <Reveal delay={0.1} y={40}>...</Reveal>
export default function Reveal({ children, delay = 0, y = 36, x = 0, className = '', as = 'div', once = true }) {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
