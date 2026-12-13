// Contact sheet of review screenshots: node tools/sheet.mjs <width-prefix> <cols> <out>
import sharp from 'sharp';
import { readdirSync } from 'node:fs';
const [, , prefix, colsArg = '4', out] = process.argv;
const dir = 'C:/Projects/platinum-tints/screenshots/review/';
const files = readdirSync(dir).filter(f => f.startsWith(prefix + '-')).sort();
const cols = Number(colsArg);
const first = await sharp(dir + files[0]).metadata();
const tw = prefix === '1440' ? 720 : 300;
const th = Math.round(first.height * tw / first.width);
const tiles = [];
for (let i = 0; i < files.length; i++) {
  tiles.push({ input: await sharp(dir + files[i]).resize(tw, th).toBuffer(), left: (i % cols) * (tw + 6), top: Math.floor(i / cols) * (th + 6) });
}
const rows = Math.ceil(files.length / cols);
await sharp({ create: { width: cols * (tw + 6), height: rows * (th + 6), channels: 3, background: '#f0f' } }).composite(tiles).jpeg({ quality: 80 }).toFile(out);
console.log(out, files.length);
