import { notFound } from 'next/navigation';
import seedPosts from '../../../lib/seedPosts.json';
import { STATE_HUBS, matchHubPosts, splitActiveAndArchive } from '../../../lib/hubTaxonomy';
import { cleanText, formatDisplayDate } from '../../../lib/seoHelpers';
import Breadcrumbs from '../../../components/Breadcrumbs';
import HubListingView from '../../../components/HubListingView';
import CollectionPageSchema from '../../../components/CollectionPageSchema';

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return STATE_HUBS.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }) {
  const hub = STATE_HUBS.find((h) => h.slug === params.slug);
  if (!hub) return { title: 'State Jobs Not Found' };
  const title = `${hub.short} Govt Jobs: Latest Sarkari Naukri & Results`.slice(0, 60);
  const description = `Latest ${hub.name} government job notifications, admit cards, results, and answer keys. Verified links from official state recruitment boards.`.slice(0, 155);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `https://sarkarijobalerts.com/state/${hub.slug}/` },
    openGraph: { title, description, url: `https://sarkarijobalerts.com/state/${hub.slug}/`, type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default function StateHubPage({ params }) {
  const hub = STATE_HUBS.find((h) => h.slug === params.slug);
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
        description={`Latest ${hub.name} government recruitment notifications, admit cards, and results.`}
        url={`https://sarkarijobalerts.com/state/${hub.slug}/`}
        items={active}
      />
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: `${hub.short} Govt Jobs`, href: `/state/${hub.slug}/` },
        ]}
      />
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-3">
        <h1 className="text-3xl sm:text-4xl font-black text-white">{hub.name} Govt Jobs</h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          Browse {active.length} active and {archive.length} archived government job notifications, admit cards, and results for {hub.name}. All updates link directly to official state and central portals.
        </p>
      </div>

      <HubListingView activePosts={active.map(toCard)} archivePosts={archive.map(toCard)} hubName={hub.short} />

      <section className="glass-card rounded-2xl p-6 border border-slate-800 space-y-3">
        <h2 className="text-lg font-bold text-amber-400">Frequently Asked Questions</h2>
        <div className="space-y-2 text-xs sm:text-sm text-slate-300">
          <p><strong>How many active {hub.short} notifications are listed?</strong> Currently {active.length} active updates and {archive.length} archived notices are tracked for {hub.name}.</p>
          <p><strong>Are application links verified?</strong> Every notification links to the official recruitment board portal for verification before applying.</p>
        </div>
      </section>
    </div>
  );
}
