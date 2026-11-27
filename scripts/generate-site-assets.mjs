import { writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { site } from '../data/site.mjs';

// Keep saved project description pages unlisted.
const paths = ['/', '/projects/', '/research/', '/about/'];
writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((path) => `  <url><loc>${site.url}${path}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#151618"/><text x="80" y="133" font-family="Georgia,serif" font-size="78" fill="#e7e8eb">Ω</text><path d="M80 181H1120" stroke="#30343b"/><text x="80" y="290" font-family="monospace" font-size="60" font-weight="bold" fill="#e7e8eb">Soumil Malhotra<tspan fill="#83b7ff">.</tspan></text><text x="80" y="359" font-family="monospace" font-size="24" fill="#a9adb5">Mathematics and Computing · IIT Roorkee</text><text x="80" y="465" font-family="monospace" font-size="25" fill="#83b7ff">Software. Systems. Machine learning.</text><text x="80" y="550" font-family="monospace" font-size="20" fill="#959ba6">chalhotra.github.io</text></svg>`;
await sharp(Buffer.from(svg)).png().toFile('public/social-preview.png');
await sharp('public/favicon.svg').resize(180,180).png().toFile('public/apple-touch-icon.png');
// PNG fallback for browsers that do not use SVG favicons.
await sharp('public/favicon.svg').resize(32,32).png().toFile('public/favicon-32.png');
