/**
 * Build-time Split Sitemap Generator for sarkarijobalerts.com
 * Generates sitemap-index (sitemap.xml) + typed sub-sitemaps:
 * - sitemap-hubs.xml (static, exam hubs, state/qualification/category hubs)
 * - sitemap-jobs.xml
 * - sitemap-admit-cards.xml
 * - sitemap-results.xml
 * - sitemap-answer-keys.xml
 * - sitemap-syllabus.xml
 * - sitemap-news.xml (indexable posts from last 48 hours)
 * Only includes indexable, canonical URLs (passesQualityGate).
 */

import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { passesQualityGate, parseRealIsoDate } from '../lib/seoHelpers.js';
import { EXAM_HUBS } from '../lib/examHubs.js';
import { STATE_HUBS, QUALIFICATION_HUBS, CATEGORY_HUBS } from '../lib/hubTaxonomy.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const SITE_URL = 'https://sarkarijobalerts.com';
const publicDir = join(__dirname, '..', 'public');

const seedPosts = JSON.parse(readFileSync(join(__dirname, '..', 'lib', 'seedPosts.json'), 'utf-8'));

function getPostLastMod(post) {
  const iso = parseRealIsoDate(post.updatedDate || post.publishedDate || post.postDate);
  return iso ? `${iso}T00:00:00.000Z` : '2026-01-01T00:00:00.000Z';
}

