import { work } from '../data.js';
import SectionHead from './SectionHead.jsx';
import { covers } from './Covers.jsx';
import { ArrowDiagonal } from './Icons.jsx';

const pad = (n) => String(n).padStart(2, '0');

function WorkCard({ project, index }) {
  const Cover = covers[project.cover];
  return (
    <article className="work-card" aria-label={`${project.title}, project ${index + 1}`}>
      <div className="work-cover">
        {project.image ? (
          <img
            className="work-img"
            src={project.image}
            alt={project.imageAlt || project.title}
            loading="lazy"
            decoding="async"
          />
        ) : Cover ? (
          <Cover />
        ) : null}
        <span className="work-no" aria-hidden="true">
          {pad(index + 1)}
        </span>
      </div>
      <div className="work-body">
        <p className="p-meta mono">
          <span>{project.year}</span>
          <span>{project.type}</span>
        </p>
        <h3>
          {project.title} <ArrowDiagonal />
        </h3>
        <p className="desc">{project.description}</p>
        <ul className="tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <a className="go link" href={project.link} target="_blank" rel="noopener noreferrer">
          View project
        </a>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section className="sec work-sec" id="work">
      <div className="wrap">
        <SectionHead kicker={work.kicker} title={work.title} />
        <p className="work-hint mono">Three selected projects · 2025–2026</p>
        <div className="work-grid">
          {work.projects.map((project, index) => (
            <WorkCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
