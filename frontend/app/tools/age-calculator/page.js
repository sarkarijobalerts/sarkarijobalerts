'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calculator, ArrowLeft } from 'lucide-react';

export default function AgeCalculatorPage() {
  const [dob, setDob] = useState('2000-01-15');
  const [asOn, setAsOn] = useState('2026-07-01');
  const [minAge, setMinAge] = useState('18');
  const [maxAge, setMaxAge] = useState('30');

  const calc = () => {
    const d1 = new Date(dob);
    const d2 = new Date(asOn);
    if (isNaN(d1.getTime()) || isNaN(d2.getTime()) || d2 < d1) return null;
    let years = d2.getFullYear() - d1.getFullYear();
    let months = d2.getMonth() - d1.getMonth();
    let days = d2.getDate() - d1.getDate();
    if (days < 0) {
      months--;
      const prevMonthDays = new Date(d2.getFullYear(), d2.getMonth(), 0).getDate();
      days += prevMonthDays;
    }
    if (months < 0) {
      years--;
      months += 12;
    }
    const min = Number(minAge) || 0;
    const max = Number(maxAge) || 100;
    const exactYears = years + months / 12 + days / 365.25;
    const eligible = exactYears >= min && exactYears <= max;
    return { years, months, days, eligible };
  };

  const res = calc();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Link href="/" className="inline-flex items-center space-x-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </Link>

      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-slate-800 space-y-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-400"><Calculator className="w-7 h-7" /></div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">Government Job Age Calculator</h1>
            <p className="text-xs text-slate-400">Calculate your exact age on the notification cut-off date (SSC, UPSC, RRB, State PSC).</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="space-y-1.5 text-xs text-slate-300">
            <span className="font-bold">Date of Birth</span>
            <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white" />
          </label>
          <label className="space-y-1.5 text-xs text-slate-300">
            <span className="font-bold">Age As On (Cut-off Date)</span>
            <input type="date" value={asOn} onChange={(e) => setAsOn(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white" />
          </label>
          <label className="space-y-1.5 text-xs text-slate-300">
            <span className="font-bold">Minimum Age (Years)</span>
            <input type="number" value={minAge} onChange={(e) => setMinAge(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white" />
          </label>
          <label className="space-y-1.5 text-xs text-slate-300">
            <span className="font-bold">Maximum Age (Years)</span>
            <input type="number" value={maxAge} onChange={(e) => setMaxAge(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white" />
          </label>
        </div>

        {res && (
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-700 space-y-2">
            <p className="text-lg font-black text-emerald-400">
              Exact Age: {res.years} Years, {res.months} Months, {res.days} Days
            </p>
            <p className={`text-xs font-bold ${res.eligible ? 'text-cyan-400' : 'text-rose-400'}`}>
              {res.eligible
                ? `Eligible for ${minAge}–${maxAge} years bracket (before category relaxation).`
                : `Outside ${minAge}–${maxAge} years unreserved bracket (check category age relaxation in official PDF).`}
            </p>
          </div>
        )}
      </div>

      <section className="glass-card rounded-2xl p-6 border border-slate-800 space-y-3 text-sm text-slate-300 leading-relaxed">
        <h2 className="text-lg font-bold text-cyan-400">How Government Exam Age Cut-Off Dates Work</h2>
        <p>
          Indian recruitment boards (such as SSC, UPSC, RRB, IBPS, and State PSCs) specify a fixed reference date—commonly 1st January, 1st July, or 1st August of the recruitment year—to determine candidate age eligibility. Always verify the exact &ldquo;Age As On&rdquo; date and category-wise upper age relaxation rules in the official notification PDF before submitting your application.
        </p>
      </section>
    </div>
  );
}
