import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';

export const dynamic = 'force-static';

export const metadata = {
  title: { absolute: 'Fact-Checking & Corrections Policy | SarkariJobAlerts' },
  description: 'How SarkariJobAlerts.com verifies government job dates, fees, age limits, and handles corrections.',
  alternates: { canonical: 'https://sarkarijobalerts.com/fact-checking-policy/' },
};

export default function FactCheckingPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Fact-Checking Policy', href: '/fact-checking-policy/' }]} />
      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-slate-800 space-y-5 text-sm text-slate-300 leading-relaxed">
        <h1 className="text-3xl font-black text-white">Fact-Checking &amp; Corrections Policy</h1>
        <p>
          Accuracy is critical for government exam aspirants. Before any notification goes live, we validate:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Important dates (start date, last date, exam date) against the official notice.</li>
          <li>Category-wise application fees and age limit cut-off dates.</li>
          <li>Working official apply links and notification PDFs.</li>
        </ul>
        <h2 className="text-lg font-bold text-emerald-400">Reporting an Error</h2>
        <p>
          If you spot an outdated date, broken link, or typo on any page, please use the &ldquo;Report an error&rdquo; link at the bottom of that post or write to us at{' '}
          <Link href="/contact/" className="text-cyan-400 underline">support@sarkarijobalerts.com</Link>.
        </p>
      </div>
    </div>
  );
}
