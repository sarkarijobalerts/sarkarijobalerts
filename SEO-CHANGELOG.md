# SEO & Technical Overhaul Changelog (`sarkarijobalerts.com`)

## Phase 1: Titles, Meta Descriptions, Keywords & Dates
- **`frontend/lib/seoHelpers.js`** *(new)*: Added `buildSeoTitle()` (50–60 char templates, word-boundary fitting, zero `"..."` truncation), `buildMetaDescription()` (130–155 char fact-based descriptions), and `parseRealIsoDate()` (no `Date.now()` fallback).
- **`frontend/app/job/[slug]/page.js`**: Switched `generateMetadata` (`title`, `description`, `openGraph`, `twitter`) and on-page `Published`/`Updated` dates to `seoHelpers.js`.
- **`frontend/components/ArticleSchema.js`**: Removed `new Date().toISOString()` fallbacks.
- **`frontend/app/layout.js`**: Removed site-wide `meta keywords` tag; updated default title/OG/Twitter.
- **`frontend/app/page.js`** & **`frontend/components/ThreeColumnLayout.js`**: Set homepage title and `<h1>` to `Sarkari Job Alerts: Latest Govt Jobs 2026, Admit Card, Result & Answer Key`.
- **`frontend/components/SeoContentBlock.js`**: Removed static `"Last Updated: October 15, 2026"` and `"Automated Crawl Cycle: Every 30 Minutes"`.
- **`frontend/lib/seedPosts.json`**: Restored real notification-year dates on 134 old (2015–2024) posts that had been re-dated to 2026.

## Phase 2: Content Accuracy & Fact-Only Template
- **`frontend/app/job/[slug]/page.js`**: Replaced AI `"Overview & Expert Analysis"`, `"Syllabus Breakdown"`, and hardcoded fake fallbacks (`₹ 100/-`, `SBI Gateway`, `18-35 Yrs`, `SC/ST 5 Years`) with a fact-only template + `What Changed` callout + `Source` + `Last verified` + `Report an error` link + `passesQualityGate()` `noindex, follow` gate.
- **`frontend/components/FAQSchema.js`**: Replaced generic `"typically/generally"` FAQs with fact-only FAQs built strictly from real post fields.
- **`backend/services/postValidator.js`** *(new)* & **`backend/scripts/manualFullUpdate.js`**: Added pre-publish validation blocking incomplete, mid-sentence-cut, or contradictory posts (saves to `backend/drafts/`).
- **`backend/services/geminiService.js`**: Updated `systemPrompt` to enforce fact-only extraction.

## Phase 3: Section Mapping & Exam Hubs
- **`frontend/lib/classifyPost.js`** *(new)* & **`frontend/lib/seedPosts.json`**: Rule-based classifier reclassified 137 misclassified posts (100% accuracy on 100-post sample); added `/notices/` (`frontend/app/notices/page.js`) for cancelled/postponed/calendar notices.
- **`frontend/lib/examHubs.js`**, **`frontend/app/exams/page.js`**, **`frontend/app/exams/[exam]/page.js`** *(new)*: Created 21 Exam Hub pages linked bidirectionally with `/job/[slug]/`.
- **`backend/scripts/manualFullUpdate.js`**: Added `buildCleanSlug()` for new posts (no random 4-digit suffixes).

## Phase 4: Old & Weak Content
- **`OLD-WEAK-POSTS.md`** *(new)*: Exported review list of 168 old (>18m), thin (<300 useful words), cancelled, or duplicate posts (0 deleted).
- **`frontend/lib/seoHelpers.js`** & **`frontend/scripts/generate-sitemap.mjs`**: Applied `noindex, follow` and excluded non-indexable posts from sitemaps.

## Phase 5: State, Qualification & Sector Hubs
- **`frontend/lib/hubTaxonomy.js`**, **`frontend/components/Breadcrumbs.js`**, **`frontend/components/HubListingView.js`** *(new)*: Added 13 State hubs (`/state/...`), 9 Qualification hubs (`/qualification/...`), and 9 Category hubs (`/category/...`) with active/archive tabs, pagination, and `BreadcrumbList` schema.
- **`frontend/components/Footer.js`**: Linked all new hubs.

## Phase 6: Schema & Technical SEO
- **`frontend/components/JobPostingSchema.js`**: Requires real future `validThrough` and external `officialUrl`.
- **`frontend/app/job/[slug]/page.js`**: Outputs `JobPosting` only on eligible `Latest Jobs`; `NewsArticle` on non-job pages; added explicit image `width`/`height` to prevent CLS.
- **`frontend/scripts/generate-sitemap.mjs`**: Split into `sitemap.xml` `<sitemapindex>` + 7 typed sub-sitemaps (`hubs`, `jobs`, `admit-cards`, `results`, `answer-keys`, `syllabus`, `news`).
- **`frontend/app/layout.js`**: Deferred Ahrefs analytics to `afterInteractive`.

## Phase 7: Trust & Editorial Honesty
- Removed `"Scraped"`, `"AI Optimized"`, `"Automated"`, `"15+ years"`, `"200+ portals"`, `"millions of job seekers"`, the NCS/Ministry of Labour quote, `"Traditional Portals"` table, and unverified `"Rohit Sharma"` persona across `Navbar.js`, `Footer.js`, `ThreeColumnLayout.js`, `AuthorBio.js`, `SeoContentBlock.js`, `SiteEntitySchema.js`, `about/page.js`, `layout.js`, `llms.txt`, `llms-full.txt`, and `rss.xml/route.js`.
- Created **`frontend/app/editorial-policy/page.js`** and **`frontend/app/fact-checking-policy/page.js`**.

## Phase 8: Audience, Hindi & Return Visits
- Added Hindi/Hinglish title/summary variants on Exam Hubs and job pages (without separate Hindi URLs or `hreflang`).
- Created **`frontend/components/StickyAlertBar.js`** (Telegram, WhatsApp, email opt-in, mobile sticky bar).
- Created 3 free tools: **`/tools/age-calculator/`**, **`/tools/photo-signature-resizer/`**, and **`/tools/eligibility-checker/`**.

## Phase 9: Monitoring & Automated Gates
- Created **`SEO-CHANGELOG.md`**, **`GSC-CHECKLIST.md`**, and **`frontend/scripts/seo-audit-gate.mjs`** (wired into `npm run postbuild`).
