import { hero, landscape, portrait, type Photo } from './photos';

export type Category = 'FASHION' | 'EDITORIAL' | 'PORTRAITS' | 'LIFESTYLE' | 'PERSONAL WORK';

export const categories: ('ALL WORK' | Category)[] = [
  'ALL WORK',
  'FASHION',
  'EDITORIAL',
  'PORTRAITS',
  'LIFESTYLE',
  'PERSONAL WORK',
];

export interface Project {
  slug: string;
  title: string;
  category: Category;
  year: number;
  location: string;
  description: string;
  cover: Photo;
  images: Photo[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: 'editorial-study-01',
    title: 'Editorial Study 01',
    category: 'EDITORIAL',
    year: 2025,
    location: 'Mumbai, India',
    description:
      'A study in restraint. Shot over a single afternoon in a borrowed studio, this series strips fashion back to gesture and light — one subject, one key source, and the quiet space between frames.',
    cover: hero,
    images: [hero, portrait[1], landscape[0], portrait[2], landscape[1], portrait[5]],
    featured: true,
  },
  {
    slug: 'silk-and-shadow',
    title: 'Silk & Shadow',
    category: 'FASHION',
    year: 2025,
    location: 'Mumbai, India',
    description:
      'A couture story built on contrast: flowing silhouettes against hard architectural edges, daylight against near-dark. Fashion photographed the way it is remembered, not always how it looks.',
    cover: portrait[3],
    images: [portrait[3], landscape[2], portrait[4], portrait[7], landscape[8]],
    featured: true,
  },
  {
    slug: 'faces-of-the-city',
    title: 'Faces of the City',
    category: 'PORTRAITS',
    year: 2024,
    location: 'Mumbai, India',
    description:
      'An ongoing portrait series of artists, actors and strangers met across the city. Each sitting is fifteen minutes long; each frame asks the same question — who is looking back?',
    cover: portrait[7],
    images: [portrait[7], portrait[8], portrait[12], portrait[9], portrait[13]],
    featured: true,
  },
  {
    slug: 'monochrome-journals',
    title: 'Monochrome Journals',
    category: 'PERSONAL WORK',
    year: 2024,
    location: 'Mumbai, India',
    description:
      'A personal journal kept in black and white. Not commissioned, not art-directed — just the people and light that pass through a working day, printed heavy and honest.',
    cover: portrait[9],
    images: [portrait[9], portrait[10], portrait[11], portrait[14], landscape[9]],
    featured: true,
  },
  {
    slug: 'golden-hour-diaries',
    title: 'Golden Hour Diaries',
    category: 'LIFESTYLE',
    year: 2024,
    location: 'Bengaluru, India',
    description:
      'Slow mornings and long evenings with people at ease. A lifestyle series about warmth, texture and the unposed hour when daylight turns cinematic.',
    cover: landscape[3],
    images: [landscape[3], landscape[4], landscape[5], landscape[6], portrait[15]],
    featured: true,
  },
  {
    slug: 'noir-studies',
    title: 'Noir Studies',
    category: 'PORTRAITS',
    year: 2023,
    location: 'Mumbai, India',
    description:
      'Studio noir in the classic sense: a single hard source, a black flag and faces allowed to fall half into darkness. A continuing study of what shadow can say.',
    cover: portrait[5],
    images: [portrait[5], portrait[6], portrait[12], portrait[13], portrait[14]],
  },
  {
    slug: 'street-couture',
    title: 'Street Couture',
    category: 'FASHION',
    year: 2023,
    location: 'Mumbai, India',
    description:
      'Couture taken out of the studio and into the street. Shot between traffic and monsoon light, this series treats the pavement as a runway and the city as a fitting room.',
    cover: landscape[7],
    images: [landscape[7], landscape[0], portrait[0], landscape[4], portrait[4]],
  },
  {
    slug: 'after-hours',
    title: 'After Hours',
    category: 'LIFESTYLE',
    year: 2023,
    location: 'Mumbai, India',
    description:
      'The city after midnight: neon, headlamps and slow conversations. A cinematic record of hours most people sleep through.',
    cover: landscape[5],
    images: [landscape[5], landscape[6], landscape[9], portrait[2]],
  },
  {
    slug: 'chromatic-dreams',
    title: 'Chromatic Dreams',
    category: 'PERSONAL WORK',
    year: 2022,
    location: 'Mumbai, India',
    description:
      'An experiment in colour as emotion — saturated gels, deep shadow and colour-blocked styling. Personal work made purely for the pleasure of the frame.',
    cover: portrait[15],
    images: [portrait[15], landscape[8], portrait[4], landscape[7]],
  },
];

export const projectFor = (slug: string | undefined) =>
  projects.find((pr) => pr.slug === slug);

export const relatedProjects = (current: Project, count = 2) =>
  projects.filter((pr) => pr.slug !== current.slug && pr.category === current.category)
    .concat(projects.filter((pr) => pr.slug !== current.slug && pr.category !== current.category))
    .slice(0, count);

export const featuredProjects = projects.filter((pr) => pr.featured);
