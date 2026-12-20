// Builds optimized portrait assets from Dharun's original photo in public/assets.
// Keeps the original photo intact (no background removal, no facial edits).
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const SRC = 'public/assets/dharun-profile.jpeg';
const OUT = 'public/assets';
mkdirSync(OUT, { recursive: true });

for (const w of [1100, 720, 420]) {
  await sharp(SRC)
    .resize({ width: w, withoutEnlargement: true })
    .webp({ quality: 88 })
    .toFile(`${OUT}/portrait-${w}.webp`);
}

// Social share image (1200x630) on a dark backdrop
const portrait = await sharp(SRC).resize({ height: 630 }).toBuffer();
const portraitMask = Buffer.from(
  `<svg width="642" height="630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="white" stop-opacity="0"/>
        <stop offset="28%" stop-color="white" stop-opacity="1"/>
        <stop offset="100%" stop-color="white" stop-opacity="1"/>
      </linearGradient>
    </defs>
    <rect width="642" height="630" fill="url(#fade)"/>
  </svg>`,
);
const { width: pw, height: ph } = await sharp(portrait).metadata();
const maskedPortrait = await sharp(portrait)
  .ensureAlpha()
  .composite([
    {
      input: await sharp(portraitMask).resize(pw, ph).toBuffer(),
      blend: 'dest-in',
    },
  ])
  .png()
  .toBuffer();

await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#07070a' } })
  .composite([
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <defs><radialGradient id="g" cx="78%" cy="45%" r="45%"><stop offset="0" stop-color="#e5132b" stop-opacity="0.45"/><stop offset="1" stop-color="#e5132b" stop-opacity="0"/></radialGradient></defs>
        <rect width="1200" height="630" fill="url(#g)"/>
      </svg>`),
    },
    { input: maskedPortrait, gravity: 'east' },
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <text x="72" y="295" font-family="Impact, 'Arial Narrow', sans-serif" font-size="82" fill="#f4f1ec" letter-spacing="3">DHARUN KUMAR</text>
        <text x="78" y="348" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="26" fill="#ff3d5a" letter-spacing="16">THE SERIES</text>
        <text x="78" y="416" font-family="Helvetica, Arial, sans-serif" font-weight="600" font-size="18" fill="#a7a6ad" letter-spacing="5">FULL STACK DEVELOPER • B.TECH IT • JAVA</text>
      </svg>`),
    },
  ])
  .jpeg({ quality: 86 })
  .toFile(`${OUT}/og-image.jpg`);
console.log('images built');
