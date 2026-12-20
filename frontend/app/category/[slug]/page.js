import { notFound } from 'next/navigation';
import seedPosts from '../../../lib/seedPosts.json';
import { CATEGORY_HUBS, matchHubPosts, splitActiveAndArchive } from '../../../lib/hubTaxonomy';
import { cleanText, formatDisplayDate } from '../../../lib/seoHelpers';
import Breadcrumbs from '../../../components/Breadcrumbs';
import HubListingView from '../../../components/HubListingView';
import CollectionPageSchema from '../../../components/CollectionPageSchema';

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return CATEGORY_HUBS.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }) {
  const hub = CATEGORY_HUBS.find((h) => h.slug === params.slug);
  if (!hub) return { title: 'Category Not Found' };
  const title = `${hub.name}: Latest Notifications, Admit Card & Result`.slice(0, 60);
  const description = `Latest ${hub.name} recruitment notifications, admit cards, answer keys, and results from official portals.`.slice(0, 155);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `https://sarkarijobalerts.com/category/${hub.slug}/` },
    openGraph: { title, description, url: `https://sarkarijobalerts.com/category/${hub.slug}/`, type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default function CategoryHubPage({ params }) {
  const hub = CATEGORY_HUBS.find((h) => h.slug === params.slug);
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
        title={`${hub.name}: Latest Notifications, Admit Card & Result`}
        description={`Latest ${hub.name} recruitment updates and exam alerts.`}
        url={`https://sarkarijobalerts.com/category/${hub.slug}/`}
        items={active}
      />
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: hub.name, href: `/category/${hub.slug}/` },
        ]}
      />
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-3">
        <h1 className="text-3xl sm:text-4xl font-black text-white">{hub.name}</h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          Browse {active.length} active and {archive.length} archived {hub.name} notifications, admit cards, and exam results.
        </p>
      </div>

      <HubListingView activePosts={active.map(toCard)} archivePosts={archive.map(toCard)} hubName={hub.name} />

      <section className="glass-card rounded-2xl p-6 border border-slate-800 space-y-3">
        <h2 className="text-lg font-bold text-amber-400">Frequently Asked Questions</h2>
        <div className="space-y-2 text-xs sm:text-sm text-slate-300">
          <p><strong>How many {hub.name} updates are active?</strong> Currently {active.length} active notifications and {archive.length} archived posts are listed under {hub.name}.</p>
        </div>
      </section>
    </div>
  );
}
