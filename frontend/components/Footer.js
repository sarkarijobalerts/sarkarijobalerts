import Link from 'next/link';
import { ShieldCheck, Mail, Globe, ExternalLink, Award, Sparkles } from 'lucide-react';
import { FacebookIcon, TelegramIcon } from './SocialLinks';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 py-12 mt-16 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-900">
          
          {/* Column 1: Brand & Tagline & Social Links */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-3 group">
              <img
                src="/favicon.ico"
                alt="SarkariJobAlerts Logo"
                className="w-10 h-10 rounded-xl shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform object-cover"
              />
              <div>
                <span className="text-xl sarkari-gradient-text font-black">SarkariJobAlerts</span>
                <span className="text-[10px] block text-cyan-400 font-bold tracking-widest uppercase">
                  VERIFIED GOVT JOB ALERTS
                </span>
              </div>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              We collect notifications from official government websites and verify key dates, eligibility, and official links before publishing.
            </p>
            <div className="text-xs text-slate-400 space-y-1">
              <p>
                Email:{' '}
                <a href="mailto:support@sarkarijobalerts.com" className="text-cyan-400 hover:underline">
                  support@sarkarijobalerts.com
                </a>
              </p>
              <p>
                Phone:{' '}
                <a href="tel:+918368398283" className="text-cyan-400 hover:underline">
                  +91-83683-98283
                </a>{' '}
                • Service Fee: <strong className="text-emerald-400">₹0 (100% Free)</strong>
              </p>
            </div>

            <div className="pt-2 space-y-2.5">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Official Channels:
              </h4>
              <div className="flex flex-wrap gap-2">
                <a
                  href="https://www.facebook.com/SarkariJobAlertsCom/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-slate-900 border border-slate-800 hover:border-blue-500/60 hover:bg-blue-950/40 text-slate-300 hover:text-blue-400 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all group"
                >
                  <FacebookIcon className="w-3.5 h-3.5 text-blue-500 group-hover:scale-110 transition-transform" />
                  <span>FB Page</span>
                </a>
                <a
                  href="https://t.me/sarkarijobalerts_live"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-slate-900 border border-slate-800 hover:border-sky-500/60 hover:bg-sky-950/40 text-slate-300 hover:text-sky-400 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all group"
                >
                  <TelegramIcon className="w-3.5 h-3.5 text-sky-400 group-hover:scale-110 transition-transform" />
                  <span>Telegram</span>
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-3 pt-1 text-xs text-cyan-400 font-semibold">
              <span className="inline-flex items-center space-x-1 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>100% Free Service</span>
              </span>
            </div>
          </div>

          {/* Column 2: Quick Portals */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-cyan-500 pl-2.5">
              Quick Portals
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/latest-jobs/" className="hover:text-cyan-400 transition-colors flex items-center space-x-1.5">
                  <span>› Latest Govt Jobs 2026</span>
                </Link>
              </li>
              <li>
                <Link href="/admit-cards/" className="hover:text-cyan-400 transition-colors flex items-center space-x-1.5">
                  <span>› Exam Admit Cards</span>
                </Link>
              </li>
              <li>
                <Link href="/results/" className="hover:text-cyan-400 transition-colors flex items-center space-x-1.5">
                  <span>› Sarkari Exam Results</span>
                </Link>
              </li>
              <li>
                <Link href="/answer-key/" className="hover:text-cyan-400 transition-colors flex items-center space-x-1.5">
                  <span>› Official Answer Keys</span>
                </Link>
              </li>
              <li>
                <Link href="/syllabus/" className="hover:text-cyan-400 transition-colors flex items-center space-x-1.5">
                  <span>› Exam Syllabus & Patterns</span>
                </Link>
              </li>
              <li>
                <Link href="/notices/" className="hover:text-cyan-400 transition-colors flex items-center space-x-1.5">
                  <span>› Official Notices & Calendars</span>
                </Link>
              </li>
              <li>
                <Link href="/exams/" className="hover:text-cyan-400 transition-colors flex items-center space-x-1.5">
                  <span>› All Exam Hubs (SSC, RRB, PSC)</span>
                </Link>
              </li>
              <li>
                <Link href="/tools/age-calculator/" className="hover:text-cyan-400 transition-colors flex items-center space-x-1.5">
                  <span>› Govt Job Age Calculator</span>
                </Link>
              </li>
              <li>
                <Link href="/tools/photo-signature-resizer/" className="hover:text-cyan-400 transition-colors flex items-center space-x-1.5">
                  <span>› Photo &amp; Signature Resizer</span>
                </Link>
              </li>
              <li>
                <Link href="/tools/eligibility-checker/" className="hover:text-cyan-400 transition-colors flex items-center space-x-1.5">
                  <span>› Job Eligibility Checker</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Aspirant Resources & E-E-A-T Trust */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-indigo-500 pl-2.5">
              Editorial & Trust
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/editorial-policy/" className="hover:text-indigo-400 transition-colors flex items-center space-x-1.5">
                  <span>› Editorial Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/fact-checking-policy/" className="hover:text-indigo-400 transition-colors flex items-center space-x-1.5">
                  <span>› Fact-Checking &amp; Corrections</span>
                </Link>
              </li>
              <li>
                <Link href="/disclaimer/" className="hover:text-indigo-400 transition-colors flex items-center space-x-1.5">
                  <span>› Non-Affiliation Declaration</span>
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-indigo-400 transition-colors flex items-center space-x-1.5">
                  <span>› Editorial Desk & Corrections</span>
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions/" className="hover:text-indigo-400 transition-colors flex items-center space-x-1.5">
                  <span>› Terms of Informational Use</span>
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="hover:text-indigo-400 transition-colors flex items-center space-x-1.5">
                  <span>› Privacy & Cookie Policy</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Important / Legal Pages (Google AdSense Mandatory) */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-emerald-500 pl-2.5">
              Legal & Support
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/about/" className="hover:text-emerald-400 transition-colors flex items-center space-x-1.5 font-medium">
                  <span>› About Us</span>
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-emerald-400 transition-colors flex items-center space-x-1.5 font-medium">
                  <span>› Contact Us</span>
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="hover:text-emerald-400 transition-colors flex items-center space-x-1.5 font-medium">
                  <span>› Privacy Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions/" className="hover:text-emerald-400 transition-colors flex items-center space-x-1.5 font-medium">
                  <span>› Terms and Conditions</span>
                </Link>
              </li>
              <li>
                <Link href="/disclaimer/" className="hover:text-emerald-400 transition-colors flex items-center space-x-1.5 font-medium">
                  <span>› Disclaimer</span>
                </Link>
              </li>
              <li>
                <a href="/llms.txt" className="hover:text-cyan-400 transition-colors flex items-center space-x-1.5 font-medium">
                  <span>› llms.txt (AI Crawler Index)</span>
                </a>
              </li>
              <li>
                <a href="/rss.xml" className="hover:text-amber-400 transition-colors flex items-center space-x-1.5 font-medium">
                  <span>› RSS Feed 2.0</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* State, Qualification & Sector Hubs */}
        <div className="py-6 border-b border-slate-800/80 grid grid-cols-1 md:grid-cols-3 gap-4 text-[11px] text-slate-400">
          <div>
            <p className="font-bold text-slate-200 uppercase mb-2">Jobs by State</p>
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              <Link href="/state/up-govt-jobs/" className="hover:text-cyan-400">UP</Link>
              <Link href="/state/bihar-govt-jobs/" className="hover:text-cyan-400">Bihar</Link>
              <Link href="/state/rajasthan-govt-jobs/" className="hover:text-cyan-400">Rajasthan</Link>
              <Link href="/state/mp-govt-jobs/" className="hover:text-cyan-400">MP</Link>
              <Link href="/state/haryana-govt-jobs/" className="hover:text-cyan-400">Haryana</Link>
              <Link href="/state/delhi-govt-jobs/" className="hover:text-cyan-400">Delhi</Link>
              <Link href="/state/uttarakhand-govt-jobs/" className="hover:text-cyan-400">Uttarakhand</Link>
              <Link href="/state/jharkhand-govt-jobs/" className="hover:text-cyan-400">Jharkhand</Link>
              <Link href="/state/punjab-govt-jobs/" className="hover:text-cyan-400">Punjab</Link>
              <Link href="/state/maharashtra-govt-jobs/" className="hover:text-cyan-400">Maharashtra</Link>
              <Link href="/state/gujarat-govt-jobs/" className="hover:text-cyan-400">Gujarat</Link>
              <Link href="/state/chhattisgarh-govt-jobs/" className="hover:text-cyan-400">Chhattisgarh</Link>
              <Link href="/state/all-india-govt-jobs/" className="hover:text-cyan-400">All India</Link>
            </div>
          </div>
          <div>
            <p className="font-bold text-slate-200 uppercase mb-2">Jobs by Qualification</p>
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              <Link href="/qualification/10th-pass/" className="hover:text-cyan-400">10th Pass</Link>
              <Link href="/qualification/12th-pass/" className="hover:text-cyan-400">12th Pass</Link>
              <Link href="/qualification/graduate/" className="hover:text-cyan-400">Graduate</Link>
              <Link href="/qualification/iti/" className="hover:text-cyan-400">ITI</Link>
              <Link href="/qualification/diploma/" className="hover:text-cyan-400">Diploma</Link>
              <Link href="/qualification/engineering/" className="hover:text-cyan-400">Engineering</Link>
              <Link href="/qualification/post-graduate/" className="hover:text-cyan-400">Post Graduate</Link>
              <Link href="/qualification/bed-teaching/" className="hover:text-cyan-400">B.Ed / Teaching</Link>
              <Link href="/qualification/nursing/" className="hover:text-cyan-400">Nursing</Link>
            </div>
          </div>
          <div>
            <p className="font-bold text-slate-200 uppercase mb-2">Jobs by Sector</p>
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              <Link href="/category/railway/" className="hover:text-cyan-400">Railway</Link>
              <Link href="/category/ssc/" className="hover:text-cyan-400">SSC</Link>
              <Link href="/category/banking/" className="hover:text-cyan-400">Banking</Link>
              <Link href="/category/police/" className="hover:text-cyan-400">Police</Link>
              <Link href="/category/defence/" className="hover:text-cyan-400">Defence</Link>
              <Link href="/category/teaching-tet/" className="hover:text-cyan-400">Teaching / TET</Link>
              <Link href="/category/upsc-state-psc/" className="hover:text-cyan-400">UPSC &amp; PSC</Link>
              <Link href="/category/psu/" className="hover:text-cyan-400">PSU</Link>
              <Link href="/category/anganwadi-ecce/" className="hover:text-cyan-400">Anganwadi / ECCE</Link>
            </div>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-8 text-center space-y-3">
          <p className="text-[11px] text-slate-400 max-w-4xl mx-auto leading-relaxed bg-slate-900/60 p-4 rounded-xl border border-slate-800/80">
            <strong className="text-amber-400">Non-Government Affiliation Disclaimer:</strong> SarkariJobAlerts.com is an independent informational portal and is not affiliated with the Government of India or any state government. All information is gathered from public sources for educational purposes. Candidates are strongly advised to verify all recruitment details on official government websites before applying.
          </p>
          <div className="text-xs text-slate-400 pt-2 font-medium">
            © 2026 <span className="text-slate-200 font-semibold">SarkariJobAlerts.com</span>. All Rights Reserved. Maintained by <Link href="/about/" className="text-cyan-400 font-semibold hover:underline">SarkariJobAlerts Editorial Team</Link>. Website Designed &amp; Developed by{' '}
            <a
              href="https://zestrank.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 font-bold hover:underline"
            >
              ZestRank
            </a>.
          </div>
        </div>

      </div>
    </footer>
  );
}
