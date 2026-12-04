// Regenerates public/og.png (1200x630 share image) and public/apple-touch-icon.png.
// Run: node scripts/make-images.mjs
import sharp from 'sharp';

const bands = `
  <g transform="rotate(-45)" fill="#211f1f" stroke="#211f1f" stroke-width="3" stroke-linejoin="round">
    <path d="M-52.82-31.5A61.5 61.5 0 0 1 52.82-31.5Z"/>
    <path d="M-59.33-16.2H59.33A61.5 61.5 0 0 1 59.33 16.2H-59.33A61.5 61.5 0 0 1-59.33-16.2Z"/>
    <path d="M52.82 31.5A61.5 61.5 0 0 1-52.82 31.5Z"/>
  </g>`;

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#fcfbf7"/>
  <g transform="translate(600 235) scale(1.75)">${bands}</g>
  <text x="600" y="455" text-anchor="middle" font-family="Georgia, serif" font-size="62" fill="#211f1f">Frontier AI</text>
  <text x="600" y="527" text-anchor="middle" font-family="Georgia, serif" font-size="62" fill="#211f1f">Safety Institute</text>
</svg>`;

const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180">
  <rect width="180" height="180" fill="#fcfbf7"/>
  <g transform="translate(90 90) scale(1.05)">${bands}</g>
</svg>`;

import { writeFileSync } from 'node:fs';

const png = (size) => sharp(Buffer.from(icon), { density: 72 * (size / 180) * 2 }).resize(size, size).png().toBuffer();

await sharp(Buffer.from(og)).png().toFile('public/og.png');
writeFileSync('public/apple-touch-icon.png', await png(180));

// Browser-tab icons: the mark alone on a transparent background, in the site's
// ink for light mode and white for dark mode. The page picks one by colour scheme.
const tab = (color) => `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180">
  <g transform="translate(90 90) scale(1.3)">${bands.replaceAll('#211f1f', color)}</g>
</svg>`;
const tabPng = (color, size) =>
  sharp(Buffer.from(tab(color)), { density: 72 * (size / 180) * 2 }).resize(size, size).png().toBuffer();
for (const [name, color] of [['light', '#211f1f'], ['dark', '#ffffff']]) {
  writeFileSync(`public/favicon-${name}-48.png`, await tabPng(color, 48));
  writeFileSync(`public/favicon-${name}-96.png`, await tabPng(color, 96));
}
writeFileSync('public/icon-192.png', await png(192));
writeFileSync('public/icon-512.png', await png(512));

// favicon.ico: a one-image ICO wrapping the 48px PNG, for browsers and crawlers that ask for /favicon.ico
const p48 = await png(48);
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2); // type: icon
head.writeUInt16LE(1, 4); // one image
head.writeUInt8(48, 6); // width
head.writeUInt8(48, 7); // height
head.writeUInt16LE(1, 10); // colour planes
head.writeUInt16LE(32, 12); // bits per pixel
head.writeUInt32LE(p48.length, 14);
head.writeUInt32LE(22, 18); // image data offset
writeFileSync('public/favicon.ico', Buffer.concat([head, p48]));

console.log('wrote share image and icons to public/');
