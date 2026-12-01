import Link from 'next/link';
import { ShieldCheck, Target, Zap, Award, ArrowLeft, UserCheck, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'About Us & Editorial Standards',
  description: 'Learn about SarkariJobAlerts.com, our editorial team, and how we verify government job notifications from official websites.',
  openGraph: {
    title: 'About Us & Editorial Standards',
    description: 'Learn about SarkariJobAlerts.com, our editorial team, and how we verify government job notifications from official websites.',
    url: 'https://sarkarijobalerts.com/about/',
    siteName: 'SarkariJobAlerts',
    images: [
      {
        url: 'https://sarkarijobalerts.com/og-banner.png',
        width: 1200,
        height: 630,
        alt: 'About SarkariJobAlerts.com Editorial Team',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@SarkariJobAlert',
    creator: '@SarkariJobAlert',
    title: 'About Us & Editorial Standards',
    description: 'Learn about SarkariJobAlerts.com, our editorial team, and how we verify government job notifications from official websites.',
    images: ['https://sarkarijobalerts.com/og-banner.png'],
  },
  alternates: {
    canonical: 'https://sarkarijobalerts.com/about/',
  },
};

export default function AboutPage() {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About SarkariJobAlerts.com and Editorial Team',
    url: 'https://sarkarijobalerts.com/about/',
    publisher: {
      '@type': 'Organization',
      name: 'SarkariJobAlerts',
      url: 'https://sarkarijobalerts.com',
      logo: 'https://sarkarijobalerts.com/icon.png',
    },
    mainEntity: {
      '@type': 'Organization',
      name: 'SarkariJobAlerts Editorial Team',
      description: 'Editorial verification team collecting and verifying official government job notifications, admit cards, and exam results.',
    },
  };

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 text-slate-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />

      <Link
        href="/"
        className="inline-flex items-center space-x-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 mb-6 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </Link>

      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl space-y-6">
        <div className="border-b border-slate-800 pb-4">
          <h1 className="text-3xl font-extrabold text-white">About SarkariJobAlerts.com</h1>
          <p className="text-sm text-cyan-400 font-semibold mt-1">
            Official Government Job, Admit Card &amp; Exam Result Updates
          </p>
        </div>

        <p className="text-sm sm:text-base leading-relaxed">
          <strong>SarkariJobAlerts.com</strong> is an independent informational portal. We collect notifications from official government websites and verify key details—dates, fees, age limits, and official links—before publishing.
        </p>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
          <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 space-y-2">
            <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400 w-fit">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base">Official Source Collection</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              We monitor central and state government recruitment websites and link directly to the primary notification PDF and official portal.
            </p>
          </div>

          <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 space-y-2">
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 w-fit">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base">Factual Accuracy First</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              We maintain strict standards for dates, application fee structures, age limits, vacancy tables, and official links to eliminate copy-paste errors.
            </p>
          </div>
        </div>

        {/* Editorial Team & E-E-A-T Author Signal */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Editorial Board &amp; Fact-Checking Standards</h2>
              <p className="text-xs text-cyan-400">Commitment to Provenance, Accuracy, and Candidate Trust</p>
            </div>
          </div>
          
          <div className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <p>
              Every notification published on SarkariJobAlerts.com is reviewed and verified by the <strong>SarkariJobAlerts Editorial Team</strong> against the primary official notification before publishing:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Primary government portal gazette confirmation</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Exact application open and closing timestamps</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Category-wise fee and age reservation norms</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Secure HTTPS destination links only</span>
              </li>
            </ul>
          </div>
        </div>

        <h2 className="text-xl font-bold text-white pt-4">What We Offer</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-300">
          <li><strong>Latest Govt Jobs:</strong> Detailed notifications for SSC, UPSC, Railways, Banking, Police, Defense, and Teaching sectors.</li>
          <li><strong>Admit Cards:</strong> Direct hall ticket download links and exam city intimation slip notifications.</li>
          <li><strong>Exam Results:</strong> Instant access to merit lists, cutoff marks PDFs, and candidate scorecards.</li>
          <li><strong>Google Jobs Rich Snippets:</strong> Dynamic <code>JobPosting</code> schema integration to help candidates discover notifications directly via Google Search.</li>
          <li><strong>AI Search Optimization:</strong> Compliant with <code>llms.txt</code> standards for structured machine consumption by AI models.</li>
        </ul>

        <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 mt-6 text-xs text-slate-400 leading-relaxed">
          <strong className="text-slate-200">Note:</strong> SarkariJobAlerts.com is an informational web portal and is not associated with any government organization. For complete legal guidelines, please visit our <Link href="/disclaimer/" className="text-cyan-400 underline">Disclaimer</Link> page.
        </div>
      </div>
    </article>
  );
}
