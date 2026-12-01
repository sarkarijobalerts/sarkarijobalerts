import Link from 'next/link';
import { EXAM_HUBS } from '../../lib/examHubs';
import { ArrowLeft, BookOpen } from 'lucide-react';

export const dynamic = 'force-static';

export const metadata = {
  title: { absolute: 'Exam Hubs 2026: SSC, RRB, UPSC, UPPSC, IBPS & TET' },
  description: 'Browse dedicated exam hubs for SSC CGL, CHSL, GD, RRB NTPC, Group D, UPPSC, BPSC, UPTET, CTET, IBPS, SBI, and Police exams.',
  alternates: { canonical: 'https://sarkarijobalerts.com/exams/' },
};

export default function ExamsIndexPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <Link href="/" className="inline-flex items-center space-x-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </Link>
      <h1 className="text-3xl sm:text-4xl font-black text-white">Major Government Exam Hubs</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {EXAM_HUBS.map((hub) => (
          <Link key={hub.slug} href={`/exams/${hub.slug}/`} className="glass-card rounded-2xl p-5 border border-slate-800 hover:border-cyan-500/50 transition-colors space-y-2">
            <div className="flex items-center space-x-2 text-cyan-400 font-bold text-lg">
              <BookOpen className="w-5 h-5" />
              <span>{hub.name}</span>
            </div>
            <p className="text-xs text-slate-300">{hub.fullName}</p>
            <p className="text-[11px] text-slate-400">{hub.conductor}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
