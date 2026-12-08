'use client';

import { useState, type FormEvent } from 'react';

export default function PriceDropWidget({
  articleSlug,
  productName,
}: {
  articleSlug: string;
  productName: string;
}) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch('/api/subscribe-price-drop', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          article_slug: articleSlug,
          product_name: productName,
        }),
      });

      if (res.ok) {
        setStatus('success');
      } else {
        setErrorMsg('Unable to save alert right now. Please try again shortly.');
        setStatus('error');
      }
    } catch {
      setErrorMsg('Network error saving price alert. Please try again shortly.');
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="my-10 rounded-2xl border border-emerald-500/30 bg-emerald-950/30 p-6 text-center shadow-lg backdrop-blur-md">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h4 className="mb-1 text-lg font-bold text-emerald-300">Price Alert Saved</h4>
        <p className="text-sm text-emerald-100/75">
          We recorded your price alert request for {productName}.
        </p>
      </div>
    );
  }

  return (
    <div className="relative my-10 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 p-6 shadow-xl backdrop-blur-md">
      <div className="relative z-10 mb-4 flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-indigo-500/30 bg-indigo-500/20 text-indigo-400">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
        </div>
        <div>
          <h4 className="text-lg font-bold tracking-tight text-white">
            Get Sale-Season Price Reminders
          </h4>
          <p className="mt-1 text-sm leading-relaxed text-slate-400">
            Waiting for the next festive or seasonal price drop? Leave your email to receive deal updates for {productName}.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-2 sm:flex-row">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address..."
          required
          className="flex-grow rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="whitespace-nowrap rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-indigo-500 disabled:opacity-60"
        >
          {status === 'loading' ? 'Saving...' : 'Notify Me'}
        </button>
      </form>
      {status === 'error' && (
        <p className="mt-2 text-xs text-rose-400">{errorMsg}</p>
      )}
    </div>
  );
}
