import { motion } from 'framer-motion';
import { skillGroups } from '../data/skills';
import { useTilt } from '../hooks/useTilt';
import SectionHeading from '../components/ui/SectionHeading';
import './Skills.css';

function SkillCard({ group, index }) {
  const { style, handlers } = useTilt(5);
  return (
    <motion.div
      className="skill-wrap"
      initial={{ opacity: 0, y: 40, rotateX: 15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      {...handlers}
    >
      <motion.article className="skill-card" style={style}>
        <header className="skill-card__head mono">
          <span>Category {group.id}</span>
          <span className="accent">{group.label}</span>
        </header>
        <h3 className="skill-card__title">{group.title}</h3>
        <ul className="skill-card__list">
          {group.skills.map((s) => (
            <li key={s.name}>
              <span>{s.name}</span>
              <span className="mono">{s.note}</span>
            </li>
          ))}
        </ul>
      </motion.article>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section grid-bg">
      <div className="container">
        <SectionHeading
          index="03"
          label="CAPABILITIES"
          title="Tools of the trade"
          description="Languages, frameworks and tools I use to build software — organised by area, without made-up percentage bars."
        />
        <div className="skills__grid">
          {skillGroups.map((g, i) => <SkillCard key={g.id} group={g} index={i} />)}
        </div>
      </div>
    </section>
  );
}
