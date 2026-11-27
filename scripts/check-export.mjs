import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, join } from 'node:path';

const root = resolve('out');
function walk(dir) { return readdirSync(dir).flatMap((name) => { const path = join(dir, name); return statSync(path).isDirectory() ? walk(path) : [path]; }); }
assert.ok(existsSync(root), 'Run npm run build before checking the export.');
const pages = walk(root).filter((path) => path.endsWith('.html'));
const titles = new Set();
let checked = 0;
for (const path of pages) {
  const html = readFileSync(path, 'utf8');
  const title = html.match(/<title[^>]*>(.*?)<\/title>/)?.[1];
  assert.ok(title?.includes('Soumil Malhotra'), `${path}: missing personal title`);
  // Next emits both /404.html and /404/index.html for static hosts.
  if (!path.endsWith('/404.html')) { assert.ok(!titles.has(title), `${path}: duplicate title`); titles.add(title); }
  assert.ok(/<html[^>]*lang="en"/.test(html), `${path}: missing document language`);
  assert.ok(/<meta name="description" content="[^"]+"/.test(html), `${path}: missing description`);
  assert.ok(/<link rel="canonical" href="https:\/\/chalhotra.github.io\//.test(html), `${path}: incorrect canonical`);
  assert.ok(/property="og:image"/.test(html), `${path}: missing sharing preview`);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${path}: expected one h1`);
  assert.ok(!/mailto:/.test(html), `${path}: an email must not be published`);
  assert.ok(!/href="\/blog\//.test(html), `${path}: unpublished blog linked`);
  for (const match of html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
    const target = decodeURIComponent(match[1]);
    if (target.startsWith('//')) continue;
    const file = join(root, target);
    assert.ok(existsSync(file) || existsSync(join(file, 'index.html')), `${path}: broken link/asset ${target}`);
    checked++;
  }
}
assert.ok(!existsSync(join(root, 'blog/index.html')), 'Starter blog must not be published');
assert.ok(!existsSync(join(root, 'posts/pre-rendering/index.html')), 'Starter articles must not be published');
const sitemap = readFileSync(join(root, 'sitemap.xml'), 'utf8');
for (const match of sitemap.matchAll(/<loc>https:\/\/chalhotra.github.io([^<]*)<\/loc>/g)) {
  assert.ok(existsSync(join(root, match[1], 'index.html')), `Sitemap points to missing route ${match[1]}`);
}
assert.ok(readFileSync(join(root, 'robots.txt'), 'utf8').includes('https://chalhotra.github.io/sitemap.xml'));
// Update this digest only when intentionally replacing the resume with a new original PDF.
const resumeDigest = createHash('sha256').update(readFileSync(join(root, 'resume/soumil-malhotra.pdf'))).digest('hex');
assert.equal(resumeDigest, '8a331adad89f1a3c0f2954f1ca925fe6d9a7cdd2d77be4ea2b579ff5b6bd3e24', 'Resume must remain byte-for-byte unchanged');
console.log(`PASS: ${pages.length} exported HTML files; ${checked} internal links/assets; unique titles, SEO, sitemap, archived blog, and unchanged resume.`);
