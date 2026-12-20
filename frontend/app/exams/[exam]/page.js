import Link from 'next/link';
import { notFound } from 'next/navigation';
import seedPosts from '../../../lib/seedPosts.json';
import { EXAM_HUBS, matchExamHub } from '../../../lib/examHubs';
import { formatDisplayDate } from '../../../lib/seoHelpers';
import { ArrowLeft, ExternalLink, Calendar, Award, FileText, Key, BookOpen, Briefcase } from 'lucide-react';

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return EXAM_HUBS.map((hub) => ({ exam: hub.slug }));
}

export async function generateMetadata({ params }) {
  const hub = EXAM_HUBS.find((h) => h.slug === params.exam);
  if (!hub) return { title: 'Exam Hub Not Found' };
  const title = `${hub.name} Exam Hub 2026: Notification, Admit Card, Result`;
  const description = `${hub.fullName} conducted by ${hub.conductor}. Latest notifications, admit card, answer key, syllabus, and exam pattern.`;
  return {
    title: { absolute: title.slice(0, 60) },
    description: description.slice(0, 155),
    alternates: { canonical: `https://sarkarijobalerts.com/exams/${hub.slug}/` },
    openGraph: { title: title.slice(0, 60), description: description.slice(0, 155), url: `https://sarkarijobalerts.com/exams/${hub.slug}/`, type: 'website' },
  };
}

export default function ExamHubPage({ params }) {
  const hub = EXAM_HUBS.find((h) => h.slug === params.exam);
  if (!hub) notFound();

  const matching = seedPosts.filter((p) => matchExamHub(p)?.slug === hub.slug);
  const byStage = {
    'Latest Jobs': matching.filter((p) => p.category === 'Latest Jobs'),
    'Admit Cards': matching.filter((p) => p.category === 'Admit Cards'),
    'Results': matching.filter((p) => p.category === 'Results'),
    'Answer Key': matching.filter((p) => p.category === 'Answer Key'),
    'Syllabus': matching.filter((p) => p.category === 'Syllabus'),
    'Notices': matching.filter((p) => p.category === 'Notices'),
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Link href="/exams/" className="inline-flex items-center space-x-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl">
        <ArrowLeft className="w-4 h-4" />
        <span>All Exam Hubs</span>
      </Link>

      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-slate-800 space-y-4">
        <h1 className="text-3xl sm:text-4xl font-black text-white">{hub.fullName} — सरकारी नौकरी 2026, एडमिट कार्ड और रिजल्ट</h1>
        <p className="text-sm text-slate-300">Conducting Body: <strong className="text-cyan-400">{hub.conductor}</strong> • Level: <strong>{hub.level}</strong></p>
        <p className="text-sm text-slate-300"><strong>Exam Pattern:</strong> {hub.pattern}</p>
        <a href={hub.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-400 hover:underline">
          <span>Official Portal: {hub.officialUrl}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Object.entries(byStage).map(([stage, items]) => (
          <div key={stage} className="glass-card rounded-2xl border border-slate-800 p-5 space-y-3">
            <h2 className="text-lg font-bold text-cyan-400 flex items-center space-x-2">
              {stage === 'Latest Jobs' && <Briefcase className="w-4 h-4" />}
              {stage === 'Admit Cards' && <FileText className="w-4 h-4" />}
              {stage === 'Results' && <Award className="w-4 h-4" />}
              {stage === 'Answer Key' && <Key className="w-4 h-4" />}
              {stage === 'Syllabus' && <BookOpen className="w-4 h-4" />}
              {stage === 'Notices' && <Calendar className="w-4 h-4" />}
              <span>{hub.name} {stage} ({items.length})</span>
            </h2>
            {items.length === 0 ? (
              <p className="text-xs text-slate-500">No active updates in this stage.</p>
            ) : (
              <ul className="divide-y divide-slate-800/80">
                {items.slice(0, 10).map((item) => (
                  <li key={item.slug} className="py-2.5">
                    <Link href={`/job/${item.slug}/`} className="text-sm font-semibold text-slate-200 hover:text-cyan-400 block">
                      {item.rewrittenTitle || item.title}
                    </Link>
                    {item.postDate && <span className="text-[11px] text-slate-400">Date: {formatDisplayDate(item.postDate || item.publishedDate)}</span>}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
