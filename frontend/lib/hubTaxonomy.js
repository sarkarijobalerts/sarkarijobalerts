import { parseRealIsoDate } from './seoHelpers.js';

export const STATE_HUBS = [
  { slug: 'up-govt-jobs', name: 'Uttar Pradesh (UP)', short: 'UP', keywords: ['uttar pradesh', 'uppsc', 'upsssc', 'up police', 'uppbpb', 'upprpb', 'uptet', 'lucknow', 'allahabad', 'prayagraj', 'azamgarh', 'moradabad', 'varanasi', 'kanpur'] },
  { slug: 'bihar-govt-jobs', name: 'Bihar', short: 'Bihar', keywords: ['bihar', 'bpsc', 'bssc', 'btsc', 'csbc', 'bpssc', 'bseb', 'patna'] },
  { slug: 'rajasthan-govt-jobs', name: 'Rajasthan', short: 'Rajasthan', keywords: ['rajasthan', 'rpsc', 'rsmssb', 'rssb', 'jaipur', 'reet'] },
  { slug: 'mp-govt-jobs', name: 'Madhya Pradesh (MP)', short: 'MP', keywords: ['madhya pradesh', 'mppsc', 'mpesb', 'mppeb', 'bhopal', 'mp high court'] },
  { slug: 'haryana-govt-jobs', name: 'Haryana', short: 'Haryana', keywords: ['haryana', 'hssc', 'hpsc', 'htet', 'panchkula'] },
  { slug: 'delhi-govt-jobs', name: 'Delhi', short: 'Delhi', keywords: ['delhi', 'dsssb', 'delhi police', 'delhi high court', 'aiims delhi'] },
  { slug: 'uttarakhand-govt-jobs', name: 'Uttarakhand', short: 'Uttarakhand', keywords: ['uttarakhand', 'ukpsc', 'uksssc', 'dehradun'] },
  { slug: 'jharkhand-govt-jobs', name: 'Jharkhand', short: 'Jharkhand', keywords: ['jharkhand', 'jpsc', 'jssc', 'ranchi'] },
  { slug: 'punjab-govt-jobs', name: 'Punjab', short: 'Punjab', keywords: ['punjab', 'ppsc', 'psssb', 'chandigarh'] },
  { slug: 'maharashtra-govt-jobs', name: 'Maharashtra', short: 'Maharashtra', keywords: ['maharashtra', 'mpsc', 'mumbai', 'pune', 'nagpur'] },
  { slug: 'gujarat-govt-jobs', name: 'Gujarat', short: 'Gujarat', keywords: ['gujarat', 'gpsc', 'gsssb', 'gandhinagar', 'ahmedabad'] },
  { slug: 'chhattisgarh-govt-jobs', name: 'Chhattisgarh', short: 'Chhattisgarh', keywords: ['chhattisgarh', 'cgpsc', 'cgvyapam', 'raipur'] },
  { slug: 'all-india-govt-jobs', name: 'All India (Central)', short: 'All India', keywords: ['upsc', 'ssc', 'rrb', 'ibps', 'sbi', 'drdo', 'isro', 'nta', 'indian army', 'indian navy', 'air force', 'agniveer', 'bsf', 'crpf', 'cisf', 'rpf'] },
];

export const QUALIFICATION_HUBS = [
  { slug: '10th-pass', name: '10th Pass', keywords: ['10th', 'matric', 'high school', 'sslc'] },
  { slug: '12th-pass', name: '12th Pass', keywords: ['12th', 'intermediate', 'higher secondary', '10+2', 'chsl'] },
  { slug: 'graduate', name: 'Graduate', keywords: ['graduate', 'graduation', 'bachelor', 'degree', 'b.a', 'b.sc', 'b.com', 'cgl', 'upsc'] },
  { slug: 'iti', name: 'ITI', keywords: ['iti', 'ncvt', 'scvt', 'apprentice', 'trade'] },
  { slug: 'diploma', name: 'Diploma', keywords: ['diploma', 'polytechnic'] },
  { slug: 'engineering', name: 'Engineering (B.E./B.Tech)', keywords: ['b.tech', 'b.e', 'engineering', 'engineer', 'gate', 'je '] },
  { slug: 'post-graduate', name: 'Post Graduate', keywords: ['post graduate', 'master', 'm.sc', 'm.a', 'm.com', 'mba', 'mca', 'ugc net'] },
  { slug: 'bed-teaching', name: 'B.Ed / Teaching', keywords: ['b.ed', 'd.el.ed', 'tet', 'ctet', 'uptet', 'htet', 'teacher', 'pgt', 'tgt', 'prt', 'educator'] },
  { slug: 'nursing', name: 'Nursing', keywords: ['nursing', 'gnm', 'anm', 'bsc nursing', 'staff nurse', 'cho '] },
];

