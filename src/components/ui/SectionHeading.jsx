import { motion } from 'framer-motion';
import './SectionHeading.css';

/** "// 01_PORTFOLIO" label + big title + optional side description. */
export default function SectionHeading({ index, label, title, description }) {
  return (
    <header className="section-heading">
      <div>
        <motion.p
          className="section-heading__label mono"
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="accent">//</span> {index}_{label}
        </motion.p>
        {/* The trigger is on the visible <h2>; the clipped inner span slides up via variants */}
        <motion.h2
          className="section-heading__title"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, margin: '-60px' }}
        >
          <motion.span
            variants={{ hidden: { y: '105%' }, shown: { y: 0 } }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {title}
            <span className="accent">.</span>
          </motion.span>
        </motion.h2>
      </div>
      {description && (
        <motion.p
          className="section-heading__desc"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {description}
        </motion.p>
      )}
    </header>
  );
}
