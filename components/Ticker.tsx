import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import data from '../lib/mock/prices.json';

interface TickerAsset {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
}

/**
 * Ticker displays a horizontal list of top crypto assets with current price
 * and 24h change. It supports keyboard navigation using roving tabindex.
 * ArrowLeft/ArrowRight move focus between items; Home/End jump to start/end.
 */
export default function Ticker() {
  const [assets, setAssets] = useState<TickerAsset[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    // Use a subset of the mock data (top 6 by rank)
    const top = (data as any).slice(0, 6).map((item: any) => ({
      symbol: item.symbol,
      name: item.name,
      price: item.price,
      change24h: item.change24h,
    }));
    setAssets(top);
  }, []);

  useEffect(() => {
    // When active index changes, ensure focus moves to the new element
    const list = listRef.current;
    if (!list) return;
    const items = Array.from(list.querySelectorAll('a'));
    items.forEach((el, i) => {
      el.setAttribute('tabindex', i === activeIndex ? '0' : '-1');
    });
    const activeEl = items[activeIndex] as HTMLElement | undefined;
    activeEl?.focus();
  }, [activeIndex]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
    if (assets.length === 0) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % assets.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + assets.length) % assets.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveIndex(assets.length - 1);
    }
  };

  return (
    <div className="bg-surface border-b border-line overflow-x-auto whitespace-nowrap" role="region" aria-label="Market ticker">
      <ul
        ref={listRef}
        className="flex space-x-6 px-4 py-2"
        role="list"
        onKeyDown={handleKeyDown}
      >
        {assets.map((asset, index) => (
          <li key={asset.symbol} className="flex-shrink-0">
            <Link
              href={`/asset/${asset.symbol.toLowerCase()}`}
              className="flex items-center space-x-2 text-sm focus:outline-none"
            >
              <span className="font-medium text-text">{asset.symbol}</span>
              <span className="text-muted">${asset.price.toLocaleString()}</span>
              <span
                className={
                  'text-xs ' +
                  (asset.change24h >= 0
                    ? 'text-positive chip--pos'
                    : 'text-negative chip--neg')
                }
              >
                {asset.change24h >= 0 ? '+' : ''}
                {asset.change24h.toFixed(2)}%
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}