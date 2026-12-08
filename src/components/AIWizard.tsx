'use client';

import { useState } from 'react';
import Link from 'next/link';
import { searchCuratedGuides, CuratedGuide } from '@/data/guides';
import { useMarketRegion } from '@/lib/useMarketRegion';

const CATEGORY_OPTIONS = [
  { label: 'Audio & Headphones', query: 'Audio', icon: '🎧' },
  { label: 'Computing & WFH', query: 'Computing', icon: '💻' },
  { label: 'Cameras & Drones', query: 'Cameras', icon: '📷' },
  { label: 'Wearables & Fitness', query: 'Wearables', icon: '⌚' },
  { label: 'Home & Kitchen', query: 'Smart Home', icon: '🏠' },
];

const PURPOSE_OPTIONS = [
  { label: 'Work & Studio', token: 'work' },
  { label: 'Everyday Value', token: 'everyday' },
  { label: 'Pro Performance', token: 'performance' },
];

const BUDGET_OPTIONS = [
  { label: 'Budget Value', token: 'budget' },
  { label: 'Mid-Range Sweet Spot', token: 'midrange' },
  { label: 'Flagship Premium', token: 'premium' },
];

export default function AIWizard() {
  const { market } = useMarketRegion();
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({ category: '', purpose: '', budget: '' });
  const [results, setResults] = useState<CuratedGuide[]>([]);
  const [loading, setLoading] = useState(false);

  const handleNext = (key: 'category' | 'purpose' | 'budget', value: string) => {
    const nextAnswers = { ...answers, [key]: value };
    setAnswers(nextAnswers);

    if (step < 3) {
      setStep((s) => s + 1);
    } else {
      void findMatches(nextAnswers);
    }
  };

  const findMatches = async (finalAnswers: typeof answers) => {
    setLoading(true);
    setStep(4);

    const query = `${finalAnswers.category} ${finalAnswers.purpose} ${finalAnswers.budget}`;
    let matched = searchCuratedGuides(query, 4);

    // Ensure at least category-relevant matches appear if tight filter returned few items
    if (matched.length === 0) {
      matched = searchCuratedGuides(finalAnswers.category, 4);
    }

    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(finalAnswers.category)}`);
      if (res.ok) {
        const data = (await res.json()) as { results?: CuratedGuide[] };
        if (Array.isArray(data.results) && data.results.length > 0 && matched.length === 0) {
          matched = data.results;
        }
      }
    } catch {
      // Offline / API fallback already covered by matched
    }

    setResults(matched);
    setLoading(false);
  };

  const reset = () => {
    setStep(1);
    setAnswers({ category: '', purpose: '', budget: '' });
    setResults([]);
  };

  return (
    <div className="relative z-20 mx-auto max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-[#0a0d16]/90 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
      <div className="absolute left-0 top-0 h-1 w-full bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 transition-all duration-500"
          style={{ width: `${(step / 4) * 100}%` }}
        />
      </div>

      <div className="mb-7 mt-1 text-center">
        <h3 className="flex items-center justify-center gap-2.5 text-2xl font-black tracking-tight text-white sm:text-3xl">
          <svg
            className="h-7 w-7 text-indigo-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Gear Finder Wizard
        </h3>
        <p className="mt-1.5 text-sm font-medium text-indigo-200/80">
          Pick category, use case, and budget to jump straight to our tested picks.
        </p>
      </div>

      <div className="flex min-h-[170px] flex-col justify-center">
        {step === 1 && (
          <div>
            <h4 className="mb-5 text-center text-lg font-bold text-white">
              What category are you shopping today?
            </h4>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
              {CATEGORY_OPTIONS.map((cat) => (
                <button
                  key={cat.query}
                  type="button"
                  onClick={() => handleNext('category', cat.query)}
                  className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3.5 text-center text-xs font-semibold text-white transition-all hover:scale-[1.03] hover:border-indigo-500/60 hover:bg-white/10 sm:text-sm"
                >
                  <span className="text-xl">{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h4 className="mb-5 text-center text-lg font-bold text-white">
              What is your main priority?
            </h4>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {PURPOSE_OPTIONS.map((purpose) => (
                <button
                  key={purpose.token}
                  type="button"
                  onClick={() => handleNext('purpose', purpose.token)}
                  className="rounded-xl border border-white/10 bg-white/5 p-4 text-center text-sm font-semibold text-white transition-all hover:scale-[1.02] hover:border-fuchsia-500/60 hover:bg-white/10"
                >
                  {purpose.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h4 className="mb-5 text-center text-lg font-bold text-white">
              Which price tier fits your budget?
            </h4>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {BUDGET_OPTIONS.map((budget) => (
                <button
                  key={budget.token}
                  type="button"
                  onClick={() => handleNext('budget', budget.token)}
                  className="rounded-xl border border-white/10 bg-white/5 p-4 text-center text-sm font-semibold text-white transition-all hover:scale-[1.02] hover:border-pink-500/60 hover:bg-white/10"
                >
                  {budget.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && loading && (
          <div className="flex flex-col items-center justify-center py-6">
            <div className="mb-3 h-8 w-8 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
            <p className="text-sm font-semibold text-slate-300">Finding matching guides...</p>
          </div>
        )}

        {step === 4 && !loading && (
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h4 className="text-lg font-bold text-white">Recommended Buying Guides</h4>
              <button
                type="button"
                onClick={reset}
                className="text-xs font-bold uppercase tracking-wider text-indigo-400 hover:text-white"
              >
                Reset Filter
              </button>
            </div>

            {results.length > 0 ? (
              <div className="flex flex-col gap-3">
                {results.map((res, idx) => (
                  <Link
                    href={`/en/article/${res.slug}`}
                    key={res.slug}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#04060a] p-4 transition-all hover:border-indigo-500/50 hover:bg-white/5"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-sm font-black text-white">
                        #{idx + 1}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-base font-bold text-white group-hover:text-indigo-300">
                          {res.shortName}
                        </p>
                        <p suppressHydrationWarning className="mt-0.5 text-xs text-slate-400">
                          {res.category} •{' '}
                          <span className="font-semibold text-emerald-400">
                            {market === 'IN' ? res.indiaPriceRange : res.globalPriceRange}
                          </span>
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-xs font-bold text-indigo-400">Read →</span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
                <p className="mb-3 text-sm text-slate-400">
                  No exact match for that filter combination.
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-bold text-white hover:bg-indigo-500"
                >
                  Try Another Selection
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
