import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const manifest = JSON.parse(fs.readFileSync(path.join(root, '.browser-app-manifest.json'), 'utf8'));
if (manifest.schema_version !== 1 || manifest.product !== 'devkit') throw new Error('Invalid browser app manifest identity.');
if (manifest.app?.mode !== 'static' || manifest.app?.enabled !== true || manifest.app?.capabilities?.length !== 0) throw new Error('Browser app must be enabled, static-only and capability-free.');
if (manifest.app.entry !== 'browser/index.html') throw new Error('Unexpected browser app entry.');
const required = [
  'browser/index.html',
  'browser/assets/css/style.css',
  'browser/assets/js/app.js',
  'browser/assets/favicon.svg'
];
for (const file of required) {
  if (!fs.existsSync(path.join(root, file))) throw new Error('Missing browser app file: ' + file);
}
const html = fs.readFileSync(path.join(root, 'browser/index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'browser/assets/css/style.css'), 'utf8');
if (!html.includes('href="assets/css/style.css"') || !html.includes('src="assets/js/app.js"')) throw new Error('Browser entry must load local assets.');
if (css.includes('http://') || css.includes('https://')) throw new Error('Browser CSS must not depend on external font or asset hosts.');
if (/<script[^>]+src=["']https?:/i.test(html)) throw new Error('Browser entry must not load remote scripts.');
if (!html.includes('href="#top"')) throw new Error('Browser brand link must stay within the application.');
console.log('PASS DevKit native browser build contract');
