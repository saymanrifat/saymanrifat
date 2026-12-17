import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import pngToIco from 'png-to-ico';
import { site } from '../src/lib/config.ts';

const mark = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 64 64">
<rect width="64" height="64" fill="#38634d"/>
<path fill="none" stroke="#fafaf9" stroke-linecap="round" stroke-width="5" d="M40 21C37 14 21 15 21 24S41 29 41 39S22 50 19 42"/>
<circle cx="49" cy="45" r="3" fill="#b5d6c0"/>
</svg>`;
const icon = (size) => sharp(Buffer.from(mark)).resize(size).png().toBuffer();
await writeFile('public/favicon.svg', mark);
for (const size of [180, 192, 512]) {
  await writeFile(
    'public/' + (size === 180 ? 'apple-touch-icon' : 'icon-' + size) + '.png',
    await icon(size),
  );
}
await writeFile('public/favicon.ico', await pngToIco(await Promise.all([16, 32, 48].map(icon))));
const card = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<rect width="1200" height="630" fill="#fafaf9"/>
<g font-family="Helvetica Neue,Arial,sans-serif">
<text x="80" y="312" font-size="92" font-weight="bold" letter-spacing="-4" fill="#202320">${site.name}<tspan fill="#38634d">.</tspan></text>
<text x="84" y="389" font-size="41" fill="#626660">Software developer in Dhaka, Bangladesh</text>
<text x="84" y="544" font-size="32" fill="#38634d">saymanrifat.com</text>
</g></svg>`;
await sharp(Buffer.from(card))
  .composite([{ input: await icon(96), left: 84, top: 82 }])
  .png()
  .toFile('public/og.png');
