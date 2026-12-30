// Small pieces shared by the home grid cards.
import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

/** The three-square "staircase" mark beside card titles. */
export const PixelSteps = () => (
  <svg viewBox="0 0 28 28" fill="currentColor" aria-hidden className="card-title__icon">
    <rect x="0" y="18" width="9" height="9" rx="2.5" />
    <rect x="8" y="9" width="10" height="10" rx="2.5" />
    <rect x="18" y="1" width="9" height="9" rx="2.5" />
  </svg>
);

export const CardTitle = ({ id, icon, children }: { id: string; icon?: ReactNode; children: ReactNode }) => (
  <h2 id={id} className="card-title">
    {icon ?? <PixelSteps />}
    {children}
  </h2>
);

/** Opens one of the pop-ups; the hash is handled in App. */
export const MoreLink = ({ href, label, children }: { href: string; label?: string; children: ReactNode }) => (
  <a href={href} className="more-link" aria-label={label}>
    {children}
    <ArrowUpRight aria-hidden />
  </a>
);
