import { useEffect, useState } from 'react';

/**
 * A custom hook to persist a watchlist of asset symbols in localStorage.
 * It returns the current list, a helper to check membership and a toggle
 * function. The watchlist is identified by the key 'block_watchlist'.
 */
export default function useWatchlist() {
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const storageKey = 'block_watchlist';

  // initialise from localStorage on mount
  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem(storageKey) : null;
    if (stored) {
      try {
        setWatchlist(JSON.parse(stored));
      } catch {
        setWatchlist([]);
      }
    }
  }, []);

  // persist to localStorage whenever the watchlist changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(storageKey, JSON.stringify(watchlist));
    }
  }, [watchlist]);

  const isWatched = (symbol: string) => watchlist.includes(symbol.toUpperCase());

  const toggle = (symbol: string) => {
    const sym = symbol.toUpperCase();
    setWatchlist((prev) => {
      if (prev.includes(sym)) {
        return prev.filter((s) => s !== sym);
      }
      return [...prev, sym];
    });
  };

  return { watchlist, isWatched, toggle };
}