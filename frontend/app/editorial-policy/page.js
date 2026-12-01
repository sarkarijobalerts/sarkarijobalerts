import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';

export const dynamic = 'force-static';

export const metadata = {
  title: { absolute: 'Editorial Policy | SarkariJobAlerts' },
  description: 'Editorial policy, source verification standards, and publishing guidelines for SarkariJobAlerts.com.',
  alternates: { canonical: 'https://sarkarijobalerts.com/editorial-policy/' },
};

export default function EditorialPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Editorial Policy', href: '/editorial-policy/' }]} />
      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-slate-800 space-y-5 text-sm text-slate-300 leading-relaxed">
        <h1 className="text-3xl font-black text-white">Editorial Policy</h1>
        <p>
          SarkariJobAlerts.com is an independent educational and informational portal. We collect notifications from official government recruitment websites and verify key details—such as dates, vacancies, fees, age limits, and official links—before publishing.
        </p>
        <h2 className="text-lg font-bold text-cyan-400">1. Primary Source Requirement</h2>
        <p>
          Every recruitment notice, admit card, answer key, syllabus, and result page must reference an official government or examination authority website. We do not invent dates, fees, or vacancy counts when a field is omitted in the official PDF.
        </p>
        <h2 className="text-lg font-bold text-cyan-400">2. Corrections &amp; Updates</h2>
        <p>
          When an official board issues a corrigendum, date extension, or revised result, we update the page and note the change. Readers can report errors at any time via our{' '}
          <Link href="/contact/" className="text-cyan-400 underline">Contact Page</Link>.
        </p>
      </div>
    </div>
  );
}