export const CATEGORY_HUBS = [
  { slug: 'railway', name: 'Railway Jobs (RRB/RRC)', keywords: ['railway', 'rrb', 'rrc', 'loco pilot', 'ntpc', 'group d', 'rpf'] },
  { slug: 'ssc', name: 'SSC Recruitments', keywords: ['ssc', 'staff selection commission', 'cgl', 'chsl', 'mts', 'gd constable', 'cpo'] },
  { slug: 'banking', name: 'Banking & Insurance', keywords: ['bank', 'ibps', 'sbi', 'rbi', 'nabard', 'lic', 'niacl', 'uco'] },
  { slug: 'police', name: 'Police Bharti', keywords: ['police', 'constable', 'sub inspector', 'si ', 'csbc', 'bpssc', 'uppbpb'] },
  { slug: 'defence', name: 'Defence & Paramilitary', keywords: ['army', 'navy', 'air force', 'agniveer', 'nda', 'cds', 'bsf', 'crpf', 'cisf', 'itbp', 'ssb', 'drdo', 'afms'] },
  { slug: 'teaching-tet', name: 'Teaching & TET', keywords: ['teacher', 'tet', 'ctet', 'uptet', 'htet', 'kvs', 'nvs', 'dsssb', 'ugc net', 'assistant professor', 'educator'] },
  { slug: 'upsc-state-psc', name: 'UPSC & State PSC', keywords: ['upsc', 'uppsc', 'bpsc', 'rpsc', 'mppsc', 'cgpsc', 'jpsc', 'ukpsc', 'hpsc', 'mpsc', 'gpsc', 'ppsc'] },
  { slug: 'psu', name: 'PSU & Central Govt', keywords: ['psu', 'bhel', 'ongc', 'ntpc', 'iocl', 'sail', 'gail', 'coal india', 'ncl', 'fci', 'aees', 'nic'] },
  { slug: 'anganwadi-ecce', name: 'Anganwadi / ECCE / Outsourcing', keywords: ['anganwadi', 'ecce', 'outsourcing', 'balvatika', 'asha', 'rozgar'] },
];

export function matchHubPosts(posts, hub) {
  return posts.filter((p) => {
    const hay = [
      p.title,
      p.rewrittenTitle,
      p.organizationName,
      p.organization,
      p.shortInfo,
      ...(p.vacanciesTable || []).map((v) => `${v.postName || ''} ${v.eligibility || ''}`),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return hub.keywords.some((kw) => hay.includes(kw));
  });
}

export function splitActiveAndArchive(posts) {
  const cutoffMs = new Date('2025-06-01T00:00:00Z').getTime();
  const active = [];
  const archive = [];
  for (const p of posts) {
    const iso = parseRealIsoDate(p.publishedDate || p.postDate);
    const ms = iso ? new Date(iso).getTime() : 0;
    const titleYears = (`${p.title || ''} ${p.rewrittenTitle || ''}`).match(/\b(20\d{2})\b/g);
    const titleYear = titleYears ? Number(titleYears[titleYears.length - 1]) : 2026;
    if (p.category !== 'Notices' && titleYear >= 2025 && ms >= cutoffMs) {
      active.push(p);
    } else {
      archive.push(p);
    }
  }
  const sortByDateDesc = (a, b) => {
    const da = new Date(parseRealIsoDate(a.publishedDate || a.postDate) || '1970-01-01').getTime();
    const db = new Date(parseRealIsoDate(b.publishedDate || b.postDate) || '1970-01-01').getTime();
    return db - da;
  };
  active.sort(sortByDateDesc);
  archive.sort(sortByDateDesc);
  return { active, archive };
}
