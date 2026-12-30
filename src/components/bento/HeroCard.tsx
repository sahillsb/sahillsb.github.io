import { Download } from 'lucide-react';
import { LINKS } from '../../data/site';

const HeroCard = () => (
  <section className="card hero" aria-labelledby="hero-title">
    <svg viewBox="0 0 22 32" fill="currentColor" aria-hidden className="hero__mark">
      <rect x="0" y="0" width="10" height="10" rx="3" />
      <rect x="11" y="11" width="11" height="10" rx="3" />
      <rect x="0" y="22" width="10" height="10" rx="3" />
    </svg>

    <div className="hero__copy">
      <h1 id="hero-title">
        <span>I design games </span>
        <span>that feel good </span>
        <span>
          to{' '}
          <em>
            play
            <svg viewBox="0 0 150 14" preserveAspectRatio="none" aria-hidden>
              <path d="M2 12 C45 3 100 1 148 5 C102 5 55 8 2 12Z" />
            </svg>
          </em>
          <span className="hero__dot">.</span>
        </span>
      </h1>
      <p className="hero__role">Game Designer <span aria-hidden>•</span> Unity Developer</p>
      <a href={LINKS.resume} download="Sahil-Bapardekar-Resume.pdf" className="resume-button">
        <Download aria-hidden />
        Download Resume
      </a>
    </div>

    <img src="/bento/hero-art.webp" alt="" className="hero__art" width={364} height={412} fetchPriority="high" />
  </section>
);

export default HeroCard;
