import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const tools = [
  ['json-formatter', 'json'],
  ['base64-encoder-decoder', 'base64'],
  ['url-encoder-decoder', 'url'],
  ['jwt-decoder', 'jwt'],
  ['uuid-generator', 'uuid'],
  ['hash-generator', 'hash'],
  ['timestamp-converter', 'timestamp'],
  ['regex-tester', 'regex'],
  ['html-entity-encoder-decoder', 'html'],
  ['color-converter', 'color']
];
const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const homepage = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(root, 'assets/js/app.js'), 'utf8');
if (!homepage.includes('rel="canonical"') || !homepage.includes('name="robots" content="index,follow')) throw new Error('Homepage SEO metadata is missing.');
if (!homepage.includes('seo-index-links')) throw new Error('Homepage must link to the dedicated tool pages.');
if (!homepage.includes('Doc Sansar') || !homepage.includes('DevKit by Doc Sansar')) throw new Error('Homepage Doc Sansar brand metadata is missing.');
if (!homepage.includes('https://www.docsansar.com/tools/devkit/')) throw new Error('Homepage canonical route must use /tools/devkit/.');
if (!app.includes("new URLSearchParams(location.search).get('tool')")) throw new Error('App must support direct tool selection from SEO pages.');
for (const [slug, key] of tools) {
  const file = path.join(root, slug, 'index.html');
  if (!fs.existsSync(file)) throw new Error('Missing SEO landing page: ' + slug);
  const html = fs.readFileSync(file, 'utf8');
  if (!html.includes('name="robots" content="index,follow')) throw new Error('Indexing directive missing: ' + slug);
  if (!html.includes('rel="canonical"') || !html.includes('https://www.docsansar.com/tools/devkit/' + slug + '/')) throw new Error('Canonical URL missing or incorrect: ' + slug);
  if (!html.includes('../?tool=' + key + '#' + key)) throw new Error('Direct tool launch link missing: ' + slug);
  if (!html.includes('assets/favicon.svg')) throw new Error('Existing DevKit brand favicon missing: ' + slug);
  if (!html.includes('Doc Sansar') || !html.includes('Doc Sansar | DevKit')) throw new Error('Doc Sansar brand metadata missing: ' + slug);
  if (!html.includes('https://www.docsansar.com/tools/devkit/' + slug + '/')) throw new Error('Production canonical route missing: ' + slug);
  if (!sitemap.includes('https://www.docsansar.com/tools/devkit/' + slug + '/')) throw new Error('Sitemap entry missing: ' + slug);
}
if ((sitemap.match(/<loc>/g) || []).length !== tools.length + 1) throw new Error('Sitemap must contain homepage plus ten tool pages.');
console.log('PASS DevKit SEO landing-page contract (' + tools.length + ' pages)');
