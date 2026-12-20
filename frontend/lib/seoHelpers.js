/**
 * Shared SEO formatting helpers for SarkariJobAlerts.com
 * - Zero "..." truncation: titles are fitted cleanly at word boundaries.
 * - Fact-only meta descriptions (130-155 chars).
 * - Real date resolution without defaulting to Date.now().
 */

export function cleanText(text, maxLen = 500) {
  if (!text || typeof text !== 'string') return '';
  const cleaned = text
    .replace(/<script\b[^<]*>([\s\S]*?)<\/script>/gi, '')
    .replace(/<style\b[^<]*>([\s\S]*?)<\/style>/gi, '')
    .replace(/<[^>]+>/g, '')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!maxLen || cleaned.length <= maxLen) return cleaned;
  const sliced = cleaned.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(' ');
  return (lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced).trim();
}

function fitWordBoundary(str, maxLen) {
  const s = str.replace(/\s+/g, ' ').trim();
  if (s.length <= maxLen) return s;
  const cut = s.slice(0, maxLen);
  const idx = cut.lastIndexOf(' ');
  return (idx > 12 ? cut.slice(0, idx) : cut).replace(/[,:\-–|]+$/, '').trim();
}

function extractYear(post) {
  const src = `${post.title || ''} ${post.rewrittenTitle || ''} ${post.slug || ''}`;
  const matches = src.match(/\b(20\d{2})\b/g);
  if (matches && matches.length > 0) return matches[matches.length - 1];
  if (post.publishedDate) {
    const d = new Date(post.publishedDate);
    if (!isNaN(d.getTime())) return String(d.getUTCFullYear());
  }
  return '2026';
}

function extractVacancyCount(post) {
  const raw = String(post.totalVacancies || '').trim();
  if (!raw || /various|n\/a|prescribed|not specified|refer/i.test(raw)) return null;
  const m = raw.match(/[\d,]+/);
  if (!m) return null;
  const num = parseInt(m[0].replace(/,/g, ''), 10);
  return num > 0 ? m[0] : null;
}

