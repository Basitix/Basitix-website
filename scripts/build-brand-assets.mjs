import sharp from 'sharp';
import path from 'node:path';
import fs from 'node:fs';

const SRC = '/home/bigfish/.gemini/antigravity/brain/54e267a3-31e9-437e-8568-fd471656c68c/.user_uploaded/media_1795835687186_15eb0a0b.jpg';
const OUT_DIR = path.resolve('public/images');
fs.mkdirSync(OUT_DIR, { recursive: true });

async function buildLogos() {
  const { data, info } = await sharp(SRC)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const darkBuf = Buffer.alloc(width * height * 4);
  const invBuf = Buffer.alloc(width * height * 4);

  // Convert white background to transparent with smooth antialiased alpha based on luminance
  for (let i = 0; i < width * height; i++) {
    const r = data[i * channels];
    const g = data[i * channels + 1];
    const b = data[i * channels + 2];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    // White (>242) -> alpha 0; dark (<40) -> alpha 255; smooth ramp in between
    let alpha = Math.round(((242 - lum) / (242 - 36)) * 255);
    if (alpha < 0) alpha = 0;
    if (alpha > 255) alpha = 255;

    // Pure #0A0A0A ink for master logo
    darkBuf[i * 4] = 10;
    darkBuf[i * 4 + 1] = 10;
    darkBuf[i * 4 + 2] = 10;
    darkBuf[i * 4 + 3] = alpha;

    // Pure #FFFFFF for inverse logo
    invBuf[i * 4] = 255;
    invBuf[i * 4 + 1] = 255;
    invBuf[i * 4 + 2] = 255;
    invBuf[i * 4 + 3] = alpha;
  }

  // Find vertical split between Latin row and Arabic row by scanning horizontal alpha projections
  const rowCounts = new Array(height).fill(0);
  for (let y = 0; y < height; y++) {
    let c = 0;
    for (let x = 0; x < width; x++) {
      if (darkBuf[(y * width + x) * 4 + 3] > 40) c++;
    }
    rowCounts[y] = c;
  }

  let topStart = 0;
  while (topStart < height && rowCounts[topStart] <= 3) topStart++;
  let topEnd = topStart;
  while (topEnd < height && rowCounts[topEnd] > 3) topEnd++;
  let botStart = topEnd;
  while (botStart < height && rowCounts[botStart] <= 3) botStart++;
  let botEnd = height - 1;
  while (botEnd > botStart && rowCounts[botEnd] <= 3) botEnd--;

  const splitY = Math.floor((topEnd + botStart) / 2);
  console.log({topStart, topEnd, botStart, botEnd, splitY});

  // 1. Stacked Master (black on transparent)
  await sharp(darkBuf, { raw: { width, height, channels: 4 } })
    .trim()
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_DIR, 'logo-stacked.png'));

  // 2. Stacked Inverse (white on transparent)
  await sharp(invBuf, { raw: { width, height, channels: 4 } })
    .trim()
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_DIR, 'logo-stacked-inverse.png'));

  // 3. Latin Wordmark (Basitix) for /en/ header
  const enBuf = await sharp(darkBuf, { raw: { width, height, channels: 4 } })
    .extract({ left: 0, top: 0, width, height: splitY })
    .png().toBuffer();
  await sharp(enBuf)
    .trim()
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_DIR, 'logo-en.png'));

  // 4. Arabic Wordmark (بسيطكس) for /ar/ header
  const arBuf = await sharp(darkBuf, { raw: { width, height, channels: 4 } })
    .extract({ left: 0, top: splitY, width, height: height - splitY })
    .png().toBuffer();
  await sharp(arBuf)
    .trim()
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_DIR, 'logo-ar.png'));

  console.log(`Built brand logos cleanly (splitY=${splitY}, rows=${topStart}-${topEnd} / ${botStart}-${botEnd})`);
}

buildLogos().catch((err) => {
  console.error(err);
  process.exit(1);
});
