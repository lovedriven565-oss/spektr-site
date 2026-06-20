import sharp from 'sharp';
import { readFileSync } from 'fs';

const inputDir = 'public/images';

const tasks = [
  { input: `${inputDir}/Uborka-podezda-do.png`, output: `${inputDir}/uborka-podezda-do.webp`, width: 1600 },
  { input: `${inputDir}/Uborka-podezda-posle.jpg`, output: `${inputDir}/uborka-podezda-posle.webp`, width: 1600 },
];

for (const t of tasks) {
  const buf = readFileSync(t.input);
  const meta = await sharp(buf).metadata();
  console.log(`${t.input}: ${meta.width}x${meta.height}, ${buf.length} bytes`);

  await sharp(buf)
    .resize({ width: t.width, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(t.output);

  const outBuf = readFileSync(t.output);
  const outMeta = await sharp(outBuf).metadata();
  console.log(`  → ${t.output}: ${outMeta.width}x${outMeta.height}, ${outBuf.length} bytes`);
}

console.log('Done!');
