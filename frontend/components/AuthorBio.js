import Link from 'next/link';
import { ShieldCheck, ExternalLink } from 'lucide-react';

export default function AuthorBio() {
  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/60 border-2 border-slate-800 rounded-2xl p-6 sm:p-7 shadow-xl space-y-4 my-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20 font-black text-lg flex-shrink-0">
            SJ
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-base font-extrabold text-white">SarkariJobAlerts Editorial Team</h3>
              <span className="inline-flex items-center space-x-1 bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-full">
                <ShieldCheck className="w-3 h-3" />
                <span>Verified Desk</span>
              </span>
            </div>
            <p className="text-xs text-cyan-400 font-medium">Official Notification Verification &amp; Publishing Desk</p>
          </div>
        </div>

        <Link
          href="/editorial-policy/"
          className="inline-flex items-center space-x-1.5 text-xs text-slate-300 hover:text-cyan-400 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 px-3.5 py-1.5 rounded-xl font-semibold transition-colors w-fit"
        >
          <span>Editorial Policy</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="text-xs sm:text-sm text-slate-300 leading-relaxed space-y-2">
        <p>
          We collect notifications from official government websites and verify key details—including important dates, eligibility criteria, application fees, and official apply links—against the primary notification PDF before publishing.
        </p>
        <p className="text-slate-400 text-xs">
          SarkariJobAlerts.com is an independent informational portal and is not affiliated with any government agency. Read our{' '}
          <Link href="/fact-checking-policy/" className="text-cyan-400 underline hover:text-cyan-300">Fact-Checking Policy</Link> and{' '}
          <Link href="/disclaimer/" className="text-amber-400 underline hover:text-amber-300">Disclaimer</Link>.
        </p>
      </div>
    </div>
  );
}
