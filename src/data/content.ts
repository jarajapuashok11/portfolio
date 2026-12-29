export interface Space {
  name: string;
  description: string;
  image: string;
  aspect: 'portrait' | 'landscape';
}

/**
 * Only list files that currently exist in public/images.
 * Section 06 contains two final-space images in the supplied project.
 */
export const SPACES: Space[] = [
  {
    name: 'Private Working Booths',
    description: 'Enclosed settings for focused work and acoustic privacy.',
    image: '/images/section-06-final-spaces/space-01.png',
    aspect: 'landscape',
  },
  {
    name: 'Social Interaction Zone',
    description: 'A relaxed setting for informal exchange and connection.',
    image: '/images/section-06-final-spaces/space-02.png',
    aspect: 'landscape',
  },
];

export const IMAGES = {
  introduction: [
    '/images/section-01/introduction-01.png',
  ],

  history: [
    '/images/section-02-history/history-01.png',
    '/images/section-02-history/history-02.png',
    '/images/section-02-history/history-03.png',
  ],

  siteAnalysis: [
    '/images/section-03-site-analysis/site-analysis-01.png',
    '/images/section-03-site-analysis/site-analysis-02.png',
    '/images/section-03-site-analysis/site-analysis-03.png',
  ],

  designDevelopment: [
    '/images/section-04-development/development-01.png',
    '/images/section-04-development/development-02.png',
    '/images/section-04-development/development-03.png',
    '/images/section-04-development/development-04.png',
  ],

  terraform: [
    '/images/section-05-terraform/terraform-01.png',
    '/images/section-05-terraform/terraform-02.png',
    '/images/section-05-terraform/terraform-03.png',
    '/images/section-05-terraform/terraform-04.png',
  ],

  finalSpaces: SPACES.map((space) => space.image),

  materials: [
    {
      label: 'Material Study 01',
      image: '/images/section-07-materials/material-01.png',
    },
    {
      label: 'Material Study 02',
      image: '/images/section-07-materials/material-02.png',
    },
  ],

  lighting: [
    '/images/section-08-lighting/lighting-01.png',
    '/images/section-08-lighting/lighting-02.png',
  ],

  technical: [
    '/images/section-09-technical/technical-01.png',
    '/images/section-09-technical/technical-02.png',
    '/images/section-09-technical/technical-03.png',
    '/images/section-09-technical/technical-04.png',
    '/images/section-09-technical/technical-05.png',
    '/images/section-09-technical/technical-06.png',
    '/images/section-09-technical/technical-07.png',
    '/images/section-09-technical/technical-08.png',
    '/images/section-09-technical/technical-09.png',
    '/images/section-09-technical/technical-10.png',
    '/images/section-09-technical/technical-11.png',
  ],

  // The supplied project did not contain a separate section-10 image set.
  // These two gallery files are copies of the two actual final-space images.
  gallery: [
    '/images/section-10-gallery/gallery-01.png',
    '/images/section-10-gallery/gallery-02.png',
  ],
};
