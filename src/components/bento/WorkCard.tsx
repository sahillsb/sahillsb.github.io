import { ArrowUpRight } from 'lucide-react';
import { FEATURED } from '../../data/site';
import { projects } from '../Projects';
import { CardTitle, MoreLink } from './parts';

const WorkCard = () => (
  <section id="work" className="card work" aria-labelledby="work-title">
    <div className="card-head">
      <CardTitle id="work-title">Selected Work</CardTitle>
      <div className="card-head__links">
        <MoreLink href="#projects">All projects</MoreLink>
      </div>
      <p className="work__count">{FEATURED.length} projects</p>
    </div>

    <ul className="work__list">
      {FEATURED.map(({ key, image }) => {
        const project = projects.find(p => p.key === key)!;
        return (
          <li key={key}>
            <a href={`#${key}`} className="project">
              <span className="project__image">
                <img src={image} alt="" width={243} height={218} />
              </span>
              <span className="project__body">
                <span className="project__title">{project.title.split(':')[0]}</span>
                <span className="project__genres">{project.category}</span>
                <ArrowUpRight aria-hidden />
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  </section>
);

export default WorkCard;
