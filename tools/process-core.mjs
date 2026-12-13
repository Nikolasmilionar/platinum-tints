// Shared image pipeline core: assets/raw/grid (never modified) -> assets/img
// 1. optional crop (fractions), 2. blur number plates (fractions of the cropped image),
// 3. resize to each width, 4. export WebP + JPEG, each kept under 250 kB.
import sharp from 'sharp';
import { mkdirSync, readdirSync } from 'node:fs';

const RAW = 'assets/raw/grid/';
const OUT = 'assets/img/';
mkdirSync(OUT, { recursive: true });
const files = readdirSync(RAW);
const find = id => { const f = files.find(x => x.startsWith(id + '-')); if (!f) throw new Error('no raw ' + id); return f; };

async function prepared(job) {
  let img = sharp(RAW + find(job.src)).rotate();
  const meta = await img.metadata();
  let W = meta.width, H = meta.height;
  if (job.crop) {
    const [x0, y0, x1, y1] = job.crop;
    const left = Math.round(x0 * W), top = Math.round(y0 * H);
    const width = Math.round((x1 - x0) * W), height = Math.round((y1 - y0) * H);
    img = img.extract({ left, top, width, height });
    W = width; H = height;
  }
  let buf = await img.removeAlpha().png().toBuffer();
  const composites = [];
  for (const [x0, y0, x1, y1] of job.plates || []) {
    const left = Math.round(x0 * W), top = Math.round(y0 * H);
    const width = Math.min(W - left, Math.round((x1 - x0) * W)), height = Math.min(H - top, Math.round((y1 - y0) * H));
    const patch = await sharp(buf).extract({ left, top, width, height }).blur(Math.max(14, height / 2.5)).toBuffer();
    composites.push({ input: patch, left, top });
  }
  if (composites.length) buf = await sharp(buf).composite(composites).png().toBuffer();
  return { buf, W, H };
}

const LIMIT = 250 * 1024;
async function encode(pipeline, fmt, file) {
  for (let q = 80; q >= 40; q -= 6) {
    const b = fmt === 'webp' ? await pipeline.clone().webp({ quality: q }).toBuffer()
                             : await pipeline.clone().jpeg({ quality: q, mozjpeg: true }).toBuffer();
    if (b.length <= LIMIT || q <= 46) { await sharp(b).toFile(file); return b.length; }
  }
}

export async function run(jobs) {
  for (const job of jobs) {
    const { buf, W, H } = await prepared(job);
    if (job.plates && job.plates.length) await sharp(buf).jpeg({ quality: 85 }).toFile(`${OUT}_check-${job.out}.jpg`);
    for (const w of job.widths) {
      const width = Math.min(w, W);
      const p = sharp(buf).resize({ width, withoutEnlargement: true });
      const h = Math.round(H * width / W);
      const a = await encode(p, 'webp', `${OUT}${job.out}-${width}.webp`);
      const b = job.webpOnly ? 0 : await encode(p, 'jpg', `${OUT}${job.out}-${width}.jpg`);
      console.log(`${job.out}-${width}  ${width}x${h}  webp ${(a / 1024).toFixed(0)}kB  jpg ${(b / 1024).toFixed(0)}kB`);
    }
  }
}
