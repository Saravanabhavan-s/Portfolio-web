'use client';

import { motion, useScroll } from 'framer-motion';

// Driven by a motion value, so scrolling never re-renders React.
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[9998] h-px origin-left will-change-transform"
      style={{ scaleX: scrollYProgress, background: 'var(--color-accent)' }}
    />
  );
}
