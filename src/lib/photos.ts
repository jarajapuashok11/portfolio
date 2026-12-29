/**
 * Local image library. Every entry points at a file in /public so the
 * images resolve at runtime; indices are kept dense because pages access
 * portrait[0..15] and landscape[0..9] directly.
 */

export const p = (
  id: number,
  url: string,
  alt: string,
) => ({
  id,
  url,
  full: url,
  alt,
});

const localPhoto = p;

export type Photo = ReturnType<typeof localPhoto>;

/* Hero + featured */
<div className="absolute inset-0">
  <img
    src="/hero.png"
    alt="Interior design portfolio background"
    className="h-full w-full object-cover"
  />

  <div className="absolute inset-0 bg-white/65" />
</div>

/* Portrait images (indices 0–15 all in use) */
export const portrait: Photo[] = [
  localPhoto(1, '/images/introduction-01.png', 'Interior designer portrait'),
  localPhoto(2, '/space-01.png', 'Final proposed space — interior render'),
  localPhoto(3, '/space-02.png', 'Final proposed space — interior render'),
  localPhoto(4, '/terraform-01.png', 'TerraForm design concept'),
  localPhoto(5, '/terraform-02.png', 'TerraForm layered landscape study'),
  localPhoto(6, '/terraform-03.png', 'TerraForm concept development'),
  localPhoto(7, '/terraform-04.png', 'TerraForm concept development'),
  localPhoto(8, '/material-01.png', 'Material palette study'),
  localPhoto(9, '/material-02.png', 'Material palette study'),
  localPhoto(10, '/lighting-01.png', 'Lighting strategy study'),
  localPhoto(11, '/lighting-02.png', 'Lighting strategy study'),
  localPhoto(12, '/development-01.png', 'Design development study'),
  localPhoto(13, '/development-02.png', 'Design development study'),
  localPhoto(14, '/development-03.png', 'Design development study'),
  localPhoto(15, '/development-04.png', 'Design development study'),
  localPhoto(16, '/history-01.png', 'Old Fire Station building history'),
];

/* Landscape images (indices 0–9 all in use) */
export const landscape: Photo[] = [
  localPhoto(1, '/site-analysis-01.png', 'Site analysis study'),
  localPhoto(2, '/site-analysis-02.png', 'Site analysis study'),
  localPhoto(3, '/site-analysis-03.png', 'Site analysis study'),
  localPhoto(4, '/history-02.png', 'Old Fire Station building history'),
  localPhoto(5, '/history-03.png', 'Old Fire Station building history'),
  localPhoto(6, '/technical-01.png', 'Technical drawing'),
  localPhoto(7, '/technical-02.png', 'Technical drawing'),
  localPhoto(8, '/technical-03.png', 'Technical drawing'),
  localPhoto(9, '/technical-04.png', 'Technical drawing'),
  localPhoto(10, '/technical-05.png', 'Technical drawing'),
];

/* Designer portrait */
export const photographer: Photo = localPhoto(
  1002,
  '/images/introduction-01.png',
  'Interior designer portrait',
);
