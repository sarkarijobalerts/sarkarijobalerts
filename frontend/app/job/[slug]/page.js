import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import JobPostingSchema from '../../../components/JobPostingSchema';
import ArticleSchema from '../../../components/ArticleSchema';
import FAQSchema from '../../../components/FAQSchema';
import AuthorBio from '../../../components/AuthorBio';
import Breadcrumbs from '../../../components/Breadcrumbs';
import StickyAlertBar from '../../../components/StickyAlertBar';
import seedPosts from '../../../lib/seedPosts.json';
import expiredSlugs from '../../../lib/expiredSlugs.json';
import {
  Calendar,
  CreditCard,
  UserCheck,
  ExternalLink,
  ArrowLeft,
  Building2,
  Tag,
  ListOrdered,
  FileText,
  ChevronRight,
  BookOpen,
  GraduationCap,
  Sparkles,
  CheckCircle,
  HelpCircle,
  AlertCircle
} from 'lucide-react';
import RichTextWithLinks from '../../../components/RichTextWithLinks';
import {
  cleanText,
  buildSeoTitle,
  buildMetaDescription,
  parseRealIsoDate,
  formatDisplayDate,
  passesQualityGate,
  getOfficialSourceUrl,
} from '../../../lib/seoHelpers';
import { matchExamHub } from '../../../lib/examHubs';

export const dynamic = 'force-static';

function toIsoDate(dateStr, fallbackYear = null) {
  return parseRealIsoDate(dateStr, fallbackYear) || '';
}

export async function generateStaticParams() {
  const activeParams = seedPosts.map((post) => ({
    slug: post.slug,
  }));
  const expiredParams = expiredSlugs.map((slug) => ({
    slug,
  }));
  return [...activeParams, ...expiredParams];
}

async function fetchJobDetails(slug) {
  if (expiredSlugs.includes(slug)) {
    return { isExpired: true };
  }

  const match = seedPosts.find((p) => p.slug === slug);
  if (match) return match;

  try {
    const res = await fetch(`http://localhost:5000/api/posts/${slug}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    if (json.success && json.data) return json.data;
  } catch (error) {
    console.warn(`[Frontend] Error fetching job slug '${slug}' from API.`);
  }

  return null;
}

export async function generateMetadata({ params }) {
  const post = await fetchJobDetails(params.slug);
  if (!post || post.isExpired) {
    return {
      title: { absolute: 'Job Alert Not Found | SarkariJobAlerts' },
    };
  }

  const finalTitle = buildSeoTitle(post);
  const description = buildMetaDescription(post);
  const indexable = passesQualityGate(post);

  const staticBannerUrl = 'https://sarkarijobalerts.com/sarkari-job.jpg';

  return {
    title: {
      absolute: finalTitle,
    },
    description,
    robots: indexable
      ? { index: true, follow: true }
      : { index: false, follow: true },
    alternates: {
      canonical: `https://sarkarijobalerts.com/job/${params.slug}/`,
    },
    openGraph: {
      title: finalTitle,
      description,
      url: `https://sarkarijobalerts.com/job/${params.slug}/`,
      siteName: 'SarkariJobAlerts',
      images: [
        {
          url: staticBannerUrl,
          width: 1200,
          height: 675,
          alt: `${cleanText(post.rewrittenTitle || post.title || 'Sarkari Job Alert', 100)} - SarkariJobAlerts.com`,
        },
      ],
      locale: 'en_IN',
      type: 'article',
      publishedTime: parseRealIsoDate(post.publishedDate || post.postDate) || undefined,
      modifiedTime: parseRealIsoDate(post.updatedDate || post.publishedDate || post.postDate) || undefined,
    },
    twitter: {
      card: 'summary_large_image',
      site: '@SarkariJobAlert',
      creator: '@SarkariJobAlert',
      title: finalTitle,
      description,
      images: [staticBannerUrl],
    },
  };
}

