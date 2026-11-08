import { useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';

/**
 * 3D tilt effect that follows the pointer.
 * Spread the returned `style` and `handlers` onto a motion element
 * whose parent has CSS `perspective`.
 *
 *   const { style, handlers } = useTilt(8);
 *   <motion.div style={style} {...handlers} />
 */
export function useTilt(maxDeg = 8) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const spring = { stiffness: 160, damping: 18, mass: 0.6 };

  const rotateX = useSpring(useTransform(y, [0, 1], [maxDeg, -maxDeg]), spring);
  const rotateY = useSpring(useTransform(x, [0, 1], [-maxDeg, maxDeg]), spring);
  // Position of the moving light glare, in %
  const glareX = useTransform(x, [0, 1], ['0%', '100%']);
  const glareY = useTransform(y, [0, 1], ['0%', '100%']);

  const onPointerMove = (e) => {
    if (reduce || e.pointerType === 'touch') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width);
    y.set((e.clientY - r.top) / r.height);
  };
  const onPointerLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return {
    style: reduce ? {} : { rotateX, rotateY, transformStyle: 'preserve-3d' },
    glare: { '--glare-x': glareX, '--glare-y': glareY },
    handlers: { onPointerMove, onPointerLeave },
  };
}
