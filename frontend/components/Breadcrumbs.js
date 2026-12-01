import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

/**
 * Visual Breadcrumbs + Schema.org BreadcrumbList JSON-LD
 */
export default function Breadcrumbs({ items = [] }) {
  if (!items || items.length === 0) return null;

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: item.href.startsWith('http') ? item.href : `https://sarkarijobalerts.com${item.href}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <span key={item.href + idx} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-600" />}
              {isLast ? (
                <span className="text-slate-200 font-semibold truncate max-w-[260px]" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="text-cyan-400 hover:underline">
                  {item.label}
                </Link>
              )}
            </span>
          );
        })}
      </nav>
    </>
  );
}
