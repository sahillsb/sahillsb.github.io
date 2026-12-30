import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import Cursor      from './components/Cursor';
import Overlay     from './components/Overlay';
import About       from './components/About';
import QuestLog    from './components/QuestLog';
import Projects, { projects, ProjectModal } from './components/Projects';
import DesignDocs  from './components/DesignDocs';
import Skills      from './components/Skills';
import Inventory   from './components/Inventory';
import Header      from './components/bento/Header';
import HeroCard    from './components/bento/HeroCard';
import WorkCard    from './components/bento/WorkCard';
import { AboutCard, SkillsCard, DocsCard, ExperienceCard, ConnectCard } from './components/bento/InfoCards';
import { FEATURED } from './data/site';

// Links such as /#projects open the matching pop-up.
const PANELS: Record<string, { label: string; content: ReactNode }> = {
  '#projects':    { label: 'All projects', content: <Projects /> },
  '#design-docs': { label: 'Design documents', content: <DesignDocs /> },
  '#journey':     { label: 'Work history and education', content: <QuestLog /> },
  '#profile':     { label: 'About Sahil', content: <About /> },
  '#skill-tree':  { label: 'Skills and tools', content: <><Skills /><Inventory /></> },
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
  // /#faug and friends open that project's own page.
  const featured = projects.find(p => `#${p.key}` === hash && FEATURED.some(f => f.key === p.key));

  return (
    <MotionConfig reducedMotion="user">
      <Cursor />
      <div className="bento-page" id="home" inert={!!panel || !!featured}>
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
        <Overlay key={hash} label={panel.label} onClose={closePanel}>
          {panel.content}
        </Overlay>
      )}
      {featured && <ProjectModal key={hash} project={featured} onClose={closePanel} />}
    </MotionConfig>
  );
}

export default App;
