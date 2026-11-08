import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Info } from 'lucide-react';
import { getProject, projects, STATUS_LABELS } from '../data/projects';
import { GithubIcon } from '../components/ui/BrandIcons';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';
import ProjectPreview from '../components/projects/ProjectPreview';
import ScreenshotFrame from '../components/projects/ScreenshotFrame';
import { useTilt } from '../hooks/useTilt';
import NotFound from './NotFound';
import './ProjectDetails.css';

function Block({ n, title, children }) {
  return (
    <Reveal as="section" className="pd-block">
      <h2 className="pd-block__title"><span className="mono accent">{n}</span>{title}</h2>
      <div className="pd-block__body">{children}</div>
    </Reveal>
  );
}

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = getProject(slug);
  const { style, handlers } = useTilt(6);

  useEffect(() => {
    if (project) document.title = `${project.title} — Hamse Saed`;
  }, [project]);

  if (!project) return <NotFound />;

  const idx = projects.indexOf(project);
  const next = projects[(idx + 1) % projects.length];

  return (
    <article className="pd">
      <header className="pd-hero grid-bg">
        <div className="container">
          <Link to="/#work" className="pd-back mono"><ArrowLeft size={14} /> All projects</Link>
          <motion.p className="mono pd-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <span className="accent">Project {project.number}</span> // {project.category}
          </motion.p>
          <motion.h1
            className="pd-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {project.title}
          </motion.h1>
          <div className="pd-summary">
            <span className={`status status--${project.status} mono`}>{STATUS_LABELS[project.status]}</span>
            <ul className="tags">{project.tech.map((t) => <li key={t} className="tag mono">{t}</li>)}</ul>
          </div>
          <div className="pd-actions">
            {project.repo ? (
              <Button href={project.repo} variant="ghost" icon={GithubIcon}>View repository</Button>
            ) : (
              <span className="pd-na mono"><GithubIcon size={14} /> Repository not public yet</span>
            )}
            {project.demo ? (
              <Button href={project.demo} icon={ExternalLink}>Live demo</Button>
            ) : (
              <span className="pd-na mono"><ExternalLink size={14} /> No live demo yet</span>
            )}
          </div>
        </div>
      </header>

      <div className="container pd-layout">
        <div className="pd-visual" {...handlers}>
          <motion.div style={style} className="pd-visual__tilt">
            {project.cover ? (
              <ScreenshotFrame image={project.cover} url={project.demo?.replace(/^https?:\/\//, '')} />
            ) : (
              <ProjectPreview type={project.preview} title={project.title} />
            )}
          </motion.div>
          <p className="pd-note mono">
            <Info size={13} /> {project.cover ? 'Real screenshot of the project.' : 'Illustration of the concept, not a real screenshot.'}
          </p>
        </div>

        <div className="pd-content">
          <Block n="01" title="Overview"><p>{project.overview}</p></Block>
          <Block n="02" title="Problem statement"><p>{project.problem}</p></Block>
          <Block n="03" title="Objectives">
            <ul className="pd-list">{project.objectives.map((o) => <li key={o}><CheckCircle2 size={16} />{o}</li>)}</ul>
          </Block>
          <Block n="04" title="My contribution"><p>{project.contribution}</p></Block>
          <Block n="05" title="Technologies">
            <ul className="tags">{project.tech.map((t) => <li key={t} className="tag mono">{t}</li>)}</ul>
          </Block>
          <Block n="06" title="Implementation details">
            <ul className="pd-list">{project.implementation.map((o) => <li key={o}><ArrowRight size={16} />{o}</li>)}</ul>
          </Block>
          <Block n="07" title="Screenshots">
            {project.screenshots.length ? (
              <div className="pd-shots">
                {project.screenshots.map((s) => <img key={s.src} src={s.src} alt={s.alt} loading="lazy" />)}
              </div>
            ) : (
              <p className="pd-placeholder mono">Screenshots will be added here.</p>
            )}
          </Block>
          <Block n="08" title="Challenges & solutions">
            <div className="pd-challenges">
              {project.challenges.map((c) => (
                <div key={c.challenge} className="pd-challenge">
                  <p><span className="mono">Challenge</span>{c.challenge}</p>
                  <p><span className="mono accent">Solution</span>{c.solution}</p>
                </div>
              ))}
            </div>
          </Block>
        </div>
      </div>

      <div className="container">
        <Link to={`/projects/${next.slug}`} className="pd-next">
          <span className="mono">Next project</span>
          <strong>{next.title}</strong>
          <ArrowRight size={28} />
        </Link>
      </div>
    </article>
  );
}