export default async function JobDetailPage({ params }) {
  const post = await fetchJobDetails(params.slug);

  if (!post) {
    notFound();
  }

  if (post.isExpired) {
    redirect('/');
  }

  const dates = post.importantDates || [];
  const fees = post.applicationFee || [];
  const vacancies = post.vacanciesTable || [];
  const rawLinks = post.importantLinks || [];

  // Filter and sanitize external links - ensure only valid http/https URLs are clickable
  const links = rawLinks
    .map((l) => {
      if (!l || typeof l.url !== 'string') return null;
      let url = l.url.trim().split(/\s+/)[0];
      if (!url || !/^https?:\/\//i.test(url)) {
        return null;
      }
      if (url.startsWith('http://')) {
        url = url.replace('http://', 'https://');
      }
      try {
        new URL(url);
      } catch {
        return null;
      }
      return { ...l, url };
    })
    .filter(Boolean);

  const org = cleanText(post.organizationName || post.organization, 70) || 'Government Recruitment Board';
  const postTitle = cleanText(post.rewrittenTitle || post.title, 110);
  const roleName = cleanText(post.postName || postTitle, 80);
  const totalPostsText = cleanText(post.totalVacancies, 30) || 'Various Posts';
  const isoDate = toIsoDate(post.publishedDate || post.postDate);
  const isoModified = toIsoDate(post.updatedDate || post.publishedDate || post.postDate);
  const examHub = matchExamHub(post);

  // Circular related posts linking: guarantees every post gets at least 6 incoming dofollow links
  const categoryPosts = seedPosts.filter((p) => p.category === post.category);
  const curIdx = categoryPosts.findIndex((p) => p.slug === post.slug);
  const relatedPosts = [];

  if (categoryPosts.length > 1 && curIdx !== -1) {
    for (let offset = 1; offset <= 6 && relatedPosts.length < 6; offset++) {
      const nextIdx = (curIdx + offset) % categoryPosts.length;
      if (nextIdx !== curIdx) {
        relatedPosts.push(categoryPosts[nextIdx]);
      }
    }
  }

  // Cross-category fallbacks if fewer than 6
  if (relatedPosts.length < 6) {
    const additional = seedPosts
      .filter((p) => p.slug !== post.slug && !relatedPosts.some((r) => r.slug === p.slug))
      .slice(0, 6 - relatedPosts.length);
    relatedPosts.push(...additional);
  }

  const catHref =
    post.category === 'Results' ? '/results/' :
    post.category === 'Admit Cards' ? '/admit-cards/' :
    post.category === 'Answer Key' ? '/answer-key/' :
    post.category === 'Syllabus' ? '/syllabus/' :
    post.category === 'Notices' ? '/notices/' : '/latest-jobs/';

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: post.category || 'Latest Jobs', href: catHref },
          ...(examHub ? [{ label: examHub.name, href: `/exams/${examHub.slug}/` }] : []),
          { label: postTitle, href: `/job/${post.slug}/` },
        ]}
      />
      {/* Schema.org JobPosting on valid active recruitments; NewsArticle on non-job pages */}
      {(!post.category || post.category === 'Latest Jobs') && passesQualityGate(post) ? (
        <JobPostingSchema post={post} />
      ) : (
        <ArticleSchema post={post} />
      )}

      {/* Back Navigation */}
      <Link
        href="/"
        className="inline-flex items-center space-x-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 mb-6 bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition-colors shadow-md"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Sarkari Job Alerts</span>
      </Link>

      {/* =========================================================================
          MAIN SARKARI POST CONTAINER CARD
         ========================================================================= */}
      <div className="bg-slate-950 border-2 border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden mb-10">

        {/* HEADER BANNER */}
        <div className="bg-gradient-to-b from-slate-900 to-slate-950 p-6 sm:p-8 text-center border-b-2 border-slate-700 space-y-3">
          <div className="text-xl sm:text-2xl font-black text-rose-500 uppercase tracking-wide">
            {org}
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-emerald-400 leading-tight">
            {post.category === 'Results' && `${postTitle}${/result/i.test(postTitle) ? '' : ' Result'} – Merit List & Cutoff Marks`}
            {post.category === 'Admit Cards' && `${postTitle}${/admit card|hall ticket/i.test(postTitle) ? '' : ' Admit Card'} – Download Hall Ticket & Exam City`}
            {post.category === 'Answer Key' && `${postTitle}${/answer key/i.test(postTitle) ? '' : ' Answer Key'} – Paper Solution`}
            {post.category === 'Syllabus' && `${postTitle}${/syllabus/i.test(postTitle) ? '' : ' Syllabus'} – Exam Pattern & PDF`}
            {post.category === 'Notices' && `${postTitle} – Official Notice`}
            {post.category === 'Admissions' && `${postTitle} – Admission & Counseling Details`}
            {(!post.category || post.category === 'Latest Jobs') && `${postTitle}${/recruitment/i.test(postTitle) ? '' : ' Recruitment'} – Apply Online & Eligibility`}
          </h1>
          <p className="text-xs text-slate-400">
            {post.category === 'Results' && 'सरकारी रिजल्ट 2026: मेरिट लिस्ट, कट-ऑफ और स्कोरकार्ड देखें।'}
            {post.category === 'Admit Cards' && 'एडमिट कार्ड 2026: हॉल टिकट और परीक्षा शहर की जानकारी डाउनलोड करें।'}
            {post.category === 'Answer Key' && 'आंसर की 2026: आधिकारिक उत्तर कुंजी और आपत्ति विवरण देखें।'}
            {post.category === 'Syllabus' && 'सिलेबस 2026: परीक्षा पैटर्न और पाठ्यक्रम पीडीएफ देखें।'}
            {(!post.category || post.category === 'Latest Jobs') && 'सरकारी नौकरी 2026: पात्रता, आयु सीमा, शुल्क और आवेदन लिंक देखें।'}
          </p>
          <div className="pt-1">
            <span className="text-xs sm:text-sm font-extrabold text-cyan-400 tracking-widest uppercase bg-slate-900 border border-cyan-500/30 px-4 py-1 rounded-full inline-block shadow-inner">
              WWW.SARKARIJOBALERTS.COM
            </span>
          </div>

          {/* Verified Author Byline & Dates */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs text-slate-400">
            <span className="inline-flex items-center space-x-1.5 text-slate-300 bg-slate-900/90 border border-slate-800 px-3 py-1 rounded-full">
              <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>By <Link href="/about/" className="text-cyan-400 hover:underline font-semibold">SarkariJobAlerts Editorial Team</Link></span>
            </span>
            <span className="inline-flex items-center space-x-1.5 text-slate-300 bg-slate-900/90 border border-slate-800 px-3 py-1 rounded-full">
              <Calendar className="w-3.5 h-3.5 text-emerald-400" />
              <span>Updated:</span>
              <time dateTime={isoModified} className="text-emerald-400 font-semibold">
                {formatDisplayDate(isoModified || post.postDate)}
              </time>
            </span>
            <span className="inline-flex items-center space-x-1.5 text-slate-400 bg-slate-900/90 border border-slate-800 px-3 py-1 rounded-full">
              <span>Published:</span>
              <time dateTime={isoDate} className="text-slate-300 font-semibold">
                {formatDisplayDate(isoDate)}
              </time>
            </span>
            {examHub && (
              <Link
                href={`/exams/${examHub.slug}/`}
                className="inline-flex items-center space-x-1.5 text-cyan-300 bg-cyan-950/50 border border-cyan-500/40 px-3 py-1 rounded-full hover:bg-cyan-900/60"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{examHub.name} Exam Hub</span>
              </Link>
            )}
          </div>
        </div>

        {/* FEATURED BANNER IMAGE */}
        <div className="w-full border-b-2 border-slate-700 bg-slate-900/60 overflow-hidden flex justify-center">
          <img
            src="/sarkari-job.jpg"
            alt={`${postTitle} – ${org} Official Notification (${formatDisplayDate(isoDate) || '2026'})`}
            width={1200}
            height={675}
            className="w-full max-h-[420px] object-cover"
            loading="eager"
          />
        </div>

        {/* =========================================================================
            SECTION 1: FACTUAL OVERVIEW & WHAT CHANGED
           ========================================================================= */}
        {(post.shortInfo || post.changeNote || post.whatChanged) && (
          <section className="p-6 sm:p-8 bg-slate-900/50 border-b-2 border-slate-700 space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-cyan-400 tracking-wide flex items-center space-x-2">
              <FileText className="w-5 h-5 text-cyan-400 flex-shrink-0" />
              <span>Notification Overview</span>
            </h2>

            {(post.changeNote || post.whatChanged) && (
              <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-xs sm:text-sm text-emerald-300">
                <strong>What Changed:</strong> {cleanText(post.changeNote || post.whatChanged, 300)}
              </div>
            )}

            {post.shortInfo && (
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {cleanText(post.shortInfo, 0)}
              </p>
            )}
          </section>
        )}

        {/* =========================================================================
            SECTION 2: IMPORTANT DATES & APPLICATION FEE (Fact-Only)
           ========================================================================= */}
        {(dates.length > 0 || fees.length > 0) && (
          <section className="border-b-2 border-slate-700 bg-slate-950">
            <div className="p-6 border-b border-slate-800 bg-slate-900/30 text-center">
              <h2 className="text-xl font-black text-emerald-400 uppercase tracking-wide flex items-center justify-center space-x-2">
                <Calendar className="w-5 h-5 text-emerald-400" />
                <span>Important Dates{fees.length > 0 ? ' & Application Fee' : ''}</span>
              </h2>
            </div>

            <div className={`grid grid-cols-1 ${dates.length > 0 && fees.length > 0 ? 'md:grid-cols-2 md:divide-x' : ''} divide-y md:divide-y-0 divide-slate-800`}>
              {dates.length > 0 && (
                <div className="p-6 space-y-3">
                  <h3 className="text-sm font-extrabold text-slate-200 uppercase tracking-wider flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-emerald-400" />
                    <span>Important Dates</span>
                  </h3>
                  <div className="overflow-x-auto rounded-xl border border-slate-800">
                    <table className="w-full text-left text-xs sm:text-sm text-slate-300 border-collapse">
                      <thead className="bg-slate-900 text-slate-200 font-extrabold uppercase border-b border-slate-800">
                        <tr>
                          <th scope="col" className="py-3 px-4 text-left border-r border-slate-800">Event</th>
                          <th scope="col" className="py-3 px-4 text-right">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800 bg-slate-950/60">
                        {dates.map((d, i) => (
                          <tr key={i} className="hover:bg-slate-900/50">
                            <td className="py-3 px-4 font-bold text-slate-200 border-r border-slate-800">
                              {cleanText(d.eventName || d.title, 0)}
                            </td>
                            <td className="py-3 px-4 font-bold text-emerald-400 text-right">
                              {cleanText(d.dateValue || d.dateVal, 0)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {fees.length > 0 && (
                <div className="p-6 space-y-3">
                  <h3 className="text-sm font-extrabold text-slate-200 uppercase tracking-wider flex items-center space-x-2">
                    <CreditCard className="w-4 h-4 text-cyan-400" />
                    <span>Application Fee</span>
                  </h3>
                  <div className="overflow-x-auto rounded-xl border border-slate-800">
                    <table className="w-full text-left text-xs sm:text-sm text-slate-300 border-collapse">
                      <thead className="bg-slate-900 text-slate-200 font-extrabold uppercase border-b border-slate-800">
                        <tr>
                          <th scope="col" className="py-3 px-4 text-left border-r border-slate-800">Category</th>
                          <th scope="col" className="py-3 px-4 text-right">Fee</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800 bg-slate-950/60">
                        {fees.map((f, i) => (
                          <tr key={i} className="hover:bg-slate-900/50">
                            <td className="py-3 px-4 font-bold text-slate-200 border-r border-slate-800">
                              {cleanText(f.category, 0)}
                            </td>
                            <td className="py-3 px-4 font-bold text-cyan-400 text-right">
                              {cleanText(f.amount || f.feeVal, 0)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {post.paymentMode && (
                    <p className="text-[11px] text-slate-400 italic pt-1">
                      Payment Mode: {cleanText(post.paymentMode, 0)}
                    </p>
                  )}
                </div>
              )}
            </div>
          </section>
        )}

        {/* =========================================================================
            SECTION 3: AGE LIMIT, VACANCIES & SELECTION (Fact-Only)
           ========================================================================= */}
        {(post.ageLimit?.minAge || post.ageLimit?.maxAge || post.ageLimit?.asOnDate || vacancies.length > 0 || post.salary || post.payScale || post.selectionProcess) && (
          <section className="p-6 sm:p-8 border-b-2 border-slate-700 bg-slate-900/40 space-y-6">
            {(post.ageLimit?.minAge || post.ageLimit?.maxAge || post.ageLimit?.asOnDate) && (
              <div className="space-y-3">
                <h2 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center space-x-2">
                  <UserCheck className="w-4 h-4 text-amber-400" />
                  <span>Age Limit</span>
                </h2>
                <div className="overflow-x-auto rounded-xl border border-slate-800">
                  <table className="w-full text-left text-xs sm:text-sm text-slate-300 border-collapse">
                    <tbody className="divide-y divide-slate-800 bg-slate-950/70">
                      {post.ageLimit.minAge && (
                        <tr className="hover:bg-slate-900/50">
                          <td className="py-3 px-4 font-bold text-slate-200 border-r border-slate-800">Minimum Age</td>
                          <td className="py-3 px-4 font-bold text-white text-right">{cleanText(post.ageLimit.minAge, 0)}</td>
                        </tr>
                      )}
                      {post.ageLimit.maxAge && (
                        <tr className="hover:bg-slate-900/50">
                          <td className="py-3 px-4 font-bold text-slate-200 border-r border-slate-800">Maximum Age</td>
                          <td className="py-3 px-4 font-bold text-white text-right">{cleanText(post.ageLimit.maxAge, 0)}</td>
                        </tr>
                      )}
                      {post.ageLimit.asOnDate && (
                        <tr className="hover:bg-slate-900/50">
                          <td className="py-3 px-4 font-bold text-slate-200 border-r border-slate-800">Age As On Date</td>
                          <td className="py-3 px-4 font-bold text-emerald-400 text-right">{cleanText(post.ageLimit.asOnDate, 0)}</td>
                        </tr>
                      )}
                      {post.ageLimit.relaxationInfo && (
                        <tr className="hover:bg-slate-900/50">
                          <td className="py-3 px-4 font-bold text-slate-200 border-r border-slate-800">Age Relaxation</td>
                          <td className="py-3 px-4 text-slate-300 text-right text-xs">
                            {cleanText(post.ageLimit.relaxationInfo, 0)}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {vacancies.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center space-x-2">
                  <Building2 className="w-4 h-4 text-pink-400" />
                  <span>Vacancy &amp; Qualification Details</span>
                </h2>
                <div className="overflow-x-auto rounded-xl border border-slate-800">
                  <table className="w-full text-left text-xs sm:text-sm text-slate-300 border-collapse">
                    <thead className="bg-slate-900 text-slate-200 font-extrabold uppercase border-b border-slate-800 text-center">
                      <tr>
                        <th scope="col" className="py-3 px-4 text-left border-r border-slate-800">Post Name</th>
                        <th scope="col" className="py-3 px-4 border-r border-slate-800 w-28">Posts</th>
                        {vacancies.some((v) => v.ageLimit) && (
                          <th scope="col" className="py-3 px-4 border-r border-slate-800 w-28">Age Limit</th>
                        )}
                        <th scope="col" className="py-3 px-4 text-left">Qualification</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 bg-slate-950/70">
                      {vacancies.map((v, i) => (
                        <tr key={i} className="hover:bg-slate-900/50">
                          <td className="py-3.5 px-4 font-bold text-white border-r border-slate-800">{cleanText(v.postName, 0)}</td>
                          <td className="py-3.5 px-4 text-center font-extrabold text-pink-400 border-r border-slate-800">{cleanText(v.totalPost || v.totalPosts, 0) || '-'}</td>
                          {vacancies.some((row) => row.ageLimit) && (
                            <td className="py-3.5 px-4 text-center font-bold text-emerald-400 border-r border-slate-800">{cleanText(v.ageLimit, 0) || '-'}</td>
                          )}
                          <td className="py-3.5 px-4 text-xs text-slate-300 leading-relaxed">{cleanText(v.eligibility, 0)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {(post.salary || post.payScale) && (
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-1">
                <h2 className="text-sm font-extrabold text-emerald-400 uppercase tracking-wider">Salary / Pay Scale</h2>
                <p className="text-xs sm:text-sm text-slate-300">{cleanText(post.salary || post.payScale, 0)}</p>
              </div>
            )}

            {post.selectionProcess && (
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-6 space-y-2">
                <h2 className="text-base font-extrabold text-cyan-400 flex items-center space-x-2">
                  <GraduationCap className="w-5 h-5 text-cyan-400" />
                  <span>Selection Process</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {cleanText(post.selectionProcess, 0)}
                </p>
              </div>
            )}
          </section>
        )}

        {/* =========================================================================
            SECTION 4: STEP-BY-STEP GUIDE (Only when real steps exist)
           ========================================================================= */}
        {Array.isArray(post.howToApply) && post.howToApply.length > 0 && (
          <section className="p-6 sm:p-8 border-b-2 border-slate-700 bg-slate-950 space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-emerald-400 uppercase tracking-wide flex items-center justify-center space-x-2">
              <ListOrdered className="w-6 h-6 text-emerald-400" />
              <span>
                {post.category === 'Results' && 'How to Check Result'}
                {post.category === 'Admit Cards' && 'How to Download Admit Card'}
                {post.category === 'Answer Key' && 'How to Download Answer Key'}
                {post.category === 'Syllabus' && 'How to Download Syllabus'}
                {(!post.category || post.category === 'Latest Jobs') && 'How to Apply'}
              </span>
            </h2>
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-7">
              <ol className="list-decimal pl-5 space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed marker:text-emerald-400 marker:font-black">
                {post.howToApply.map((step, idx) => (
                  <li key={idx}>{cleanText(step, 0)}</li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* =========================================================================
            SECTION 5: USEFUL IMPORTANT DIRECT LINKS TABLE
           ========================================================================= */}
        <section className="p-6 sm:p-8 bg-slate-950 border-b-2 border-slate-700 space-y-4">
          <div className="text-center space-y-1">
            <h2 className="text-xl font-black text-emerald-400 uppercase tracking-wide border-b border-slate-800 pb-3">
              {postTitle} – Useful Important Direct Links
            </h2>
            <p className="text-xs text-slate-400">
              Direct access to official application forms, notification PDFs, and candidate login dashboards.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left text-xs sm:text-sm text-slate-300">
              <tbody className="divide-y divide-slate-800">
                {links.length === 0 ? (
                  <tr>
                    <td colSpan={2} className="py-4 px-4 text-center text-slate-400">
                      Visit the official recruitment portal for online application submission.
                    </td>
                  </tr>
                ) : (
                  links.map((link, i) => {
                    const labelStr = cleanText(link.label || link.linkTitle, 70);
                    return (
                      <tr key={i} className="hover:bg-slate-900/60">
                        <td className="py-3.5 px-4 font-bold text-slate-200">
                          {labelStr}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-1.5 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-extrabold text-xs px-4 py-2 rounded-lg transition-all shadow-md group"
                          >
                            <span>Click Here</span>
                            <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                          </a>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Official Source Citation & Verification */}
          <div className="mt-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="flex items-center space-x-1.5 font-bold text-slate-200">
                <Building2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>
                  Source:{' '}
                  {getOfficialSourceUrl(post) ? (
                    <a
                      href={getOfficialSourceUrl(post)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-400 underline hover:text-cyan-300 break-all"
                    >
                      {getOfficialSourceUrl(post)}
                    </a>
                  ) : (
                    org
                  )}
                </span>
              </span>
              <span className="text-[11px] text-slate-400">
                Last verified: {isoModified || isoDate || 'N/A'} •{' '}
                <Link href={`/contact/?report=${encodeURIComponent(post.slug)}`} className="text-amber-400 hover:underline">
                  Report an error
                </Link>
              </span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              SarkariJobAlerts.com is not a government website. Always verify dates, eligibility, and fees on the official website before applying.
            </p>
          </div>
        </section>

        {/* =========================================================================
            AUTHOR BIO (E-E-A-T TRUST SIGNAL)
           ========================================================================= */}
        <div className="px-6 sm:px-8">
          <div className="my-4 p-4 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-slate-200">Free Aspirant Tools:</span>
            <div className="flex flex-wrap gap-3">
              <Link href="/tools/age-calculator/" className="text-cyan-400 hover:underline">Age Calculator</Link>
              <Link href="/tools/photo-signature-resizer/" className="text-indigo-400 hover:underline">Photo &amp; Signature Resizer</Link>
              <Link href="/tools/eligibility-checker/" className="text-emerald-400 hover:underline">Eligibility Checker</Link>
            </div>
          </div>
          <StickyAlertBar />
          <AuthorBio postTitle={postTitle} />
        </div>

        {/* =========================================================================
            SECTION 6: FREQUENTLY ASKED QUESTIONS (FAQS) WITH SCHEMA.ORG MARKUP
           ========================================================================= */}
        <FAQSchema post={post} />

      </div>

      {/* RELATED SARKARI JOB ALERTS */}
      {relatedPosts.length > 0 && (
        <div className="mt-10 bg-slate-950 border-2 border-slate-700/80 rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-950 to-slate-900 border-b border-indigo-500/30 px-5 py-4">
            <h2 className="text-lg font-bold text-indigo-400 tracking-wide">
              Related Sarkari Job Alerts
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">More {post.category} updates you may be interested in</p>
          </div>
          <ul className="divide-y divide-slate-800/80 p-2">
            {relatedPosts.map((item, index) => {
              const relTitle = cleanText(item.rewrittenTitle || item.title, 100);
              const relOrg = cleanText(item.organizationName || item.organization, 50);
              return (
                <li key={index} className="group">
                  <Link
                    href={`/job/${item.slug}/`}
                    className="block p-3.5 rounded-xl hover:bg-indigo-950/40 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <h3 className="text-sm font-semibold text-slate-200 group-hover:text-indigo-300 line-clamp-2 leading-snug">
                          {relTitle}
                        </h3>
                        <p className="text-[11px] text-slate-400">
                          {relOrg} {item.totalVacancies && item.totalVacancies !== 'N/A' ? `• ${cleanText(item.totalVacancies, 20)} Posts` : ''}
                        </p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-1 transition-transform flex-shrink-0 ml-2 mt-0.5" />
                    </div>
                    {item.postDate && (
                      <span className="text-[11px] text-indigo-400/80 mt-1 inline-block font-medium">
                        Updated: {formatDisplayDate(item.postDate || item.publishedDate)}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </article>
  );
}
