import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import Cursor      from './components/Cursor';
import Overlay     from './components/Overlay';
import About       from './components/About';
import QuestLog    from './components/QuestLog';
import Projects    from './components/Projects';
import DesignDocs  from './components/DesignDocs';
import Skills      from './components/Skills';
import Inventory   from './components/Inventory';
import Header      from './components/bento/Header';
import HeroCard    from './components/bento/HeroCard';
import WorkCard    from './components/bento/WorkCard';
import { AboutCard, SkillsCard, DocsCard, ExperienceCard, ConnectCard } from './components/bento/InfoCards';
import { FEATURED, type FeaturedProject } from './data/site';

const ConceptPanel = ({ project }: { project: FeaturedProject }) => (
  <article className="concept">
    <img src={`/bento/${project.slug}.webp`} alt={`${project.title} concept art`} width={243} height={218} />
    <h2>{project.title}</h2>
    <p className="concept__genres">{project.genres.join(' • ')}</p>
    {project.description && <p>{project.description}</p>}
    <p className="concept__note">Concept art</p>
  </article>
);

// Links such as /#projects open the matching pop-up.
const PANELS: Record<string, { label: string; narrow?: boolean; content: ReactNode }> = {
  '#projects':    { label: 'All projects', content: <Projects /> },
  '#design-docs': { label: 'Design documents', content: <DesignDocs /> },
  '#journey':     { label: 'Work history and education', content: <QuestLog /> },
  '#profile':     { label: 'About Sahil', content: <About /> },
  '#skill-tree':  { label: 'Skills and tools', content: <><Skills /><Inventory /></> },
  ...Object.fromEntries(FEATURED.map(project => [
    `#${project.slug}`,
    { label: project.title, narrow: true, content: <ConceptPanel project={project} /> },
  ])),
};

function App() {
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    // The cards don't exist yet when the browser first looks for /#contact and friends.
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const closePanel = useCallback(() => {
    history.replaceState(null, '', window.location.pathname + window.location.search);
    setHash('');
  }, []);

  const panel = PANELS[hash];

  return (
    <MotionConfig reducedMotion="user">
      <Cursor />
      <div className="bento-page" id="home" inert={!!panel}>
        <Header />
        <main className="bento-grid">
          <HeroCard />
          {/* design documents come first: straight after the intro on phones and tablets */}
          <DocsCard />
          <WorkCard />
          <AboutCard />
          <SkillsCard />
          <ExperienceCard />
          <ConnectCard />
        </main>
        <footer className="bento-footer">
          <span className="rule" aria-hidden />
          <p>Sahil Bapardekar © {new Date().getFullYear()}</p>
          <span className="rule" aria-hidden />
        </footer>
      </div>

      {panel && (
        <Overlay key={hash} label={panel.label} narrow={panel.narrow} onClose={closePanel}>
          {panel.content}
        </Overlay>
      )}
    </MotionConfig>
  );
}

export default App;
