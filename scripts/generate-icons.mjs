import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const outDir = path.resolve("public/icons");
fs.mkdirSync(outDir, { recursive: true });

const svg = `
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#7C3AED"/>
      <stop offset="100%" stop-color="#00D4FF"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="128" fill="#050816"/>
  <rect x="48" y="48" width="416" height="416" rx="104" fill="url(#g)" opacity="0.2"/>
  <path d="M256 120L288 224L392 256L288 288L256 392L224 288L120 256L224 224Z" fill="url(#g)"/>
</svg>`;

await sharp(Buffer.from(svg)).resize(192, 192).png().toFile(path.join(outDir, "icon-192.png"));
await sharp(Buffer.from(svg)).resize(512, 512).png().toFile(path.join(outDir, "icon-512.png"));
console.log("Generated PWA icons in public/icons/");
