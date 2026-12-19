import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

// Generates 414px/828px-wide WebP variants for every raster image >100KB in
// public/images, and writes src/lib/image-variants.json — a manifest used by
// the responsive <img> helper (src/lib/responsive.ts).

const dir = 'public/images';
const manifest = {};

async function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { await walk(p); continue; }
    if (!/\.(webp|jpg|jpeg|png)$/i.test(e.name) || /-(414|828)w\.webp$/i.test(e.name)) continue;
    const xs = p.replace(/\.(webp|jpg|jpeg|png)$/i, '-414w.webp');
    const sm = p.replace(/\.(webp|jpg|jpeg|png)$/i, '-828w.webp');
    if (fs.statSync(p).size < 100 * 1024 && !fs.existsSync(sm)) continue;
    if (!fs.existsSync(xs)) {
      await sharp(p).resize({ width: 414 }).webp({ quality: 78 }).toFile(xs);
    }
    if (!fs.existsSync(sm)) {
      await sharp(p).resize({ width: 828 }).webp({ quality: 80 }).toFile(sm);
    }
    const m = await sharp(p).metadata();
    const rel = '/' + path.relative('public', p).split(path.sep).join('/');
    const relXs = '/' + path.relative('public', xs).split(path.sep).join('/');
    const relSm = '/' + path.relative('public', sm).split(path.sep).join('/');
    manifest[rel] = { w: m.width, xs: relXs, sm: relSm };
  }
}

await walk(dir);
fs.writeFileSync('src/lib/image-variants.json', JSON.stringify(manifest));
console.log('manifest entries:', Object.keys(manifest).length);
