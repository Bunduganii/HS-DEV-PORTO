import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { useTilt } from '../../hooks/useTilt';
import { site } from '../../config/site';
import './ThemePortrait.css';

/**
 * Two-sided 3D photo card.
 * Front = night photo (dark theme), back = daytime photo (light theme).
 * Switching the theme flips the card 180° in 3D. The card also tilts
 * toward the pointer.
 */
function Photo({ src, alt, eager }) {
  return (
    <picture>
      <source srcSet={`${src}.webp`} type="image/webp" />
      <img src={`${src}.jpg`} alt={alt} width="640" height="800" loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </picture>
  );
}

export default function ThemePortrait() {
  const { theme } = useTheme();
  const { style, glare, handlers } = useTilt(7);
  const alt = `Portrait of ${site.fullName}`;

  return (
    <div className="portrait" {...handlers}>
      <motion.div className="portrait__tilt" style={{ ...style, ...glare }}>
        <motion.div
          className="portrait__flipper"
          initial={false}
          animate={{ rotateY: theme === 'dark' ? 0 : 180 }}
          transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
        >
          <div className="portrait__face portrait__face--front">
            <Photo src={site.images.dark} alt={alt} eager />
          </div>
          <div className="portrait__face portrait__face--back">
            <Photo src={site.images.light} alt={alt} eager />
          </div>
        </motion.div>
        <div className="portrait__glare" aria-hidden="true" />
        <div className="portrait__badge mono">
          <span className="portrait__dot" /> Hargeisa · {theme === 'dark' ? 'Night' : 'Day'} mode
        </div>
      </motion.div>
    </div>
  );
}
