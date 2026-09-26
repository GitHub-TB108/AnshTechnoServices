// Generates public/og-image.png (1200x630) for social sharing. Run: npm run og
import sharp from 'sharp';
import fs from 'node:fs';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0a0f24"/><stop offset="1" stop-color="#1b1f5e"/></linearGradient>
    <linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6c63ff"/><stop offset="1" stop-color="#22d3ee"/></linearGradient>
    <radialGradient id="g1" cx=".85" cy=".1" r=".6"><stop offset="0" stop-color="#22d3ee" stop-opacity=".35"/><stop offset="1" stop-color="#22d3ee" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#g1)"/>
  <rect x="80" y="86" width="84" height="84" rx="24" fill="url(#a)"/>
  <path d="M106 150 122 106l16 44M113 134h18" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 0)"/>
  <text x="188" y="142" font-family="Arial, Helvetica, sans-serif" font-size="36" font-weight="700" fill="#fff">Ansh TechnoServices</text>
  <text x="80" y="316" font-family="Arial, Helvetica, sans-serif" font-size="68" font-weight="800" fill="#fff">Websites, software &amp;</text>
  <text x="80" y="396" font-family="Arial, Helvetica, sans-serif" font-size="68" font-weight="800" fill="#22d3ee">growth for your business</text>
  <text x="80" y="480" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="#b6bfe6">Web design · E-commerce · Custom software · Apps · SEO</text>
  <rect x="80" y="530" width="300" height="52" rx="26" fill="#ffb545"/>
  <text x="230" y="565" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="700" fill="#0a0f24">anshtechno.in</text>
  <text x="1120" y="565" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#b6bfe6">Ivy Estate, Wagholi, Pune</text>
</svg>`;

fs.mkdirSync('public', { recursive: true });
await sharp(Buffer.from(svg)).png().toFile('public/og-image.png');
console.log('public/og-image.png written');
