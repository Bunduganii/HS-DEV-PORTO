import { projects } from '../data/projects';
import SectionHeading from '../components/ui/SectionHeading';
import ProjectCard from '../components/projects/ProjectCard';
import './Projects.css';

export default function Projects() {
  return (
    <section id="work" className="section">
      <div className="container">
        <SectionHeading
          index="01"
          label="PORTFOLIO"
          title="Selected work"
          description="A selection of software projects, experiments, and digital solutions I've worked on — from regulatory systems to computer vision."
        />
        <div className="projects__list">
          {projects.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}
