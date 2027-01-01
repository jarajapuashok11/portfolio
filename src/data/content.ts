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
    name: 'GENERAL ARRANGEMENT PLAN - 1',
    description: 'Ground floor zoning, circulation pathways, and spatial organisation of the adaptive reuse proposal',
    image: '/images/section-06-final-spaces/space-01.png',
    aspect: 'landscape',
  },
  {
    name: 'GENERAL ARRANGEMENT PLAN - 2',
    description: 'Detailed furniture arrangement balancing open collaborative tiers with enclosed focus zones.',
    image: '/images/section-06-final-spaces/space-02.png',
    aspect: 'landscape',
  },
];

export const IMAGES = {
  introduction: [
    '/images/introduction-01.png',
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
    '/images/section-04-development/development-04.png',
  ],

  designDevelopmentGrid: [
    '/images/section-04-development/development-05.png',
    '/images/section-04-development/development-06.png',
    '/images/section-04-development/development-07.png',
    '/images/section-04-development/development-08.png',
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
      image: '/images/section-07-materials/material.png',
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
    '/images/section-09-technical/material-02.png',
     '/images/section-09-technical/material-01.png'
  ],

  renders: [
    '/images/section-11/render-01.png',
    '/images/section-11/render-02.png',
    '/images/section-11/render-03.png',
    '/images/section-11/render-04.png',
    '/images/section-11/render-05.png',
    '/images/section-11/render-06.png',
    '/images/section-11/render-07.png',
    '/images/section-11/render-08.png',
    '/images/section-11/render-09.png',
    '/images/section-11/render-10.png',
    '/images/section-11/render-11.png',
    '/images/section-11/render-12.png',
    '/images/section-11/render-13.png',
    '/images/section-11/render-14.png',
    '/images/section-11/render-15.png',
    '/images/section-11/render-16.png',
  ],

  finalModel: [
    '/images/section-12/model-01.png',
    '/images/section-12/model-02.png',
    '/images/section-12/model-03.png',
    '/images/section-12/model-04.png',
    '/images/section-12/model-05.png',
    '/images/section-12/model-06.png',
    '/images/section-12/model-07.png',
    '/images/section-12/model-08.png',
    '/images/section-12/model-09.png',
    '/images/section-12/model-10.png',
    '/images/section-12/model-11.png',
    '/images/section-12/model-12.png',
    '/images/section-12/model-13.png',
    '/images/section-12/model-14.png',
  ],
  finalProposal: [
  '/images/section-13/image-01.png',
  '/images/section-13/image-02.png',
  '/images/section-13/image-03.png',
  '/images/section-13/image-04.png',
  '/images/section-13/image-05.png',
],
};
