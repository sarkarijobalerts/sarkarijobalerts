'use client';

import { useState } from 'react';
import Link from 'next/link';
import seedPosts from '../../../lib/seedPosts.json';
import { CheckCircle2, ArrowLeft } from 'lucide-react';

const QUALS = [
  { id: '10th', label: '10th Pass / Matric', keywords: ['10th', 'matric', 'high school'] },
  { id: '12th', label: '12th Pass / Intermediate', keywords: ['12th', 'intermediate', '10+2', 'chsl'] },
  { id: 'graduate', label: 'Graduate / Bachelor Degree', keywords: ['graduate', 'graduation', 'bachelor', 'degree', 'cgl', 'upsc'] },
  { id: 'iti', label: 'ITI / Apprentice', keywords: ['iti', 'apprentice', 'trade'] },
  { id: 'diploma', label: 'Diploma / Polytechnic', keywords: ['diploma', 'polytechnic'] },
  { id: 'engineering', label: 'B.E. / B.Tech / Engineering', keywords: ['b.tech', 'b.e', 'engineering', 'engineer'] },
  { id: 'bed', label: 'B.Ed / D.El.Ed / TET', keywords: ['b.ed', 'tet', 'ctet', 'uptet', 'teacher'] },
];

export default function EligibilityCheckerPage() {
  const [qual, setQual] = useState('graduate');
  const [age, setAge] = useState('24');

  const selectedQual = QUALS.find((q) => q.id === qual) || QUALS[2];
  const userAge = Number(age) || 24;

  const matches = seedPosts
    .filter((p) => p.category === 'Latest Jobs')
    .filter((p) => {
      const hay = [
        p.title,
        p.rewrittenTitle,
        p.shortInfo,
        ...(p.vacanciesTable || []).map((v) => `${v.postName || ''} ${v.eligibility || ''}`),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      const qualOk = selectedQual.keywords.some((kw) => hay.includes(kw));
      const minA = Number(String(p.ageLimit?.minAge || '').match(/\d+/)?.[0] || 18);
      const maxA = Number(String(p.ageLimit?.maxAge || '').match(/\d+/)?.[0] || 45);
      return qualOk && userAge >= minA && userAge <= maxA;
    })
    .slice(0, 24);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Link href="/" className="inline-flex items-center space-x-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </Link>

      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-slate-800 space-y-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400"><CheckCircle2 className="w-7 h-7" /></div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">Govt Job Eligibility Checker</h1>
            <p className="text-xs text-slate-400">Filter government recruitment notifications matching your qualification and age.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="space-y-1.5 text-xs text-slate-300">
            <span className="font-bold">Highest Qualification</span>
            <select value={qual} onChange={(e) => setQual(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white">
              {QUALS.map((q) => (
                <option key={q.id} value={q.id}>{q.label}</option>
              ))}
            </select>
          </label>
          <label className="space-y-1.5 text-xs text-slate-300">
            <span className="font-bold">Your Age (Years)</span>
            <input type="number" min="14" max="65" value={age} onChange={(e) => setAge(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white" />
          </label>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-bold text-cyan-400">Matching Notifications ({matches.length})</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {matches.map((item) => (
              <Link key={item.slug} href={`/job/${item.slug}/`} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 transition-colors">
                <p className="text-sm font-bold text-slate-100 line-clamp-2">{item.rewrittenTitle || item.title}</p>
                <p className="text-[11px] text-slate-400 mt-1">{item.organizationName || 'Official Board'} • {item.postDate}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <section className="glass-card rounded-2xl p-6 border border-slate-800 space-y-3 text-sm text-slate-300 leading-relaxed">
        <h2 className="text-lg font-bold text-emerald-400">About Eligibility Verification</h2>
        <p>
          This tool filters listed notifications by your qualification keyword and general age range. Reserved-category candidates (SC, ST, OBC, EWS, PwBD) may receive upper age relaxation as specified in the official notification PDF. Always confirm final eligibility on the official recruitment portal before applying.
        </p>
      </section>
    </div>
  );
}
