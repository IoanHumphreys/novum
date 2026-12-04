// Builds the app for the live site: `npm run build`.
//
// The code you edit stays in js/, styles.css and vendor/. This bundles and minifies it into dist/ (one main
// file, plus a small file for each screen that loads only when it's opened), then points index.html and the
// service worker's offline list at the new files. Commit dist/ along with your changes: Cloudflare Pages
// serves the repo as it is, with no build step of its own.
//
// `npm run check` builds and then fails if dist/, index.html or sw.js changed, i.e. someone forgot to build
// before committing. The GitHub check runs it on every push.
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const OUT = 'dist';
const check = process.argv.includes('--check');
const kb = (n) => `${(n / 1024).toFixed(1)} KB`;

// Keep the previous release's files for one more release. A phone still running it (the update arrives
// while the app is open) can then still load the screens it hasn't opened yet, instead of finding them gone.
// The previous release is the newest commit whose sw.js has a different VERSION (so rebuilding is repeatable).
// Keeps the last TWO releases, not one: a release that only went to preview (never live) would otherwise be "previous"
// and the live release's files would be dropped (happened with v164, Dec 2026). For each, the newest commit with it.
function previousRelease(count = 2) {
  const out = [];
  try {
    const ver = (t) => (t.match(/const VERSION = '([^']+)'/) || [])[1];
    const seen = new Set([ver(fs.readFileSync('sw.js', 'utf8'))]);
    for (const h of execSync('git log --format=%H -n 80 -- sw.js', { encoding: 'utf8' }).split(/\r?\n/).filter(Boolean)) {
      const t = execSync(`git show ${h}:sw.js`, { encoding: 'utf8' });
      const v = ver(t);
      if (seen.has(v)) continue;
      seen.add(v);
      out.push({ commit: h, files: (t.match(/'dist\/[^']+'/g) || []).map((x) => x.slice(1, -1)) });
      if (out.length === count) break;
    }
  } catch { /* no git history: keep nothing extra */ }
  return out;
}
const prevs = previousRelease();
// Files never to keep or put back, even from an earlier release: they held something that had to come off the site
// (c-GLUVQZBN.js: the seller's home address in the Terms of Sale, removed at the owner's request on 4 Dec 2026).
const NEVER = new Set(['dist/c-GLUVQZBN.js']);
const keep = new Set(prevs.flatMap((p) => p.files).filter((f) => !NEVER.has(f)));
const commitOf = (f) => prevs.find((p) => p.files.includes(f))?.commit;
for (const f of fs.existsSync(OUT) ? fs.readdirSync(OUT) : []) if (!keep.has(`${OUT}/${f}`)) fs.rmSync(path.join(OUT, f), { force: true });
// Put back any of the previous release's files that are missing (an earlier build, run before sw.js's VERSION was
// bumped, treats the release before that as "previous" and deletes the current live files). Taken from git as committed.
fs.mkdirSync(OUT, { recursive: true });
for (const f of keep) {
  if (fs.existsSync(f) || !commitOf(f)) continue;
  try { fs.writeFileSync(f, execSync(`git show ${commitOf(f)}:${f}`, { maxBuffer: 64 * 1024 * 1024 })); } catch { /* not in git: nothing to restore */ }
}

// The release name (sw.js VERSION), shown at the bottom of Profile. Files keep content-based names, so an update only
// downloads the files that changed. (v99-v103 put the release name in every file, renaming all of them each time, which
// made every update download the whole app. Missing files now get a real 404 that nothing caches, so it isn't needed.)
const RELEASE = (fs.readFileSync('sw.js', 'utf8').match(/const VERSION = '([^']+)'/) || [])[1] || 'dev';

// The app: js/app.js and everything it imports. Each import('./x.js') becomes its own file.
// FRESH_NAMES: change it (r1 → r2 …) to give every built file a new name. Use it when Cloudflare's edge near
// someone has kept a "not found" for a file (asked for a moment before a deploy reached it): new names dodge it.
const FRESH_NAMES = 'r1';
const app = await esbuild.build({
  entryPoints: ['js/app.js'], bundle: true, splitting: true, format: 'esm', minify: true,
  target: 'es2020', outdir: OUT, entryNames: '[name]-[hash]', chunkNames: 'c-[hash]',
  legalComments: 'eof', metafile: true, logLevel: 'warning', charset: 'utf8', banner: { js: `/*${FRESH_NAMES}*/` },
  // The release name, shown at the bottom of Profile (with whether the offline copy is running)
  define: { __RELEASE__: JSON.stringify(RELEASE) },
});
// boot.js runs first as a plain script (before modules), so it's minified on its own
const boot = await esbuild.build({
  entryPoints: ['js/boot.js'], bundle: false, minify: true, target: 'es2020',
  outdir: OUT, entryNames: '[name]-[hash]', metafile: true, logLevel: 'warning', charset: 'utf8',
});
// Styles: minified only (no target, so modern CSS such as color-mix() is left alone)
const css = await esbuild.build({
  entryPoints: ['styles.css'], bundle: false, minify: true,
  outdir: OUT, entryNames: '[name]-[hash]', metafile: true, logLevel: 'warning', charset: 'utf8',
});

const outs = (r) => Object.keys(r.metafile.outputs).map((p) => p.replace(/\\/g, '/'));
const appFiles = outs(app);
const main = appFiles.find((p) => app.metafile.outputs[p]?.entryPoint === 'js/app.js');
const bootFile = outs(boot)[0];
const cssFile = outs(css)[0];

// Every file the app needs before its first screen: the main script and everything it imports, all the way down
const startupJs = [main];
for (let i = 0; i < startupJs.length; i++) {
  for (const imp of app.metafile.outputs[startupJs[i]]?.imports || []) {
    const p = imp.path.replace(/\\/g, '/');
    if (imp.kind === 'import-statement' && !startupJs.includes(p)) startupJs.push(p);
  }
}

// index.html: point at the new files
let index = fs.readFileSync('index.html', 'utf8');
const swap = (re, to, what) => { if (!re.test(index)) throw new Error(`index.html: couldn't find the ${what} tag`); index = index.replace(re, to); };
swap(/<link rel="stylesheet" href="[^"]*">/, `<link rel="stylesheet" href="${cssFile}">`, 'stylesheet');
// One modulepreload per start-up file, so the phone asks for them all at once instead of finding each import only
// after the file above it has arrived (a round trip per layer on a mobile connection). Cloudflare also sends these
// early, as Link headers.
swap(/<link rel="modulepreload" href="[^"]*">(?:\s*<link rel="modulepreload" href="[^"]*">)*/, startupJs.map((f) => `<link rel="modulepreload" href="${f}">`).join('\n  '), 'modulepreload');
swap(/<script src="[^"]*boot[^"]*"><\/script>/, `<script src="${bootFile}"></script>`, 'boot script');
swap(/<script type="module" src="[^"]*"><\/script>/, `<script type="module" src="${main}"></script>`, 'app script');
fs.writeFileSync('index.html', index);

// sw.js: the offline copy is every built file plus the icons already listed
let sw = fs.readFileSync('sw.js', 'utf8');
const m = sw.match(/const ASSETS = \[\n([\s\S]*?)\n\];/);
if (!m) throw new Error('sw.js: couldn\'t find the ASSETS list');
const icons = m[1].split('\n').map((l) => l.trim().replace(/^'|',?$/g, '')).filter((f) => f.startsWith('icons/'));
const assets = ['./', 'manifest.json', cssFile, bootFile, main, ...appFiles.filter((f) => f !== main && f.endsWith('.js')).sort(), ...icons];
sw = sw.replace(m[0], `const ASSETS = [\n  // Written by build.mjs: edit the icons here, the rest is replaced on every build\n${assets.map((f) => `  '${f}',`).join('\n')}\n];`);
sw = sw.replace(/\n  \/\/ Written by build\.mjs[^\n]*\n(?=  \/\/ Written by build\.mjs)/, '\n');
fs.writeFileSync('sw.js', sw);

// Sizes
const size = (f) => fs.statSync(f).size;
const all = [cssFile, bootFile, ...appFiles.filter((f) => f.endsWith('.js'))];
const startup = [cssFile, bootFile, ...startupJs];
console.log(`Built ${all.length} files, ${kb(all.reduce((a, f) => a + size(f), 0))} in all. Loaded at start: ${kb([...new Set(startup)].reduce((a, f) => a + size(f), 0))} (main ${kb(size(main))}, ${startupJs.length} scripts asked for together).`);

if (check) {
  const changed = execSync(`git status --porcelain -- ${OUT} index.html sw.js`, { encoding: 'utf8' }).trim();
  if (changed) {
    console.error(`\nThe built files are out of date. Run \`npm run build\` and commit the result.\n${changed}`);
    process.exit(1);
  }
  console.log('Built files are up to date.');
}
