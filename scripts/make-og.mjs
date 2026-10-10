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
  <!-- ATB Software logo mark, original viewBox "76 40 304 312", scaled to 84x84 at position (80,86) -->
  <g transform="translate(80,86) scale(0.269)">
    <path d="M200,80L312.6,145L200,210L87.4,145Z" fill="#F6B21B"/>
    <path d="M87.4,145L200,210L200,340L87.4,275Z" fill="#2B9BD8"/>
    <path d="M200,210L312.6,145L312.6,275L200,340Z" fill="#E8501F"/>
    <path d="M193.02 112.94 205.28 120.01 188.64 129.61 239.18 158.79 223.88 167.61 173.35 138.44 156.71 148.05 144.46 140.97Z" fill="#1D5FA9"/>
    <path d="M156.16 274.97 131.05 260.48 127.03 271.87 109.87 261.97 134.21 198.36 153.19 209.31 177.53 301.03 160.18 291.01ZM151.94 257.93 143.60 224.69 135.36 248.36Z" fill="#fff"/>
    <path d="M283.13 244.88Q283.13 254.61 277.24 263.71Q271.35 272.81 260.80 278.90L229.47 296.99V219.32L259.75 201.84Q270.00 195.92 275.80 198.00Q281.60 200.07 281.60 209.36Q281.60 216.22 278.48 222.56Q275.37 228.89 270.20 233.65Q276.04 231.71 279.59 234.92Q283.13 238.13 283.13 244.88ZM245.85 241.28 256.59 235.09Q260.61 232.76 262.77 229.47Q264.92 226.18 264.92 222.20Q264.92 218.21 262.77 217.36Q260.61 216.50 256.59 218.82L245.85 225.02ZM266.55 251.90Q266.55 247.81 264.21 246.84Q261.86 245.87 257.74 248.25L245.85 255.11V272.26L257.93 265.29Q262.05 262.91 264.30 259.46Q266.55 256.00 266.55 251.90Z" fill="#fff"/>
  </g>
  <text x="188" y="142" font-family="Arial, Helvetica, sans-serif" font-size="36" font-weight="700" fill="#fff">ATB Software</text>
  <text x="80" y="316" font-family="Arial, Helvetica, sans-serif" font-size="68" font-weight="800" fill="#fff">Websites, software &amp;</text>
  <text x="80" y="396" font-family="Arial, Helvetica, sans-serif" font-size="68" font-weight="800" fill="#22d3ee">growth for your business</text>
  <text x="80" y="480" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="#b6bfe6">Web design · E-commerce · Custom software · Apps · SEO</text>
  <rect x="80" y="530" width="300" height="52" rx="26" fill="#ffb545"/>
  <text x="230" y="565" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="700" fill="#0a0f24">atbsoftware.in</text>
  <text x="1120" y="565" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#b6bfe6">Ivy Estate, Wagholi, Pune</text>
</svg>`;

fs.mkdirSync('public', { recursive: true });
await sharp(Buffer.from(svg)).png().toFile('public/og-image.png');
console.log('public/og-image.png written');
