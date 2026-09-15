import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

// Generates a 828px-wide WebP variant ("<name>-828w.webp") for every raster
// image >100KB in public/images, and writes src/lib/image-variants.json —
// a manifest of { originalPath: { w: originalWidth, sm: smallPath } } used by
// the responsive <img> helper (src/lib/responsive.ts).

const dir = 'public/images';
const manifest = {};

async function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { await walk(p); continue; }
    if (!/\.(webp|jpg|jpeg|png)$/i.test(e.name) || e.name.includes('-828w')) continue;
    const sm = p.replace(/\.(webp|jpg|jpeg|png)$/i, '-828w.webp');
    if (!fs.existsSync(sm)) {
      if (fs.statSync(p).size < 100 * 1024) continue;
      await sharp(p).resize({ width: 828 }).webp({ quality: 80 }).toFile(sm);
    }
    const m = await sharp(p).metadata();
    const rel = '/' + path.relative('public', p).split(path.sep).join('/');
    const relSm = '/' + path.relative('public', sm).split(path.sep).join('/');
    manifest[rel] = { w: m.width, sm: relSm };
  }
}

await walk(dir);
fs.writeFileSync('src/lib/image-variants.json', JSON.stringify(manifest));
console.log('manifest entries:', Object.keys(manifest).length);