function shortenOrg(org) {
  if (!org) return '';
  if (/^(government recruitment board|recruitment board|official board)$/i.test(org.trim())) return '';
  const parenMatch = org.match(/\(([A-Z0-9]{2,12})\)/);
  if (parenMatch) return parenMatch[1];
  return org
    .replace(/\b(Commission|Corporation|Department|Recruitment|Board|Limited|India|National|Central|State|Government|Society|Service|Services|Education|of)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripTrailingYearAndNoise(title, year) {
  return (title || '')
    .replace(/\|.*$/, '')
    .replace(/\b(Online Form|Apply Online|Notification PDF|Download|Check|Released|Out|Final|Various Post|Various Posts)\b/gi, '')
    .replace(/\b20\d{2}\b/g, '')
    .replace(/,\s*,+/g, ',')
    .replace(/\s+/g, ' ')
    .replace(/[,:\-–]+$/, '')
    .trim();
}

/**
 * Build a 50-60 char (max 60) SEO title with zero "..." truncation.
 * Preserves the template intent by fitting the exam/post prefix cleanly.
 */
export function buildSeoTitle(post) {
  const cat = (post.category || 'Latest Jobs').trim();
  const year = extractYear(post);
  const rawTitle = cleanText(post.rewrittenTitle || post.title || post.postName || 'Govt Job Alert', 120);
  const baseName = stripTrailingYearAndNoise(rawTitle, year) || rawTitle;
  const org = cleanText(post.organizationName || post.organization || '', 50);
  const shortOrg = shortenOrg(org);
  const postsCount = extractVacancyCount(post);

  const buildFromTemplates = (prefixRaw, suffixes) => {
    const cleanPrefix = prefixRaw.replace(/\b20\d{2}\b/g, '').replace(/\s+/g, ' ').trim();
    for (const suffix of suffixes) {
      const full = `${cleanPrefix} ${suffix}`.replace(/\s+/g, ' ').trim();
      if (full.length <= 60) return full;
    }
    for (const suffix of suffixes) {
      const avail = 60 - suffix.length - 1;
      if (avail >= 12) {
        const trimmedPrefix = fitWordBoundary(cleanPrefix, avail);
        const full = `${trimmedPrefix} ${suffix}`.replace(/\s+/g, ' ').trim();
        if (full.length <= 60) return full;
      }
    }
    return fitWordBoundary(`${cleanPrefix} ${suffixes[suffixes.length - 1]}`, 60);
  };

  if (cat === 'Admit Cards') {
    const exam = baseName.replace(/\b(Admit Card|Hall Ticket|Exam City|Call Letter)\b/gi, '').trim() || baseName;
    return buildFromTemplates(exam, [
      `Admit Card ${year} Out: Download Hall Ticket / Exam City`,
      `Admit Card ${year} Out: Download Hall Ticket`,
      `Admit Card ${year}: Hall Ticket Download`,
      `Admit Card ${year}`,
    ]);
  }
  if (cat === 'Results') {
    const exam = baseName.replace(/\b(Result|Results|Merit List|Cut Off|Cutoff|Scorecard)\b/gi, '').trim() || baseName;
    return buildFromTemplates(exam, [
      `Result ${year} Out: Check Merit List, Cut Off & Scorecard`,
      `Result ${year} Out: Merit List & Cut Off`,
      `Result ${year} Out: Check Scorecard`,
      `Result ${year} Out`,
    ]);
  }
  if (cat === 'Answer Key') {
    const exam = baseName.replace(/\b(Answer Key|Paper Solution|Response Sheet)\b/gi, '').trim() || baseName;
    return buildFromTemplates(exam, [
      `Answer Key ${year}: Download Paper Solution & Raise Objection`,
      `Answer Key ${year}: Paper Solution & Objection`,
      `Answer Key ${year}: Download Solution`,
      `Answer Key ${year}`,
    ]);
  }
  if (cat === 'Syllabus') {
    const exam = baseName.replace(/\b(Syllabus|Exam Pattern)\b/gi, '').trim() || baseName;
    return buildFromTemplates(exam, [
      `Syllabus ${year}: Exam Pattern & PDF Download`,
      `Syllabus ${year}: Exam Pattern & PDF`,
      `Syllabus ${year} PDF`,
    ]);
  }

  const postPart = baseName.replace(/\bRecruitment\b/gi, '').trim() || baseName;
  const prefix = shortOrg && !postPart.toLowerCase().includes(shortOrg.toLowerCase())
    ? `${shortOrg} ${postPart}`
    : postPart;
  const suffixes = [];
  if (postsCount) {
    suffixes.push(`Recruitment ${year}: ${postsCount} Posts, Last Date, Apply Online`);
    suffixes.push(`Recruitment ${year}: ${postsCount} Posts, Apply Online`);
    suffixes.push(`${year}: ${postsCount} Posts, Apply Online`);
  }
  suffixes.push(`Recruitment ${year}: Last Date, Apply Online`);
  suffixes.push(`Recruitment ${year}: Apply Online`);
  suffixes.push(`Recruitment ${year}`);
  return buildFromTemplates(prefix, suffixes);
}

/**
 * Build a 130-155 char unique meta description from real facts on the post.
 */
export function buildMetaDescription(post) {
  const cat = (post.category || 'Latest Jobs').trim();
  const title = cleanText(post.rewrittenTitle || post.title || 'Govt Notification', 80);
  const org = cleanText(post.organizationName || post.organization || '', 40);
  const postsCount = extractVacancyCount(post);

  const lastDateObj = (post.importantDates || []).find((d) =>
    /(last date|closing date)/i.test(d.eventName || d.title || '')
  );
  const lastDate = lastDateObj ? cleanText(lastDateObj.dateValue || lastDateObj.dateVal || '', 25) : '';
  const hasRealDate = lastDate && !/refer|soon|notified/i.test(lastDate);

  const qual = (post.vacanciesTable || []).find((v) => v.eligibility)?.eligibility || '';
  const shortQual = qual ? cleanText(qual, 45) : '';

  const facts = [];
  if (postsCount) facts.push(`${postsCount} posts`);
  if (hasRealDate) facts.push(`last date ${lastDate}`);
  if (shortQual) facts.push(shortQual);

  let cta = 'Check details and apply online.';
  if (cat === 'Admit Cards') cta = 'Download hall ticket, check exam city and dates.';
  else if (cat === 'Results') cta = 'Check merit list, cut off marks and scorecard.';
  else if (cat === 'Answer Key') cta = 'Download answer key PDF and check objection dates.';
  else if (cat === 'Syllabus') cta = 'Download syllabus PDF, exam pattern and marking scheme.';

  const factStr = facts.length > 0 ? ` (${facts.join(', ')})` : '';
  const orgStr = org && !title.toLowerCase().includes(org.toLowerCase()) ? ` by ${org}` : '';
  let desc = `${title}${orgStr}${factStr}. ${cta}`.replace(/\s+/g, ' ').trim();

  if (desc.length < 130 && post.shortInfo) {
    const extra = cleanText(post.shortInfo, 100);
    if (extra && !desc.includes(extra.slice(0, 25))) {
      desc = `${desc} ${extra}`.replace(/\s+/g, ' ').trim();
    }
  }
  if (desc.length > 155) {
    desc = fitWordBoundary(desc, 155);
  }
  return desc;
}

/**
 * Parse a date string to ISO YYYY-MM-DD without falling back to "now".
 */
export function parseRealIsoDate(dateStr, fallbackYear = null) {
  if (typeof dateStr === 'string' && dateStr.includes('/')) {
    const parts = dateStr.trim().split('/');
    if (parts.length === 3) {
      const [d, m, y] = parts;
      if (/^\d{4}$/.test(y)) {
        return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
      }
    }
  }
  if (dateStr) {
    const parsed = new Date(dateStr);
    if (!isNaN(parsed.getTime())) {
      return parsed.toISOString().split('T')[0];
    }
  }
  if (fallbackYear) return `${fallbackYear}-01-15`;
  return null;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Format any DD/MM/YYYY or ISO date into consistent "DD MMM YYYY" (e.g. "20 Dec 2026").
 */
export function formatDisplayDate(dateStr) {
  const iso = parseRealIsoDate(dateStr);
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  const mon = MONTHS[Number(m) - 1];
  return mon ? `${Number(d)} ${mon} ${y}` : iso;
}

/**
 * Returns true if the post is recent/active (title year >= 2025 and not an old archive).
 */
export function isRecentActivePost(post) {
  if (!post || post.isExpired || post.status === 'draft') return false;
  const titleYears = (`${post.title || ''} ${post.rewrittenTitle || ''}`).match(/\b(20\d{2})\b/g);
  const titleYear = titleYears ? Number(titleYears[titleYears.length - 1]) : 2026;
  if (titleYear < 2025) return false;
  const iso = parseRealIsoDate(post.publishedDate || post.postDate);
  if (!iso) return false;
  return new Date(iso).getTime() >= new Date('2025-06-01T00:00:00Z').getTime();
}

export function countUsefulWords(p) {
  if (!p) return 0;
  const parts = [
    p.title,
    p.rewrittenTitle,
    p.shortInfo,
    p.selectionProcess,
    ...(p.importantDates || []).map((d) => `${d.eventName || d.title || ''} ${d.dateValue || d.dateVal || ''}`),
    ...(p.applicationFee || []).map((f) => `${f.category || ''} ${f.amount || f.feeVal || ''}`),
    ...(p.vacanciesTable || []).map((v) => `${v.postName || ''} ${v.totalPost || ''} ${v.eligibility || ''}`),
    ...(p.howToApply || []),
  ]
    .filter(Boolean)
    .join(' ');
  return parts.trim().split(/\s+/).filter(Boolean).length;
}

/**
 * Quality gate: a job/notification page is indexable only if it has
 * verified dates, at least one valid official link, a core data table,
 * is not a cancelled/postponed notice, is not >18 months old, and has >=300 useful words.
 */
export function passesQualityGate(post) {
  if (!post || post.isExpired || post.status === 'draft' || post.noindex === true) return false;
  if (post.category === 'Notices' || /\b(cancelled|canceled|postponed)\b/i.test(post.title || '')) {
    return false;
  }

  const cutoffMs = new Date('2025-06-01T00:00:00Z').getTime();
  const pubMs = post.publishedDate ? new Date(post.publishedDate).getTime() : NaN;
  const titleYears = (`${post.title || ''} ${post.rewrittenTitle || ''}`).match(/\b(20\d{2})\b/g);
  const titleYear = titleYears ? Number(titleYears[titleYears.length - 1]) : null;
  if ((!isNaN(pubMs) && pubMs < cutoffMs) || (titleYear && titleYear <= 2024)) {
    return false;
  }

  if (countUsefulWords(post) < 300) return false;

  const hasDates = Array.isArray(post.importantDates) && post.importantDates.length > 0;
  const hasLinks =
    Array.isArray(post.importantLinks) &&
    post.importantLinks.some((l) => l && typeof l.url === 'string' && /^https?:\/\//i.test(l.url.trim()));
  const hasCoreTable =
    hasDates ||
    (Array.isArray(post.vacanciesTable) && post.vacanciesTable.length > 0) ||
    (Array.isArray(post.applicationFee) && post.applicationFee.length > 0);
  return hasDates && hasLinks && hasCoreTable;
}

export function getOfficialSourceUrl(post) {
  if (!post) return null;
  const links = Array.isArray(post.importantLinks) ? post.importantLinks : [];
  const official = links.find((l) => l && l.url && /\.(gov\.in|nic\.in|ac\.in|org\.in)/i.test(l.url));
  if (official) return official.url.trim().split(/\s+/)[0];
  const anyHttp = links.find((l) => l && typeof l.url === 'string' && /^https?:\/\//i.test(l.url.trim()));
  if (anyHttp) return anyHttp.url.trim().split(/\s+/)[0];
  return null;
}
