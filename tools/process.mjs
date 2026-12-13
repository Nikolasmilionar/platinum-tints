// Platinum Tints & Customs images. Sources: public Instagram @platinumtintsandcustoms,
// downloaded 2026-12-13 with the user's OK (SPEC.md §7). Raw: assets/raw/grid/<index>-<post code>.jpg.
import { run } from './process-core.mjs';
const wall = ['004','005','009','012','014','021','029','030','033','036','040','043','049','051','055','064','067','077','094','095','101','111','124','144'];
await run([
  { src: '054', out: 'hero-xc90', widths: [640, 1280], plates: [[0.93, 0.47, 1, 0.59]] },
  { src: '142', out: 'job-q7', widths: [480, 800] },
  { src: '017', out: 'job-grandland', widths: [480, 800], plates: [[0, 0.62, 0.07, 0.75]] },
  { src: '002', out: 'job-saloon', widths: [480, 800] },
  { src: '164', out: 'job-velar', widths: [480, 800], plates: [[0.84, 0.53, 1, 0.65]] },
  { src: '001', out: 'in-velar-ambient', widths: [480, 720] },
  { src: '084', out: 'in-cla-ambient', widths: [480, 720], crop: [0, 0.05, 1, 0.45] },   // crops drop the burned-in captions
  { src: '085', out: 'in-chr-ambient', widths: [480, 720], crop: [0, 0.12, 1, 0.7] },
  { src: '071', out: 'in-carplay-bmw', widths: [480, 800] },
  { src: '000', out: 'in-carplay-screen', widths: [480, 750] },
  { src: '175', out: 'in-wall-list', widths: [480, 800] },
  ...wall.map((id, i) => ({ src: id, out: `wall-${String(i).padStart(2, '0')}`, widths: [360], crop: id === '051' ? [0, 0.06, 1, 0.46] : [0, 0.1, 1, 0.52] })), // 051: tighter, a plate corner shows at the bottom
]);
