import { notFound } from 'next/navigation';
import seedPosts from '../../../lib/seedPosts.json';
import { QUALIFICATION_HUBS, matchHubPosts, splitActiveAndArchive } from '../../../lib/hubTaxonomy';
import { cleanText, formatDisplayDate } from '../../../lib/seoHelpers';
import Breadcrumbs from '../../../components/Breadcrumbs';
import HubListingView from '../../../components/HubListingView';
import CollectionPageSchema from '../../../components/CollectionPageSchema';

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return QUALIFICATION_HUBS.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }) {
  const hub = QUALIFICATION_HUBS.find((h) => h.slug === params.slug);
  if (!hub) return { title: 'Qualification Jobs Not Found' };
  const title = `${hub.name} Govt Jobs 2026: Latest Vacancies & Apply Online`.slice(0, 60);
  const description = `Find ${hub.name} government job vacancies, recruitment notifications, admit cards, and results for 2026 across Central and State boards.`.slice(0, 155);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `https://sarkarijobalerts.com/qualification/${hub.slug}/` },
    openGraph: { title, description, url: `https://sarkarijobalerts.com/qualification/${hub.slug}/`, type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default function QualificationHubPage({ params }) {
  const hub = QUALIFICATION_HUBS.find((h) => h.slug === params.slug);
  if (!hub) notFound();

  const matching = matchHubPosts(seedPosts, hub);
  const { active, archive } = splitActiveAndArchive(matching);

  const toCard = (p) => ({
    slug: p.slug,
    category: p.category,
    title: p.title,
    rewrittenTitle: p.rewrittenTitle,
    organizationName: p.organizationName,
    postDate: formatDisplayDate(p.postDate || p.publishedDate),
    shortInfo: cleanText(p.shortInfo, 150),
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <CollectionPageSchema
        title={`${hub.name} Govt Jobs 2026`}
        description={`Latest ${hub.name} government job notifications and vacancies.`}
        url={`https://sarkarijobalerts.com/qualification/${hub.slug}/`}
        items={active}
      />
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: `${hub.name} Jobs`, href: `/qualification/${hub.slug}/` },
        ]}
      />
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-3">
        <h1 className="text-3xl sm:text-4xl font-black text-white">{hub.name} Govt Jobs 2026</h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          Showing {active.length} active and {archive.length} archived government job updates matching {hub.name} eligibility. Verify exact qualification rules in each official notification.
        </p>
      </div>

      <HubListingView activePosts={active.map(toCard)} archivePosts={archive.map(toCard)} hubName={hub.name} />

      <section className="glass-card rounded-2xl p-6 border border-slate-800 space-y-3">
        <h2 className="text-lg font-bold text-amber-400">Frequently Asked Questions</h2>
        <div className="space-y-2 text-xs sm:text-sm text-slate-300">
          <p><strong>How many {hub.name} jobs are active?</strong> There are currently {active.length} active notifications and {archive.length} archived listings for {hub.name} candidates.</p>
          <p><strong>Do all posts accept {hub.name} alone?</strong> Some recruitments require additional certificates or age criteria; check the post-wise eligibility table on each page.</p>
        </div>
      </section>
    </div>
  );
}
