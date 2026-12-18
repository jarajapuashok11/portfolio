/**
 * Curated placeholder photography from Pexels, grouped by natural aspect ratio
 * so nothing is ever cropped or stretched. Replace these URLs with your own
 * photographs — every image on the site flows through projects.ts.
 */

const px = (id: number, file: string, w: number, h: number, alt: string) => ({
  id,
  url: `https://images.pexels.com/photos/${id}/${file}?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop&dpr=1`,
  full: `https://images.pexels.com/photos/${id}/${file}?auto=compress&cs=tinysrgb&w=1800&dpr=1`,
  alt,
});

export type Photo = ReturnType<typeof px>;

export const p = px;

/* Hero + featured */
export const hero = px(
  1066171,
  'pexels-photo-1066171.jpeg',
  1600,
  2000,
  'Moody studio portrait of a model in dramatic directional light',
);

/* Portrait (2:3) */
export const portrait: Photo[] = [
  px(1066171, 'pexels-photo-1066171.jpeg', 1000, 1500, 'Artistic portrait of a fashionable model in a moody studio setting'),
  px(28863302, 'pexels-photo-28863302.jpeg', 1000, 1500, 'Moody portrait with dramatic lighting and shadow play'),
  px(23911182, 'pexels-photo-23911182.jpeg', 1000, 1500, 'Studio portrait illuminated by a single spotlight'),
  px(7697685, 'pexels-photo-7697685.jpeg', 1000, 1500, 'Model in a designer gown posing against a grey background'),
  px(8342914, 'pexels-photo-8342914.jpeg', 1000, 1500, 'Low-light portrait with elegant, cinematic shadows'),
  px(5577552, 'pexels-photo-5577552.jpeg', 1000, 1500, 'Grayscale close-up with expressive eyes'),
  px(17757919, 'pexels-photo-17757919.jpeg', 1000, 1500, 'Black and white portrait with tousled hair'),
  px(14862030, 'pexels-photo-14862030.jpeg', 1000, 1500, 'Striking monochrome close-up portrait'),
  px(5542500, 'pexels-photo-5542500.jpeg', 1000, 1500, 'Intense monochrome portrait'),
  px(6189206, 'pexels-photo-6189206.jpeg', 1000, 1500, 'Minimalist black and white portrait, eyes closed'),
  px(7616119, 'pexels-photo-7616119.jpeg', 1000, 1500, 'Dramatic monochrome portrait embracing elegance'),
  px(10292947, 'pexels-photo-10292947.jpeg', 1000, 1500, 'Contemplative black and white portrait'),
  px(14538485, 'pexels-photo-14538485.jpeg', 1000, 1500, 'Artistic grayscale close-up conveying depth'),
  px(19851473, 'pexels-photo-19851473.jpeg', 1000, 1500, 'Intense portrait capturing emotion in a gaze'),
  px(8556182, 'pexels-photo-8556182.jpeg', 1000, 1500, 'Monochrome portrait highlighting expressive features'),
  px(3917726, 'pexels-photo-3917726.jpeg', 1000, 1500, 'Stylish young man with a camera in a studio'),
];

/* Landscape (3:2) */
export const landscape: Photo[] = [
  px(31305470, 'pexels-photo-31305470.jpeg', 1200, 800, 'Stylish woman in a black dress against architecture'),
  px(8536331, 'pexels-photo-8536331.png', 1200, 800, 'Elegant vintage dressing with gloves, lit by a spotlight'),
  px(5582421, 'pexels-photo-5582421.jpeg', 1200, 800, 'Fashion model in white against a stark backdrop'),
  px(36163627, 'pexels-photo-36163627.jpeg', 1200, 800, 'Walking a rainy city street in a leather jacket'),
  px(16077169, 'pexels-photo-16077169.jpeg', 1200, 800, 'Fur coat under moody night lights'),
  px(7354622, 'pexels-photo-7354622.jpeg', 1200, 800, 'Cinematic night scene against a city backdrop'),
  px(40090758, 'pexels-photo-40090758.jpeg', 1200, 800, 'Night drive under dramatic interior light'),
  px(39438824, 'pexels-photo-39438824.jpeg', 1200, 800, 'Urban portrait with modern fashion styling'),
  px(14867446, 'pexels-photo-14867446.jpeg', 1200, 800, 'Studio fashion composition in vibrant colour'),
  px(39521437, 'pexels-photo-39521437.jpeg', 1200, 800, 'Mirror reflection in moody, cinematic light'),
];

/* Photographer portrait */
export const photographer = px(
  16029825,
  'pexels-photo-16029825.jpeg',
  1000,
  1500,
  'Portrait of the photographer holding a camera in a studio',
);