function buildUrlSetXml(entries) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) => `  <url>
    <loc>${SITE_URL}${e.loc}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;
}

function generateSitemaps() {
  const indexablePosts = seedPosts.filter((p) => p.slug && passesQualityGate(p));
  const latestPostIso = indexablePosts.reduce((max, p) => {
    const d = getPostLastMod(p);
    return d > max ? d : max;
  }, '2026-01-01T00:00:00.000Z');

  // 1. Hubs & Static Sitemap
  const hubEntries = [
    { loc: '/', changefreq: 'daily', priority: '1.0', lastmod: latestPostIso },
    { loc: '/latest-jobs/', changefreq: 'daily', priority: '0.9', lastmod: latestPostIso },
    { loc: '/admit-cards/', changefreq: 'daily', priority: '0.9', lastmod: latestPostIso },
    { loc: '/results/', changefreq: 'daily', priority: '0.9', lastmod: latestPostIso },
    { loc: '/answer-key/', changefreq: 'daily', priority: '0.8', lastmod: latestPostIso },
    { loc: '/syllabus/', changefreq: 'daily', priority: '0.8', lastmod: latestPostIso },
    { loc: '/notices/', changefreq: 'daily', priority: '0.7', lastmod: latestPostIso },
    { loc: '/exams/', changefreq: 'weekly', priority: '0.8', lastmod: latestPostIso },
    { loc: '/about/', changefreq: 'monthly', priority: '0.5', lastmod: '2026-10-01T00:00:00.000Z' },
    { loc: '/editorial-policy/', changefreq: 'monthly', priority: '0.5', lastmod: '2026-12-01T00:00:00.000Z' },
    { loc: '/fact-checking-policy/', changefreq: 'monthly', priority: '0.5', lastmod: '2026-12-01T00:00:00.000Z' },
    { loc: '/tools/age-calculator/', changefreq: 'monthly', priority: '0.7', lastmod: '2026-12-01T00:00:00.000Z' },
    { loc: '/tools/photo-signature-resizer/', changefreq: 'monthly', priority: '0.7', lastmod: '2026-12-01T00:00:00.000Z' },
    { loc: '/tools/eligibility-checker/', changefreq: 'monthly', priority: '0.7', lastmod: '2026-12-01T00:00:00.000Z' },
    { loc: '/contact/', changefreq: 'monthly', priority: '0.5', lastmod: '2026-10-01T00:00:00.000Z' },
    { loc: '/disclaimer/', changefreq: 'monthly', priority: '0.5', lastmod: '2026-10-01T00:00:00.000Z' },
    { loc: '/privacy-policy/', changefreq: 'monthly', priority: '0.5', lastmod: '2026-10-01T00:00:00.000Z' },
    { loc: '/terms-and-conditions/', changefreq: 'monthly', priority: '0.5', lastmod: '2026-10-01T00:00:00.000Z' },
    ...EXAM_HUBS.map((h) => ({ loc: `/exams/${h.slug}/`, changefreq: 'daily', priority: '0.8', lastmod: latestPostIso })),
    ...STATE_HUBS.map((h) => ({ loc: `/state/${h.slug}/`, changefreq: 'daily', priority: '0.8', lastmod: latestPostIso })),
    ...QUALIFICATION_HUBS.map((h) => ({ loc: `/qualification/${h.slug}/`, changefreq: 'daily', priority: '0.8', lastmod: latestPostIso })),
    ...CATEGORY_HUBS.map((h) => ({ loc: `/category/${h.slug}/`, changefreq: 'daily', priority: '0.8', lastmod: latestPostIso })),
  ];

  const toPostEntry = (p) => ({
    loc: `/job/${p.slug}/`,
    changefreq: 'weekly',
    priority: '0.8',
    lastmod: getPostLastMod(p),
  });

  const jobsEntries = indexablePosts.filter((p) => p.category === 'Latest Jobs').map(toPostEntry);
  const admitEntries = indexablePosts.filter((p) => p.category === 'Admit Cards').map(toPostEntry);
  const resultEntries = indexablePosts.filter((p) => p.category === 'Results').map(toPostEntry);
  const keyEntries = indexablePosts.filter((p) => p.category === 'Answer Key').map(toPostEntry);
  const syllabusEntries = indexablePosts.filter((p) => p.category === 'Syllabus').map(toPostEntry);

  const twoDaysAgo = Date.now() - 48 * 60 * 60 * 1000;
  const newsEntries = indexablePosts
    .filter((p) => new Date(getPostLastMod(p)).getTime() >= twoDaysAgo)
    .map(toPostEntry);

  const subSitemaps = [
    { file: 'sitemap-hubs.xml', entries: hubEntries },
    { file: 'sitemap-jobs.xml', entries: jobsEntries },
    { file: 'sitemap-admit-cards.xml', entries: admitEntries },
    { file: 'sitemap-results.xml', entries: resultEntries },
    { file: 'sitemap-answer-keys.xml', entries: keyEntries },
    { file: 'sitemap-syllabus.xml', entries: syllabusEntries },
  ];
  if (newsEntries.length > 0) {
    subSitemaps.push({ file: 'sitemap-news.xml', entries: newsEntries });
  }

  for (const sm of subSitemaps) {
    writeFileSync(join(publicDir, sm.file), buildUrlSetXml(sm.entries), 'utf-8');
  }

  const indexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${subSitemaps
  .map(
    (sm) => `  <sitemap>
    <loc>${SITE_URL}/${sm.file}</loc>
    <lastmod>${latestPostIso}</lastmod>
  </sitemap>`
  )
  .join('\n')}
</sitemapindex>`;

  writeFileSync(join(publicDir, 'sitemap.xml'), indexXml, 'utf-8');

  const totalUrls = subSitemaps.reduce((s, sm) => s + sm.entries.length, 0);
  console.log(`[Sitemap Generator] Generated sitemap index + ${subSitemaps.length} sub-sitemaps (${totalUrls} total URLs)`);

  // Also generate clean Markdown homepage representation (/index.md) for AI agents
  const topList = (cat, n) =>
    seedPosts
      .filter((p) => p.category === cat && p.slug)
      .slice(0, n)
      .map((p) => `- [${p.rewrittenTitle || p.title}](${SITE_URL}/job/${p.slug}/) (${p.postDate || 'Check Post'})`)
      .join('\n');

  const indexMd = `# SarkariJobAlerts.com — Latest Govt Jobs, Admit Cards & Results

> Verified notifications for Latest Govt Jobs 2026, Admit Cards, Sarkari Results, Answer Keys, and Exam Syllabus.
> Contact: mailto:support@sarkarijobalerts.com | Tel: +91-83683-98283 | Cost: ₹0 (Free)

## Key Sections
- [Latest Govt Jobs](${SITE_URL}/latest-jobs/)
- [Admit Cards](${SITE_URL}/admit-cards/)
- [Sarkari Results](${SITE_URL}/results/)
- [Answer Keys](${SITE_URL}/answer-key/)
- [Syllabus](${SITE_URL}/syllabus/)
- [Exam Hubs](${SITE_URL}/exams/)

## Latest Govt Jobs
${topList('Latest Jobs', 15)}

## Latest Admit Cards
${topList('Admit Cards', 15)}

## Latest Results
${topList('Results', 15)}
`;
  writeFileSync(join(publicDir, 'index.md'), indexMd, 'utf-8');
  console.log('[Markdown Generator] Generated public/index.md');
}

generateSitemaps();
