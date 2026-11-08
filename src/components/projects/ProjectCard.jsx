import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { STATUS_LABELS } from '../../data/projects';
import { useTilt } from '../../hooks/useTilt';
import { GithubIcon } from '../ui/BrandIcons';
import Button from '../ui/Button';
import ProjectPreview from './ProjectPreview';
import ScreenshotFrame from './ScreenshotFrame';
import './ProjectCard.css';

export default function ProjectCard({ project, index }) {
  const { style, handlers } = useTilt(6);

  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 60, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="project-card__info">
        <p className="project-card__meta mono">
          <span className="accent">Project {project.number}</span>
          <span>//</span>
          <span>{project.category}</span>
        </p>
        <h3 className="project-card__title">{project.title}</h3>
        <span className={`status status--${project.status} mono`}>{STATUS_LABELS[project.status]}</span>
        <p className="project-card__desc">{project.description}</p>
        <ul className="tags">
          {project.tech.map((t) => <li key={t} className="tag mono">{t}</li>)}
        </ul>
        <div className="project-card__links">
          <Button to={`/projects/${project.slug}`} variant="primary" icon={ArrowRight}>View Details</Button>
          {project.repo ? (
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="project-card__link mono">
              <GithubIcon size={15} /> GitHub
            </a>
          ) : (
            <span className="project-card__link is-off mono" title="Repository not public yet">
              <GithubIcon size={15} /> Repo private
            </span>
          )}
          {project.demo ? (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-card__link mono">
              <ExternalLink size={15} /> Live demo
            </a>
          ) : (
            <span className="project-card__link is-off mono" title="No live demo yet">
              <ExternalLink size={15} /> Demo soon
            </span>
          )}
        </div>
      </div>

      <div className="project-card__visual" {...handlers}>
        <motion.div className="project-card__tilt" style={style}>
          {project.cover ? (
            <ScreenshotFrame image={project.cover} url={project.demo?.replace(/^https?:\/\//, '')} />
          ) : (
            <ProjectPreview type={project.preview} title={project.title} />
          )}
        </motion.div>
      </div>
    </motion.article>
  );
}
