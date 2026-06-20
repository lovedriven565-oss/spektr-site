import sharp from 'sharp';
import { unlinkSync } from 'fs';

async function run() {
  await sharp('public/images/мойка-окнон.jpg')
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile('public/images/moika-okon-posle.webp');
  console.log('Created moika-okon-posle.webp');

  unlinkSync('public/images/Мойка-окна.до.jfif');
  console.log('Deleted Мойка-окна.до.jfif');
  unlinkSync('public/images/мойка-окнон.jpg');
  console.log('Deleted мойка-окнон.jpg');
  unlinkSync('convert-windows.mjs');
  console.log('Deleted script');
  unlinkSync('list-files.mjs');
  console.log('Deleted list-files.mjs');
}

run().catch(e => { console.error(e); process.exit(1); });
