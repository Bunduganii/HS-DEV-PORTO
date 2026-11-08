import { Compass, Cpu, Layers } from 'lucide-react';
import { site } from '../config/site';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/ui/Reveal';
import ThemePortrait from '../components/effects/ThemePortrait';
import './About.css';

const facts = [
  ['Full name', site.fullName],
  ['Degree', 'B.Sc. Software Engineering'],
  ['University', 'Golis University · 2026'],
  ['Location', site.location],
];

const principles = [
  { icon: Layers, title: 'Practical over complex', text: 'Building software that is clear, maintainable and solves the actual problem.' },
  { icon: Cpu, title: 'Applied intelligence', text: 'Exploring how AI and computer vision can automate real, everyday tasks.' },
  { icon: Compass, title: 'Digital transformation', text: 'Helping organisations move paper-based processes into reliable systems.' },
];

export default function About() {
  return (
    <section id="about" className="section section--alt">
      <div className="container">
        <SectionHeading index="02" label="PROFILE" title="Behind the code" />

        <div className="about">
          <Reveal className="about__aside">
            <ThemePortrait />
            <dl className="about__facts">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="mono">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="about__body">
            <Reveal as="blockquote" className="about__quote">
              “I'm a Software Engineering graduate from Golis University, interested in building practical software
              solutions that improve how organizations and businesses operate.”
            </Reveal>
            <Reveal delay={0.1} className="about__text">
              <p>
                My interests include <strong>full-stack development</strong>, <strong>artificial intelligence</strong>,{' '}
                <strong>computer vision</strong>, and <strong>digital transformation</strong>.
              </p>
              <p>
                I enjoy exploring technology, solving problems, and turning ideas into functional applications. From
                2021 to 2024 I worked as a full-stack developer at Hogaan Technology, building web applications, REST
                APIs and databases — experience I now bring to larger systems like the SQCC quality control platform.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="about__principles">
              <p className="mono about__principles-label"><span className="accent">//</span> How I work</p>
              <ol>
                {principles.map(({ icon: Icon, title, text }, i) => (
                  <li key={title}>
                    <span className="about__num mono">0{i + 1}</span>
                    <div>
                      <h3><Icon size={16} className="accent" /> {title}</h3>
                      <p>{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
