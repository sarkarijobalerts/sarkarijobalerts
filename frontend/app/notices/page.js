import Link from 'next/link';
import seedPosts from '../../lib/seedPosts.json';
import { cleanText, formatDisplayDate } from '../../lib/seoHelpers';
import { ArrowLeft, AlertCircle } from 'lucide-react';

export const dynamic = 'force-static';

export const metadata = {
  title: { absolute: 'Exam Notices 2026: Cancelled, Postponed & Calendars' },
  description: 'Official government exam notices, revised exam calendars, postponed schedules, and cancellation updates.',
  alternates: { canonical: 'https://sarkarijobalerts.com/notices/' },
};

export default function NoticesPage() {
  const notices = seedPosts.filter((p) => p.category === 'Notices');
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <Link href="/" className="inline-flex items-center space-x-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </Link>
      <h1 className="text-3xl font-black text-white flex items-center space-x-2">
        <AlertCircle className="w-7 h-7 text-amber-400" />
        <span>Official Exam Notices &amp; Calendars</span>
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {notices.map((item) => (
          <Link key={item.slug} href={`/job/${item.slug}/`} className="glass-card rounded-2xl p-5 border border-slate-800 hover:border-amber-500/50 transition-colors space-y-2">
            <h2 className="text-sm font-bold text-slate-200">{item.rewrittenTitle || item.title}</h2>
            {item.shortInfo && <p className="text-xs text-slate-400 line-clamp-2">{cleanText(item.shortInfo, 140)}</p>}
            {item.postDate && <p className="text-xs text-slate-400">Date: {formatDisplayDate(item.postDate || item.publishedDate)}</p>}
          </Link>
        ))}
      </div>
    </div>
  );
}
