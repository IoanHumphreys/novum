// Puts only the files the live site needs into site/, so Cloudflare Pages publishes that folder and nothing
// else (no package.json, build scripts, source or notes). Run by Pages as the build command: `node site.mjs`,
// with site as the output folder. It only copies files already built and committed (npm run build), so the
// release Pages publishes is exactly what was checked and pushed.
// Anything new the site must serve has to be added to FILES below, on purpose.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(root, 'site');
const FILES = ['index.html', '404.html', 'sw.js', 'manifest.json', '_headers', '_redirects', 'dist', 'icons', 'fonts', 'img', '.well-known'];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT);
for (const f of FILES) {
  const from = path.join(root, f);
  if (!fs.existsSync(from)) { if (f !== '_redirects') { console.error(`site.mjs: ${f} is missing`); process.exit(1); } continue; }
  fs.cpSync(from, path.join(OUT, f), { recursive: true });
}
const count = (d) => fs.readdirSync(d, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? count(path.join(d, e.name)) : 1), 0);
console.log(`site/: ${count(OUT)} files ready to publish`);
