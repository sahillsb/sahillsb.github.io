import { ArrowUpRight } from 'lucide-react';
import { FEATURED } from '../../data/site';
import { CardTitle, MoreLink } from './parts';

const WorkCard = () => (
  <section id="work" className="card work" aria-labelledby="work-title">
    <div className="card-head">
      <CardTitle id="work-title">Selected Work</CardTitle>
      <div className="card-head__links">
        <MoreLink href="#projects">All projects</MoreLink>
        <MoreLink href="#design-docs">Design docs</MoreLink>
      </div>
      <p className="work__count">{FEATURED.length} projects</p>
    </div>

    <ul className="work__list">
      {FEATURED.map(project => (
        <li key={project.slug}>
          <a href={`#${project.slug}`} className="project">
            <span className="project__image">
              <img src={`/bento/${project.slug}.webp`} alt="" width={243} height={218} />
            </span>
            <span className="project__body">
              <span className="project__title">{project.title}</span>
              <span className="project__genres">{project.genres.join(' • ')}</span>
              <ArrowUpRight aria-hidden />
            </span>
          </a>
        </li>
      ))}
    </ul>
  </section>
);

export default WorkCard;
