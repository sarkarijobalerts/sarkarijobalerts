'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calendar, Building2, ArrowRight, Archive } from 'lucide-react';

const PAGE_SIZE = 24;

export default function HubListingView({ activePosts = [], archivePosts = [], hubName = '' }) {
  const [tab, setTab] = useState('active');
  const [page, setPage] = useState(1);

  const list = tab === 'active' ? activePosts : archivePosts;
  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const current = list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="space-y-6">
      {/* Active vs Archive Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-slate-900 border border-slate-800 p-1">
          <button
            type="button"
            onClick={() => { setTab('active'); setPage(1); }}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
              tab === 'active' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            Active Updates ({activePosts.length})
          </button>
          <button
            type="button"
            onClick={() => { setTab('archive'); setPage(1); }}
            className={`px-4 py-2 rounded-lg text-xs font-bold inline-flex items-center space-x-1.5 transition-colors ${
              tab === 'archive' ? 'bg-amber-500 text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Archive className="w-3.5 h-3.5" />
            <span>Archive ({archivePosts.length})</span>
          </button>
        </div>
        <span className="text-xs text-slate-400">
          Showing {current.length} of {list.length} {hubName} updates
        </span>
      </div>

      {current.length === 0 ? (
        <div className="glass-card rounded-2xl p-8 text-center border border-slate-800 text-slate-400 text-sm">
          No {tab === 'active' ? 'active' : 'archived'} notifications currently listed for {hubName}.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {current.map((item) => (
            <Link
              key={item.slug}
              href={`/job/${item.slug}/`}
              className="glass-card rounded-2xl p-5 border border-slate-800 hover:border-cyan-500/50 transition-all flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2">
                <span className="inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-cyan-400">
                  {item.category}
                </span>
                <h2 className="text-sm font-bold text-slate-100 leading-snug line-clamp-2">
                  {item.rewrittenTitle || item.title}
                </h2>
                {item.shortInfo && (
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{item.shortInfo}</p>
                )}
                {item.organizationName && (
                  <p className="text-xs text-slate-400 flex items-center space-x-1">
                    <Building2 className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="truncate">{item.organizationName}</span>
                  </p>
                )}
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs text-slate-400">
                <span className="inline-flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{item.postDate || 'Check Post'}</span>
                </span>
                <span className="text-cyan-400 font-semibold inline-flex items-center space-x-1">
                  <span>View</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-bold text-slate-200 disabled:opacity-40"
          >
            Previous
          </button>
          <span className="text-xs text-slate-400">
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-bold text-slate-200 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
