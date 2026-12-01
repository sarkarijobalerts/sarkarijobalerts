# Google Search Console (GSC) Post-Deploy Checklist

1. **Manual Actions & Security Issues**
   - Open **Security & Manual Actions → Manual actions** and **Security issues** in GSC.
   - Confirm both show **"No issues detected"**.

2. **Submit the New Split Sitemap Index**
   - Go to **Indexing → Sitemaps**.
   - Remove any old/stale sitemap URLs if needed, and submit:
     - `https://sarkarijobalerts.com/sitemap.xml` (this `<sitemapindex>` automatically references `sitemap-hubs.xml`, `sitemap-jobs.xml`, `sitemap-admit-cards.xml`, `sitemap-results.xml`, `sitemap-answer-keys.xml`, `sitemap-syllabus.xml`, and `sitemap-news.xml`).

3. **Monitor Indexing → Pages**
   - Track the **Indexed** vs **Not indexed** trend weekly.
   - Check **"Crawled – currently not indexed"** and **"Discovered – currently not indexed"** for any indexable job/hub pages.
   - Verify that old/weak posts flagged in `OLD-WEAK-POSTS.md` move cleanly into **"Excluded by 'noindex' tag"**.

4. **URL Inspection (Request Indexing)**
   - Run **URL Inspection → Test Live URL → Request Indexing** on:
     1. Homepage: `https://sarkarijobalerts.com/`
     2. One Exam/State Hub: `https://sarkarijobalerts.com/exams/ssc-cgl/` and `https://sarkarijobalerts.com/state/up-govt-jobs/`
     3. 5 recent indexable job posts from `sitemap-jobs.xml` / `sitemap-results.xml`.
   - Confirm `JobPosting` rich result is detected only on active `Latest Jobs` pages and `BreadcrumbList` is valid on all inspected URLs.

5. **Weekly Performance Review**
   - In **Performance → Search results**, filter by page prefix:
     - `/state/`, `/qualification/`, `/category/`, `/exams/` (new hubs)
     - `/job/` (individual notifications)
     - `/tools/` (Age Calculator, Resizer, Eligibility Checker)
   - Track impressions, clicks, CTR, and average position by exam and page type.
