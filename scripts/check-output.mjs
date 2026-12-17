import assert from 'node:assert/strict';
import { readFileSync, globSync } from 'node:fs';

const read = (path) => readFileSync('dist/' + path, 'utf8');
const origin = 'https://www.saymanrifat.com';
const sitemap = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const pages = globSync('**/*.html', { cwd: 'dist' }).filter((path) => path !== '404.html');
assert.equal(pages.length, sitemap.length, 'Sitemap size differs from generated pages');
assert.ok(read('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'));
assert.match(read('404.html'), /name="robots" content="noindex"/);
const titles = new Set();
const descriptions = new Set();
for (const file of pages) {
  const url = origin + '/' + (file === 'index.html' ? '' : file.slice(0, -5));
  const html = read(file);
  assert.ok(sitemap.includes(url), 'Missing sitemap entry for ' + url);
  assert.deepEqual(
    [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((m) => m[1]),
    [url],
    file,
  );
  assert.ok(html.includes('property="og:url" content="' + url + '"'), file);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(/name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title), 'Missing or duplicate title in ' + file);
  assert.ok(
    description && !descriptions.has(description),
    'Missing or duplicate description in ' + file,
  );
  titles.add(title);
  descriptions.add(description);
  if (file.startsWith('writing/'))
    assert.ok(read('rss.xml').includes('<link>' + url + '</link>'), file);
}
console.log('Verified metadata and feed coverage for ' + pages.length + ' pages.');
