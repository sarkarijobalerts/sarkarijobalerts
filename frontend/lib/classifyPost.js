/**
 * Deterministic post classifier for SarkariJobAlerts.com
 * Maps raw title + sourceUrl to one canonical category:
 * 'Notices' | 'Answer Key' | 'Results' | 'Admit Cards' | 'Syllabus' | 'Admissions' | 'Latest Jobs'
 */
export function classifyPost({ title = '', rewrittenTitle = '', sourceUrl = '', category = '' } = {}) {
  const t = `${title} ${rewrittenTitle}`.toLowerCase();
  const u = String(sourceUrl || '').toLowerCase();
  const combined = `${t} ${u}`;

  // 1. Cancelled / Postponed / Exam Calendar / Official Notices
  if (
    /\b(cancelled|canceled|postponed|deferred|rescheduled|exam calendar|revised calendar|corrigendum|notice)\b/.test(t) &&
    !/\b(result|admit card|answer key|recruitment|online form)\b/.test(t)
  ) {
    return 'Notices';
  }
  if (/\b(cancelled|canceled|exam calendar|revised exam calendar)\b/.test(t)) {
    return 'Notices';
  }

  // 2. Answer Key / OMR / Response Sheet (check before Result/Admit Card unless result is explicit)
  if (
    /\b(answer key|ans key|response sheet|omr sheet|paper solution|question paper.*answer)\b/.test(combined) &&
    !/\b(final result|pre result|stage ii result|written result|merit list)\b/.test(t)
  ) {
    return 'Answer Key';
  }

  // 3. Results / Merit List / Cutoff / Waiting List / Scorecard
  if (
    /\b(result|results|merit list|waiting list|selection list|cut\s*off|cutoff|score\s*card|scorecard|marks|rank status|qualified list)\b/.test(t) ||
    /\/result\.php/.test(u)
  ) {
    return 'Results';
  }

  // 4. Admit Cards / Hall Ticket / Exam City / Exam Date / Call Letter
  if (
    /\b(admit card|hall ticket|call letter|exam city|city intimation|exam date|interview letter|skill test date|pet\/pst date|dv schedule)\b/.test(t)
  ) {
    return 'Admit Cards';
  }

  // 5. Syllabus / Exam Pattern
  if (/\b(syllabus|exam pattern|scheme of exam)\b/.test(t)) {
    return 'Syllabus';
  }

  // 6. Admissions / Scholarship / Counseling
  if (
    /\b(admission|admissions|counseling|counselling|seat matric|scholarship|entrance test|cet\b|polytechnic|b\.?ed\b.*admission)\b/.test(t) &&
    !/\b(recruitment|vacancy|vacancies|post|constable|officer|teacher|engineer|clerk)\b/.test(t)
  ) {
    return 'Admissions';
  }

  // 7. Default to Latest Jobs (recruitment)
  if (/\b(recruitment|vacancy|vacancies|online form|apply online|apprentice|bharti|notification)\b/.test(t)) {
    return 'Latest Jobs';
  }

  return category && ['Latest Jobs', 'Admit Cards', 'Results', 'Answer Key', 'Syllabus', 'Notices', 'Admissions'].includes(category)
    ? category
    : 'Latest Jobs';
}

export function categoryToUrlType(category) {
  switch (category) {
    case 'Admit Cards': return 'admit-card';
    case 'Results': return 'result';
    case 'Answer Key': return 'answer-key';
    case 'Syllabus': return 'syllabus';
    case 'Notices': return 'notice';
    case 'Admissions': return 'admission';
    default: return 'recruitment';
  }
}
