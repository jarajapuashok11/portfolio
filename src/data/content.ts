
export interface Space {
  name: string;
  description: string;
  image: string;
  aspect: 'portrait' | 'landscape';
}

export const SPACES: Space[] = [
  {
    name: 'Arrival & Welcome',
    description:
      'The entrance keeps the fire-station scale intact — original brick, warm timber and a single reception desk under the arched opening.',
    image: '/images/section-06-final-spaces/space-01.png',
    aspect: 'landscape',
  },
  {
    name: 'The Waiting Lounge',
    description:
      'A soft threshold between the city and the studio. Low seating, warm white light and the original stone detailing left exposed.',
    image: '/images/section-06-final-spaces/space-02.png',
    aspect: 'landscape',
  },
  {
    name: 'Creation Station',
    description:
      'The model-making room: durable surfaces, task lighting at 4000K and open shelving for works in progress.',
    image: '/images/section-06-final-spaces/space-03.png',
    aspect: 'landscape',
  },
  {
    name: 'Private Booths',
    description:
      'Enclosed focus rooms for deep work — acoustic linings, dimmable warm light and views back into the main hall.',
    image: '/images/section-06-final-spaces/space-04.png',
    aspect: 'landscape',
  },
  {
    name: 'Collaboration Tables',
    description:
      'Long shared tables under the glass-roof bay, where group work happens in full daylight.',
    image: '/images/section-06-final-spaces/space-05.png',
    aspect: 'landscape',
  },
  {
    name: 'Interaction Zone',
    description:
      'An informal, colourful corner for conversation and unplanned exchange between teams.',
    image: '/images/section-06-final-spaces/space-06.png',
    aspect: 'landscape',
  },
  {
    name: 'The Café',
    description:
      'A social anchor at the heart of the plan — warm white light, timber counters and seating that spills into the lounge.',
    image: '/images/section-06-final-spaces/space-07.png',
    aspect: 'portrait',
  },
  {
    name: 'Quiet Studio',
    description:
      'Desk space for concentrated individual work, arranged in layered terraces inspired by the TerraForm concept.',
    image: '/images/section-06-final-spaces/space-08.png',
    aspect: 'landscape',
  },
  {
    name: 'Model-Making Room',
    description:
      'A workshop space equipped for physical modelling, with hard-wearing finishes and generous ventilation.',
    image: '/images/section-06-final-spaces/space-09.png',
    aspect: 'landscape',
  },
  {
    name: 'Display & Showcase',
    description:
      'Grape-red accent lighting marks the display walls where work is presented and celebrated.',
    image: '/images/section-06-final-spaces/space-10.png',
    aspect: 'landscape',
  },
  {
    name: 'Reading Nook',
    description:
      'A calm corner with layered shelving and stepped seating for rest and informal reading.',
    image: '/images/section-06-final-spaces/space-11.png',
    aspect: 'landscape',
  },
  {
    name: 'Resource Library',
    description:
      'Materials, samples and reference publications stored within reach of every workstation.',
    image: '/images/section-06-final-spaces/space-12.png',
    aspect: 'landscape',
  },
  {
    name: 'Final Render — Workstations',
    description:
      'The completed main hall: layered workstations under the original roof structure, lit for both focus and gathering.',
    image: '/images/section-06-final-spaces/space-13.png',
    aspect: 'landscape',
  },
];

export const IMAGES = {
  history: [
    '/images/section-02-history/history-01.png',
    '/images/section-02-history/history-02.png',
    '/images/section-02-history/history-03.png',
    '/images/section-02-history/history-04.png',
    '/images/section-02-history/history-05.png',
    '/images/section-02-history/history-06.png',
  ],

  siteAnalysis: [
    '/images/section-03-site-analysis/site-analysis-01.png',
    '/images/section-03-site-analysis/site-analysis-02.png',
    '/images/section-03-site-analysis/site-analysis-03.png',
    '/images/section-03-site-analysis/site-analysis-04.png',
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

  materials: [
    {
      label: 'Exposed Brick',
      image: '/images/section-07-materials/material-01.png',
    },
    {
      label: 'Warm Oak',
      image: '/images/section-07-materials/material-02.png',
    },
    {
      label: 'Polished Concrete',
      image: '/images/section-07-materials/material-03.png',
    },
    {
      label: 'Blackened Steel',
      image: '/images/section-07-materials/material-04.png',
    },
    {
      label: 'Linen & Wool',
      image: '/images/section-07-materials/material-05.png',
    },
    {
      label: 'Grape Red Glass',
      image: '/images/section-07-materials/material-06.png',
    },
  ],
};
