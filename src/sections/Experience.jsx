import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import { timeline } from '../data/experience';
import SectionHeading from '../components/ui/SectionHeading';
import './Experience.css';

export default function Experience() {
  const ref = useRef(null);
  // The timeline line "draws" itself as you scroll through the section
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <SectionHeading
          index="04"
          label="TRAJECTORY"
          title="Experience & education"
          description="A timeline of my academic background and professional software engineering experience."
        />

        <ol className="timeline" ref={ref}>
          <div className="timeline__track" aria-hidden="true">
            <motion.div className="timeline__progress" style={{ scaleY }} />
          </div>

          {timeline.map((item, i) => {
            const Icon = item.type === 'education' ? GraduationCap : Briefcase;
            return (
              <motion.li
                key={item.org}
                className="timeline__item"
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="timeline__period mono">{item.period}</div>
                <span className="timeline__node" aria-hidden="true"><Icon size={14} /></span>
                <article className="timeline__card">
                  <header className="timeline__head">
                    <div>
                      <h3>{item.org}</h3>
                      <p className="accent">{item.role}</p>
                    </div>
                    <span className="timeline__badge mono">{item.badge}</span>
                  </header>
                  <p className="timeline__desc">{item.description}</p>
                  {item.points.length > 0 && (
                    <ul className="timeline__points">
                      {item.points.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                  )}
                </article>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
