// The bottom row of the home grid.
import { useRef, useState, type SVGProps } from 'react';
import { ArrowRight, Box, Code2, Layers, Mail, Play, Send, Settings, Users } from 'lucide-react';
import { LINKS } from '../../data/site';
import { docs, typeStyle, DocViewer, type Doc } from '../DesignDocs';
import { GithubIcon } from '../icons';
import { CardTitle, MoreLink } from './parts';

// Two pills to a row, as in the design.
const SKILL_ROWS = [
  [{ name: 'Game Design', Icon: Users }, { name: 'Unity', Icon: Box }],
  [{ name: 'Level Design', Icon: Layers }, { name: 'Prototyping', Icon: Play }],
  [{ name: 'Gameplay Systems', Icon: Settings }, { name: 'C#', Icon: Code2 }],
];

const BriefcaseIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="card-title__icon">
    <path d="M9 2h6a2 2 0 0 1 2 2v2h3a3 3 0 0 1 3 3v3H1V9a3 3 0 0 1 3-3h3V4a2 2 0 0 1 2-2Zm0 4h6V4H9v2ZM1 14h9v2h4v-2h9v5a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3v-5Z" />
  </svg>
);

const LinkedInLetters = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="2 2 20 20" fill="currentColor" aria-hidden {...props}>
    <path d="M5 3a2.3 2.3 0 1 1 0 4.600A2.3 2.3 0 0 1 5 3ZM3 9h4v12H3V9Zm6.500 0h3.800v1.700c.6-1 1.9-2 3.900-2 4 0 4.800 2.500 4.800 5.800V21h-4v-5.800c0-1.400 0-3.200-2-3.200s-2.400 1.500-2.400 3.100V21H9.500V9Z" />
  </svg>
);

export const AboutCard = () => (
  <section id="about" className="card about" aria-labelledby="about-title">
    <div className="card-head">
      <CardTitle id="about-title">About Me</CardTitle>
      <MoreLink href="#profile" label="More about me">More</MoreLink>
    </div>
    <p className="about__text">
      Game Designer from Mumbai who builds games that ship. Now making hybrid-casual puzzles at RedLine Games.
    </p>
    <img src="/bento/about-art.webp" alt="" className="about__art" width={346} height={115} />
  </section>
);

export const SkillsCard = () => (
  <section id="skills" className="card skills" aria-labelledby="skills-title">
    <div className="card-head">
      <CardTitle id="skills-title">Core Skills</CardTitle>
      <MoreLink href="#skill-tree" label="Open skill tree and tools">Skill tree</MoreLink>
    </div>
    <div className="skills__rows">
      {SKILL_ROWS.map((row, i) => (
        <ul key={i}>
          {row.map(({ name, Icon }) => (
            <li key={name} className="skill">
              <Icon aria-hidden fill={Icon === Play ? 'currentColor' : 'none'} />
              {name}
            </li>
          ))}
        </ul>
      ))}
    </div>
  </section>
);

export const ExperienceCard = () => (
  <section id="experience" className="card experience" aria-labelledby="experience-title">
    <CardTitle id="experience-title" icon={<BriefcaseIcon />}>Experience</CardTitle>
    <div className="experience__row">
      <p className="experience__years">3+ Years</p>
      <MoreLink href="#journey" label="See work history and education">Journey</MoreLink>
    </div>
    <p className="experience__what">Game Design &amp; Development</p>
    <img src="/bento/experience-art.webp" alt="" className="experience__art" width={163} height={118} />
  </section>
);

// Design documents open straight from the home grid.
export const DocsCard = () => {
  const [open, setOpen] = useState<Doc | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const close = () => {
    setOpen(null);
    opener.current?.focus();
  };

  return (
    <section id="docs" className="card docs" aria-labelledby="docs-title">
      <div className="docs__head">
        <CardTitle id="docs-title">Design Docs</CardTitle>
        <MoreLink href="#design-docs" label="View all design documents">View all</MoreLink>
      </div>
      <ul className="docs__list">
        {docs.map(doc => {
          const Icon = typeStyle[doc.type].icon;
          return (
            <li key={doc.key}>
              <button
                type="button"
                title={`${doc.type}: ${doc.title}`}
                onClick={e => {
                  opener.current = e.currentTarget;
                  setOpen(doc);
                }}
              >
                <Icon aria-hidden />
                {doc.title}
              </button>
            </li>
          );
        })}
      </ul>
      {open && <DocViewer doc={open} onClose={close} />}
    </section>
  );
};

const CHANNELS = [
  { label: 'Email', href: `mailto:${LINKS.email}`, Icon: Mail, external: false },
  { label: 'LinkedIn', href: LINKS.linkedin, Icon: LinkedInLetters, external: true },
  { label: 'GitHub', href: LINKS.github, Icon: GithubIcon, external: true },
];

export const ConnectCard = () => (
  <section id="contact" className="card connect" aria-labelledby="connect-title">
    <CardTitle id="connect-title" icon={<Send aria-hidden fill="currentColor" className="card-title__icon" />}>
      Let’s Connect
    </CardTitle>
    <ul className="connect__list">
      {CHANNELS.map(({ label, href, Icon, external }) => (
        <li key={label}>
          <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
            <Icon className="connect__icon" />
            {label}
            <ArrowRight aria-hidden className="connect__arrow" />
          </a>
        </li>
      ))}
    </ul>
    <img src="/bento/connect-art.webp" alt="" className="connect__art" width={179} height={113} />
  </section>
);
