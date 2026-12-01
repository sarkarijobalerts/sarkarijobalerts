import { cleanText } from '../lib/seoHelpers';

/**
 * Fact-only FAQSchema: generates 3-5 FAQs strictly from verified fields on `post`.
 * Never invents "typically", "generally", or placeholder rules.
 */
export default function FAQSchema({ post }) {
  if (!post) return null;

  const orgName = cleanText(post.organizationName || post.organization || '', 80);
  const postTitle = cleanText(post.rewrittenTitle || post.title || 'This Notification', 100);
  const dates = Array.isArray(post.importantDates) ? post.importantDates : [];
  const fees = Array.isArray(post.applicationFee) ? post.applicationFee : [];
  const vacancies = Array.isArray(post.vacanciesTable) ? post.vacanciesTable : [];

  const faqs = [];

  // 1. Last Date / Key Date FAQ (only if present in importantDates)
  const lastDateEntry = dates.find((d) =>
    /(last date|closing date|exam date|result date|admit card)/i.test(d.eventName || d.title || '')
  );
  if (lastDateEntry) {
    const ev = cleanText(lastDateEntry.eventName || lastDateEntry.title, 60);
    const val = cleanText(lastDateEntry.dateValue || lastDateEntry.dateVal, 40);
    if (ev && val && !/refer|soon/i.test(val)) {
      faqs.push({
        question: `What is the ${ev.toLowerCase()} for ${postTitle}?`,
        answer: `As per the official notification${orgName ? ` by ${orgName}` : ''}, the ${ev} is ${val}.`,
      });
    }
  }

  // 2. Vacancies FAQ (only if real totalVacancies or vacanciesTable count)
  const rawVac = String(post.totalVacancies || '').trim();
  if (rawVac && !/various|n\/a|refer|not specified/i.test(rawVac)) {
    faqs.push({
      question: `How many vacancies are announced in ${postTitle}?`,
      answer: `A total of ${cleanText(rawVac, 40)} vacancies have been notified${orgName ? ` by ${orgName}` : ''}.`,
    });
  }

  // 3. Application Fee FAQ (only if fees array has real entries)
  if (fees.length > 0) {
    const feeText = fees
      .map((f) => `${cleanText(f.category, 40)}: ${cleanText(f.amount || f.feeVal, 30)}`)
      .join(', ');
    faqs.push({
      question: `What is the application fee for ${postTitle}?`,
      answer: `The notified application fee is: ${feeText}.${post.paymentMode ? ` Payment mode: ${cleanText(post.paymentMode, 80)}.` : ''}`,
    });
  }

  // 4. Age Limit FAQ (only if minAge or maxAge is stated)
  if (post.ageLimit && (post.ageLimit.minAge || post.ageLimit.maxAge)) {
    const parts = [];
    if (post.ageLimit.minAge) parts.push(`Minimum age: ${cleanText(post.ageLimit.minAge, 30)}`);
    if (post.ageLimit.maxAge) parts.push(`Maximum age: ${cleanText(post.ageLimit.maxAge, 30)}`);
    if (post.ageLimit.asOnDate) parts.push(`Age calculated as on ${cleanText(post.ageLimit.asOnDate, 40)}`);
    if (post.ageLimit.relaxationInfo) parts.push(cleanText(post.ageLimit.relaxationInfo, 160));
    faqs.push({
      question: `What is the age limit for ${postTitle}?`,
      answer: `${parts.join('. ')}.`,
    });
  }

  // 5. Educational Qualification FAQ (only if vacanciesTable has eligibility)
  const firstElig = vacancies.find((v) => v && v.eligibility && !/refer official/i.test(v.eligibility));
  if (firstElig) {
    faqs.push({
      question: `What is the required qualification for ${postTitle}?`,
      answer: `For ${cleanText(firstElig.postName || postTitle, 60)}: ${cleanText(firstElig.eligibility, 250)}.`,
    });
  }

  if (faqs.length === 0) return null;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="p-6 sm:p-8 bg-slate-900/60 border-t-2 border-slate-700 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-amber-400 uppercase tracking-wider text-center">
          Frequently Asked Questions (FAQs)
        </h2>
        <div className="space-y-3 pt-2">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 sm:p-5"
            >
              <h3 className="text-sm sm:text-base font-bold text-slate-200 mb-2 flex items-start space-x-2">
                <span className="text-amber-400 font-extrabold flex-shrink-0">Q.</span>
                <span>{faq.question}</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-6">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
