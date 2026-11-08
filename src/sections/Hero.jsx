import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Download, MapPin } from 'lucide-react';
import { site } from '../config/site';
import { scrollToSection } from '../utils/scroll';
import { useTilt } from '../hooks/useTilt';
import Button from '../components/ui/Button';
import DotGlobe from '../components/effects/DotGlobe';
import './Hero.css';

const EASE = [0.22, 1, 0.36, 1];
const lines = [
  { text: 'I build digital', accent: false },
  { text: 'solutions that', accent: true },
  { text: 'solve real problems.', accent: false },
];

const code = [
  ['const', ' engineer = {'],
  ['  name', ': "Hamse Saed",'],
  ['  role', ': "Full-Stack Developer",'],
  ['  stack', ': ["React", "Python", "Flask"],'],
  ['  focus', ': "AI & Computer Vision",'],
  ['  location', ': "Somaliland",'],
  ['', '};'],
];

function TerminalCard() {
  const { style, handlers } = useTilt(10);
  return (
    <div className="hero__terminal-wrap" {...handlers}>
      <motion.div
        className="terminal"
        style={style}
        initial={{ opacity: 0, rotateY: -25, rotateX: 10, z: -120 }}
        animate={{ opacity: 1, rotateY: 0, rotateX: 0, z: 0 }}
        transition={{ duration: 1.3, delay: 0.5, ease: EASE }}
      >
        <div className="terminal__bar">
          <span className="pv-dots"><i /><i /><i /></span>
          <span className="mono">engineer.js</span>
          <span className="terminal__live mono"><span className="dot" /> Online</span>
        </div>
        <pre className="terminal__code">
          {code.map(([k, v], i) => (
            <motion.span
              key={i}
              className="terminal__line"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1 + i * 0.12 }}
            >
              <span className="terminal__ln">{String(i + 1).padStart(2, '0')}</span>
              <span className={k === 'const' ? 'tk-kw' : 'tk-key'}>{k}</span>
              <span className="tk-val">{v}</span>
            </motion.span>
          ))}
          <span className="terminal__line">
            <span className="terminal__ln">08</span>
            <span className="terminal__cursor" />
          </span>
        </pre>
        <div className="terminal__chip terminal__chip--a mono">React.js · Python · PostgreSQL</div>
        <div className="terminal__chip terminal__chip--b mono"><MapPin size={12} /> {site.location}</div>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="hero grid-bg">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__content">
          {site.available && (
            <motion.p
              className="hero__status mono"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="dot" /> Available for opportunities
              <span className="hero__status-sep">/</span>
              <span className="hero__status-tz">{site.timezone}</span>
            </motion.p>
          )}

          <h1 className="hero__title" aria-label="I build digital solutions that solve real problems.">
            {lines.map((line, i) => (
              <span key={line.text} className="hero__line" aria-hidden="true">
                <motion.span
                  className={line.accent ? 'accent' : ''}
                  initial={{ y: '110%', rotateX: -40 }}
                  animate={{ y: 0, rotateX: 0 }}
                  transition={{ duration: 1, delay: 0.15 + i * 0.12, ease: EASE }}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
          >
            <p className="hero__roles mono">
              <span>Software Engineer</span><i>·</i><span>Full-Stack Developer</span><i>·</i><span>Exploring AI</span>
            </p>
            <p className="hero__text">
              I design and develop modern applications, intelligent systems, and digital solutions that turn
              complex problems into practical products.
            </p>
            <div className="hero__actions">
              <Button icon={ArrowRight} onClick={() => scrollToSection('work')}>Explore my work</Button>
              <Button href={site.cv} download={site.cvFileName} variant="ghost" icon={Download}>Download CV</Button>
            </div>
          </motion.div>
        </div>

        <div className="hero__visual">
          <DotGlobe className="hero__globe" />
          <TerminalCard />
        </div>
      </div>

      <button type="button" className="hero__scroll mono" onClick={() => scrollToSection('work')} aria-label="Scroll to projects">
        Scroll <ArrowDown size={14} />
      </button>
    </section>
  );
}
