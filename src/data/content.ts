/**
 * Placeholder imagery for the "Behind The Desk" project — the Old Fire Station,
 * Coventry. Replace these URLs with your own photographs and renders.
 */

const px = (id: number, file: string, w = 1600, h = 1067) =>
  `https://images.pexels.com/photos/${id}/${file}?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop&dpr=1`;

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
    image: px(931887, 'pexels-photo-931887.jpeg'),
    aspect: 'landscape',
  },
  {
    name: 'The Waiting Lounge',
    description:
      'A soft threshold between the city and the studio. Low seating, warm white light and the original stone detailing left exposed.',
    image: px(7534185, 'pexels-photo-7534185.jpeg'),
    aspect: 'landscape',
  },
  {
    name: 'Creation Station',
    description:
      'The model-making room: durable surfaces, task lighting at 4000K and open shelving for works in progress.',
    image: px(7046158, 'pexels-photo-7046158.jpeg'),
    aspect: 'landscape',
  },
  {
    name: 'Private Booths',
    description:
      'Enclosed focus rooms for deep work — acoustic linings, dimmable warm light and views back into the main hall.',
    image: px(7688077, 'pexels-photo-7688077.jpeg'),
    aspect: 'landscape',
  },
  {
    name: 'Collaboration Tables',
    description:
      'Long shared tables under the glass-roof bay, where group work happens in full daylight.',
    image: px(6794920, 'pexels-photo-6794920.jpeg'),
    aspect: 'landscape',
  },
  {
    name: 'Interaction Zone',
    description:
      'An informal, colourful corner for conversation and unplanned exchange between teams.',
    image: px(5444194, 'pexels-photo-5444194.jpeg'),
    aspect: 'landscape',
  },
  {
    name: 'The Café',
    description:
      'A social anchor at the heart of the plan — warm white light, timber counters and seating that spills into the lounge.',
    image: px(7046158, 'pexels-photo-7046158.jpeg', 1200, 1600),
    aspect: 'portrait',
  },
  {
    name: 'Quiet Studio',
    description:
      'Desk space for concentrated individual work, arranged in layered terraces inspired by the TerraForm concept.',
    image: px(26202855, 'pexels-photo-26202855.jpeg'),
    aspect: 'landscape',
  },
  {
    name: 'Model-Making Room',
    description:
      'A workshop space equipped for physical modelling, with hard-wearing finishes and generous ventilation.',
    image: px(7688090, 'pexels-photo-7688090.jpeg'),
    aspect: 'landscape',
  },
  {
    name: 'Display & Showcase',
    description:
      'Grape-red accent lighting marks the display walls where work is presented and celebrated.',
    image: px(6794922, 'pexels-photo-6794922.jpeg'),
    aspect: 'landscape',
  },
  {
    name: 'Reading Nook',
    description:
      'A calm corner with layered shelving and stepped seating for rest and informal reading.',
    image: px(6899397, 'pexels-photo-6899397.jpeg'),
    aspect: 'landscape',
  },
  {
    name: 'Resource Library',
    description:
      'Materials, samples and reference publications stored within reach of every workstation.',
    image: px(6794965, 'pexels-photo-6794965.jpeg'),
    aspect: 'landscape',
  },
  {
    name: 'Final Render — Workstations',
    description:
      'The completed main hall: layered workstations under the original roof structure, lit for both focus and gathering.',
    image: px(6378160, 'pexels-photo-6378160.jpeg'),
    aspect: 'landscape',
  },
];

export const IMAGES = {
  history: [
    px(34802817, 'pexels-photo-34802817.jpeg'),
    px(31398713, 'pexels-photo-31398713.jpeg', 1200, 1600),
    px(35297015, 'pexels-photo-35297015.jpeg', 1200, 1600),
    px(6473984, 'pexels-photo-6473984.jpeg', 1200, 1600),
    px(16387453, 'pexels-photo-16387453.jpeg', 1200, 1600),
    px(19159807, 'pexels-photo-19159807.jpeg', 1200, 1600),
  ],
  siteAnalysis: [
    px(6378160, 'pexels-photo-6378160.jpeg'),
    px(36162318, 'pexels-photo-36162318.jpeg'),
    px(5008401, 'pexels-photo-5008401.jpeg'),
    px(6794971, 'pexels-photo-6794971.jpeg'),
  ],
  designDevelopment: [
    px(7688077, 'pexels-photo-7688077.jpeg'),
    px(6899397, 'pexels-photo-6899397.jpeg'),
    px(6794965, 'pexels-photo-6794965.jpeg'),
    px(7688090, 'pexels-photo-7688090.jpeg'),
  ],
  terraform: [
    px(7534185, 'pexels-photo-7534185.jpeg', 1600, 700),
    px(931887, 'pexels-photo-931887.jpeg'),
    px(7046158, 'pexels-photo-7046158.jpeg'),
    px(5444194, 'pexels-photo-5444194.jpeg'),
  ],
  technical: [
    px(6378160, 'pexels-photo-6378160.jpeg', 1600, 700),
    px(26202855, 'pexels-photo-26202855.jpeg'),
    px(6794920, 'pexels-photo-6794920.jpeg'),
    px(6794922, 'pexels-photo-6794922.jpeg'),
  ],
  materials: [
    { label: 'Exposed Brick', image: px(6473984, 'pexels-photo-6473984.jpeg', 900, 900) },
    { label: 'Warm Oak', image: px(7688077, 'pexels-photo-7688077.jpeg', 900, 900) },
    { label: 'Polished Concrete', image: px(5008401, 'pexels-photo-5008401.jpeg', 900, 900) },
    { label: 'Blackened Steel', image: px(12222681, 'pexels-photo-12222681.jpeg', 900, 900) },
    { label: 'Linen & Wool', image: px(931887, 'pexels-photo-931887.jpeg', 900, 900) },
    { label: 'Grape Red Glass', image: px(6794922, 'pexels-photo-6794922.jpeg', 900, 900) },
  ],
};
