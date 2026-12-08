'use client';

import { useCallback, useSyncExternalStore } from 'react';
import type { MarketMode } from '@/lib/site';

const STORAGE_KEY = 'reviewscout_market_mode';
const MARKET_CHANGE_EVENT = 'reviewscout-market-change';
const INDIA_TIMEZONES = new Set(['Asia/Kolkata', 'Asia/Calcutta']);

export function detectBrowserMarket(): MarketMode {
  if (typeof window === 'undefined') return 'IN';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'IN' || saved === 'GLOBAL') return saved;

    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && INDIA_TIMEZONES.has(tz)) return 'IN';

    const lang = (navigator.language || '').toLowerCase();
    if (
      lang.endsWith('-in') ||
      lang === 'hi' ||
      lang === 'ta' ||
      lang === 'te' ||
      lang === 'bn' ||
      lang === 'mr' ||
      lang === 'kn' ||
      lang === 'ml'
    ) {
      return 'IN';
    }

    if (
      tz &&
      (tz.startsWith('America/') || tz.startsWith('Europe/') || tz.startsWith('Australia/'))
    ) {
      return 'GLOBAL';
    }
  } catch {
    // Fallback to India-first default
  }
  return 'IN';
}

function subscribe(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => callback();
  window.addEventListener('storage', handler);
  window.addEventListener(MARKET_CHANGE_EVENT, handler);
  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener(MARKET_CHANGE_EVENT, handler);
  };
}

function getClientSnapshot(): MarketMode {
  return detectBrowserMarket();
}

function getServerSnapshot(): MarketMode {
  return 'IN';
}

export function useMarketRegion() {
  const market = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  const setMarket = useCallback((next: MarketMode) => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage restrictions
    }
    window.dispatchEvent(new CustomEvent<MarketMode>(MARKET_CHANGE_EVENT, { detail: next }));
  }, []);

  return { market, setMarket };
}
