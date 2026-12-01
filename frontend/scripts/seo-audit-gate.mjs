/**
 * Automated SEO & Schema Quality Gate (runs on every build via postbuild)
 * Checks built HTML in frontend/out/ and sitemaps in frontend/public/.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontendDir = path.resolve(__dirname, '..');
const outDir = path.join(frontendDir, 'out');
const publicDir = path.join(frontendDir, 'public');

function walk(dir) {
  let res = [];
  if (!fs.existsSync(dir)) return res;
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) res = res.concat(walk(p));
    else if (f.endsWith('.html')) res.push(p);
  }
  return res;
}

const errors = [];
const warnings = [];
const htmlFiles = walk(outDir).filter((f) => !f.endsWith('404.html') && !f.endsWith('_not-found.html'));

const indexableUrls = new Set();
const noindexUrls = new Set();
const titleCounts = new Map();
let sumTitleLen = 0;
let titleCount = 0;

for (const f of htmlFiles) {
  const html = fs.readFileSync(f, 'utf8');
  const isNoindex = html.includes('name="robots" content="noindex');
  const canonMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
  const canon = canonMatch ? canonMatch[1] : null;
  if (!canon) {
    errors.push(`Missing canonical: ${path.relative(outDir, f)}`);
  } else if (isNoindex) {
    noindexUrls.add(canon);
  } else {
    indexableUrls.add(canon);
  }

  const tm = html.match(/<title>([^<]+)<\/title>/);
  if (tm) {
    const t = tm[1].replace(/&amp;/g, '&').replace(/&#x27;/g, "'");
    if (t.includes('...')) errors.push(`Truncated title ("..."): ${t}`);
    if (t.length > 65) warnings.push(`Title > 65 chars (${t.length}): ${t}`);
    sumTitleLen += t.length;
    titleCount++;
    if (!isNoindex) {
      titleCounts.set(t, (titleCounts.get(t) || 0) + 1);
    }
  }
}

// Check noindex URLs are not in any sub-sitemap
for (const file of fs.readdirSync(publicDir)) {
  if (!file.startsWith('sitemap-') || !file.endsWith('.xml')) continue;
  const xml = fs.readFileSync(path.join(publicDir, file), 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const loc of locs) {
    if (noindexUrls.has(loc)) {
      errors.push(`Noindex URL found in ${file}: ${loc}`);
    }
  }
}

const dupTitles = [...titleCounts.entries()].filter(([, c]) => c > 1);
if (dupTitles.length > 0) {
  warnings.push(`Duplicate indexable titles (${dupTitles.length} groups): ${dupTitles.slice(0, 3).map(([t, c]) => `${t} (x${c})`).join('; ')}`);
}

console.log('[SEO Audit Gate Summary]', {
  totalHtmlPages: htmlFiles.length,
  indexablePages: indexableUrls.size,
  noindexPages: noindexUrls.size,
  avgTitleLen: titleCount ? Math.round(sumTitleLen / titleCount) : 0,
  duplicateTitleGroups: dupTitles.length,
  errors: errors.length,
  warnings: warnings.length,
});

if (warnings.length) {
  console.warn('[SEO Warnings]', warnings.slice(0, 5));
}
if (errors.length) {
  console.error('[SEO Errors]', errors.slice(0, 10));
  process.exit(1);
}
