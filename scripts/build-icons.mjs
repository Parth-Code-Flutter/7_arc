// Builds every app icon from one SVG design.
// Run with: node scripts/build-icons.mjs
import sharp from "sharp";
import { writeFile } from "node:fs/promises";

const BG_TOP = "#1c1c22";
const BG_BOTTOM = "#09090b";

// The 7ARC "7": a slanted top bar and a diagonal stem, in the logo's gold.
const mark = `
  <defs>
    <linearGradient id="bar" x1="112" y1="120" x2="396" y2="196" gradientUnits="userSpaceOnUse">
      <stop stop-color="#ffe390"/><stop offset=".55" stop-color="#f5b324"/><stop offset="1" stop-color="#e48a0b"/>
    </linearGradient>
    <linearGradient id="stem" x1="330" y1="196" x2="170" y2="392" gradientUnits="userSpaceOnUse">
      <stop stop-color="#a95a07"/><stop offset=".28" stop-color="#e08a0c"/><stop offset="1" stop-color="#ffc94a"/>
    </linearGradient>
  </defs>
  <path d="M150 120H396L354 196H112Z" fill="url(#bar)"/>
  <path d="M268 196H354L234 392H148Z" fill="url(#stem)"/>`;

const background = (rounded) => `
  <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="512" gradientUnits="userSpaceOnUse">
    <stop stop-color="${BG_TOP}"/><stop offset="1" stop-color="${BG_BOTTOM}"/>
  </linearGradient></defs>
  ${rounded
    ? `<rect width="512" height="512" rx="116" fill="url(#bg)"/><rect x="4" y="4" width="504" height="504" rx="112" fill="none" stroke="#ffffff" stroke-opacity=".08" stroke-width="8"/>`
    : `<rect width="512" height="512" fill="url(#bg)"/>`}`;

// scale shrinks the mark around the centre (maskable icons need a safe zone).
const svg = ({ rounded, scale = 1 }) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  ${background(rounded)}
  <g transform="translate(256 256) scale(${scale}) translate(-256 -256)">${mark}</g>
</svg>`;

const roundedSvg = svg({ rounded: true });
const png = (source, size) => sharp(Buffer.from(source), { density: 384 }).resize(size, size).png().toBuffer();

// Pack PNG images into a .ico file (ICO supports embedded PNG data).
function ico(images) {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, i) => {
    const entry = 6 + i * 16;
    header.writeUInt8(size >= 256 ? 0 : size, entry);
    header.writeUInt8(size >= 256 ? 0 : size, entry + 1);
    header.writeUInt16LE(1, entry + 4); header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(data.length, entry + 8); header.writeUInt32LE(offset, entry + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map(image => image.data)]);
}

const icoSizes = [16, 32, 48];
const icoImages = await Promise.all(icoSizes.map(async size => ({ size, data: await png(roundedSvg, size) })));

await Promise.all([
  writeFile("src/app/icon.svg", roundedSvg),
  writeFile("src/app/favicon.ico", ico(icoImages)),
  png(svg({ rounded: false, scale: 0.86 }), 180).then(data => writeFile("src/app/apple-icon.png", data)),
  png(roundedSvg, 192).then(data => writeFile("public/icons/icon-192.png", data)),
  png(roundedSvg, 512).then(data => writeFile("public/icons/icon-512.png", data)),
  png(svg({ rounded: false, scale: 0.72 }), 512).then(data => writeFile("public/icons/maskable-512.png", data)),
]);
console.log("Icons written.");
