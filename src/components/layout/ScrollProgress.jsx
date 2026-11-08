import { motion, useScroll, useSpring } from 'framer-motion';

/** Thin accent bar at the very top showing scroll progress. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        transformOrigin: '0%',
        position: 'fixed',
        inset: '0 0 auto 0',
        height: 2,
        background: 'var(--accent)',
        zIndex: 120,
      }}
    />
  );
}
