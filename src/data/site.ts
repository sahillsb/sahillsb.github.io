// Contact links and the three projects featured on the home grid.

export const LINKS = {
  email: 'sahilbapardekar01@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sahil-bapardekar-5b1b8b210/',
  github: 'https://github.com/sahillsb',
  resume: '/resume.pdf',
};

export interface FeaturedProject {
  /** Also the pop-up link (#slug) and the image name (/bento/slug.webp). */
  slug: string;
  title: string;
  genres: string[];
  description?: string;
}

// Images are concept art. Replace public/bento/<slug>.webp with real screenshots when ready.
export const FEATURED: FeaturedProject[] = [
  {
    slug: 'hue-havoc',
    title: 'Hue Havoc',
    genres: ['3D', 'Action', 'Defense'],
    description: 'A 3D tower defense with colour-based combat.',
  },
  { slug: 'pipe-foundry', title: 'Pipe Foundry', genres: ['Puzzle', 'Routing'] },
  { slug: 'colour-overlap', title: 'Colour Overlap', genres: ['Puzzle', 'Colour Mix'] },
];
