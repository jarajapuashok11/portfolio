
const localPhoto = (
  id: number,
  url: string,
  alt: string,
) => ({
  id,
  url,
  full: url,
  alt,
});

export type Photo = ReturnType<typeof localPhoto>;

export const p = localPhoto;

/* Hero + featured */
export const hero: Photo = localPhoto(
  1001,
  '/home-hero.png',
  'Interior design portfolio background',
);

/* Portrait images */
export const portrait: Photo[] = [
  localPhoto(1, '/images/section-01/introduction-01.png', 'Interior designer portrait'),
  localPhoto(2, '/images/section-01/introduction-01.png', 'Interior design portrait'),
];

/* Landscape images */
export const landscape: Photo[] = [
  localPhoto(1, '/images/section-05-terraform/terraform-01.png', 'TerraForm design concept'),
  localPhoto(2, '/images/section-05-terraform/terraform-02.png', 'Interior design development'),
  localPhoto(3, '/images/section-05-terraform/terraform-03.png', 'Behind The Desk interior project'),
  localPhoto(4, '/images/section-05-terraform/terraform-04.png', 'Spatial design development'),
];

/* Photographer portrait */
export const photographer: Photo = localPhoto(
  1002,
  '/images/section-01/introduction-01.png',
  'Interior designer portrait',
);
