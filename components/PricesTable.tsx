import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import data from '../lib/mock/prices.json';
import { formatCurrency, formatPercentage, formatMarketCap, formatVolume } from '../lib/format';
import WatchlistToggle from './WatchlistToggle';
import Chip from './Chip';
import TableSkeleton from './TableSkeleton';
import Toast from './Toast';
import { sendEvent } from '../lib/analytics';

type Timeframe = '24h' | '7d' | '30d';

interface Column {
  key: string;
  label: string;
  sortable: boolean;
}

const columns: Column[] = [
  { key: 'rank', label: '#', sortable: true },
  { key: 'asset', label: 'Asset', sortable: true },
  { key: 'price', label: 'Price', sortable: true },
  { key: 'change', label: '24h %', sortable: true },
  { key: 'change7', label: '7d %', sortable: true },
  { key: 'marketCap', label: 'Mkt Cap', sortable: true },
  { key: 'volume', label: 'Volume', sortable: true },
  { key: 'sparkline', label: '7d', sortable: false },
];

interface SortState {
  column: string;
  direction: 'asc' | 'desc' | null;
}

export default function PricesTable() {
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [timeframe, setTimeframe] = useState<Timeframe>('24h');
  const [filter, setFilter] = useState<'all' | 'gainers' | 'losers'>('all');
  const [sort, setSort] = useState<SortState>({ column: 'rank', direction: null });
  const [offline, setOffline] = useState(!navigator.onLine);
  const [toast, setToast] = useState<{ message: string; type: 'info' | 'success' | 'error' } | null>(null);

  // Listen for offline/online events
  useEffect(() => {
    const handleOnline = () => setOffline(false);
    const handleOffline = () => setOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Simulate data loading
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  // Filtering and sorting logic: memoized for performance
  const filtered = useMemo(() => {
    let items = (data as any[]).map((item) => ({
      ...item,
      asset: item.name,
      change: item.change24h,
      change7: item.change7d,
      volume: item.volume24h,
    }));
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      items = items.filter(
        (i) => i.name.toLowerCase().includes(q) || i.symbol.toLowerCase().includes(q),
      );
    }
    // Apply gainer/loser filters based on selected timeframe
    if (filter === 'gainers') {
      items = items.filter((i) => (timeframe === '7d' ? i.change7 : timeframe === '30d' ? i.change30d : i.change) >= 0);
    } else if (filter === 'losers') {
      items = items.filter((i) => (timeframe === '7d' ? i.change7 : timeframe === '30d' ? i.change30d : i.change) < 0);
    }
    // Sorting
    if (sort.direction) {
      const key = sort.column;
      items = items.slice().sort((a, b) => {
        let av: number | string = 0;
        let bv: number | string = 0;
        switch (key) {
          case 'rank':
            av = a.rank;
            bv = b.rank;
            break;
          case 'asset':
            av = a.name;
            bv = b.name;
            break;
          case 'price':
            av = a.price;
            bv = b.price;
            break;
          case 'change':
            av = a.change;
            bv = b.change;
            break;
          case 'change7':
            av = a.change7;
            bv = b.change7;
            break;
          case 'marketCap':
            av = a.marketCap;
            bv = b.marketCap;
            break;
          case 'volume':
            av = a.volume;
            bv = b.volume;
            break;
          default:
            av = 0;
            bv = 0;
        }
        if (av < bv) return sort.direction === 'asc' ? -1 : 1;
        if (av > bv) return sort.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return items;
  }, [search, timeframe, filter, sort]);

  // Virtualisation values
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const rowHeight = 56; // px; approximate height of a row
  const overscan = 5;
  const totalRows = filtered.length;

  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  };

  const viewportHeight = containerRef.current?.clientHeight || 0;
  const visibleCount = Math.ceil(viewportHeight / rowHeight) + overscan;
  const startIndex = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan);
  const endIndex = Math.min(totalRows, startIndex + visibleCount);

  const visibleRows = filtered.slice(startIndex, endIndex);

  const handleSort = (key: string) => {
    if (sort.column === key) {
      // toggle direction
      const dir = sort.direction === 'asc' ? 'desc' : sort.direction === 'desc' ? null : 'asc';
      setSort({ column: key, direction: dir });
    } else {
      setSort({ column: key, direction: 'asc' });
    }
    sendEvent('prices_table_sort', { column: key, direction: sort.direction });
  };

  // Determine the aria-sort state for a column
  const getAriaSort = (key: string) => {
    if (sort.column !== key || !sort.direction) return 'none';
    return sort.direction === 'asc' ? 'ascending' : 'descending';
  };

  const handleFilterChange = (type: 'timeframe' | 'filter', value: any) => {
    if (type === 'timeframe') {
      setTimeframe(value);
    } else {
      setFilter(value);
    }
    sendEvent('prices_filter_apply', { type, value });
  };

  return (
    <section aria-labelledby="prices-heading" className="mt-4">
      {offline && (
        <div className="mb-2 p-2 bg-negative-on-dark text-bg text-sm rounded" role="alert">
          You appear to be offline. Data may be stale.
        </div>
      )}
      <h2 id="prices-heading" className="text-lg font-semibold mb-2">
        Market Prices
      </h2>
      <div className="flex flex-col md:flex-row md:items-center md:space-x-4 space-y-2 md:space-y-0 mb-4">
          <div className="flex-1 flex items-center">
            <label htmlFor="search" className="sr-only">Search assets</label>
            <input
              id="search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or symbol"
              className="w-full md:w-64 bg-surface border border-line-strong px-3 py-2 rounded text-sm placeholder-muted focus:outline-none focus:ring-2 focus:ring-brand-on-dark"
            />
          </div>
          {/* Timeframe filter */}
          <div className="flex space-x-2">
            {(['24h', '7d', '30d'] as Timeframe[]).map((tf) => (
              <Chip
                key={tf}
                label={tf}
                selected={timeframe === tf}
                onClick={() => handleFilterChange('timeframe', tf)}
              />
            ))}
          </div>
          {/* Gainers/losers filter */}
          <div className="flex space-x-2">
            <Chip
              label="All"
              selected={filter === 'all'}
              onClick={() => handleFilterChange('filter', 'all')}
            />
            <Chip
              label="Gainers"
              variant="positive"
              selected={filter === 'gainers'}
              onClick={() => handleFilterChange('filter', 'gainers')}
            />
            <Chip
              label="Losers"
              variant="negative"
              selected={filter === 'losers'}
              onClick={() => handleFilterChange('filter', 'losers')}
            />
          </div>
        </div>
      {loading ? (
        <TableSkeleton />
      ) : (
        <div className="overflow-y-auto max-h-[600px]" ref={containerRef} onScroll={onScroll}>
          <table className="min-w-full text-sm">
            <caption className="sr-only">A list of cryptocurrency prices with ranks, market caps and price changes</caption>
            <thead className="sticky top-0 bg-surface border-b border-line-strong">
              <tr>
                {columns.map((col) => {
                  // Dynamic label: 24h/7d/30d column shows timeframe selected
                  const label = col.key === 'change' ? timeframe : col.key === 'change7' ? '7d %' : col.label;
                  return (
                    <th
                      key={col.key}
                      scope="col"
                      aria-sort={getAriaSort(col.key)}
                      className="px-2 py-2 text-left whitespace-nowrap cursor-pointer select-none"
                      onClick={() => col.sortable && handleSort(col.key)}
                    >
                      {label}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {/* Spacer rows to maintain scroll height above */}
              {startIndex > 0 && (
                <tr style={{ height: startIndex * rowHeight }} aria-hidden="true" />
              )}
              {visibleRows.map((item) => (
                <tr
                  key={item.symbol}
                  className="border-b border-line hover:bg-overlay focus-within:bg-overlay cursor-pointer"
                >
                  <td className="px-2 py-3 sticky left-0 bg-surface z-10">{item.rank}</td>
                  <td className="px-2 py-3 sticky left-8 bg-surface z-10 flex items-center space-x-2">
                    <Link
                      href={`/asset/${item.symbol.toLowerCase()}`}
                      className="flex items-center space-x-2 text-sm text-text hover:underline"
                      onClick={() => sendEvent('asset_row_open', { symbol: item.symbol })}
                    >
                      <span className="font-medium">{item.symbol}</span>
                      <span className="text-muted hidden sm:inline">{item.name}</span>
                    </Link>
                    <WatchlistToggle symbol={item.symbol} />
                  </td>
                  <td className="px-2 py-3">{formatCurrency(item.price)}</td>
                  <td className="px-2 py-3">
                    <span
                      className={
                        item.change >= 0
                          ? 'text-positive font-medium'
                          : 'text-negative-on-dark font-medium'
                      }
                    >
                      {formatPercentage(item.change)}
                      <span className="sr-only">
                        {item.change >= 0 ? 'increase' : 'decrease'} in last 24 hours
                      </span>
                    </span>
                  </td>
                  <td className="px-2 py-3">
                    <span
                      className={
                        item.change7 >= 0
                          ? 'text-positive font-medium'
                          : 'text-negative-on-dark font-medium'
                      }
                    >
                      {formatPercentage(item.change7)}
                      <span className="sr-only">
                        {item.change7 >= 0 ? 'increase' : 'decrease'} in last 7 days
                      </span>
                    </span>
                  </td>
                  <td className="px-2 py-3">{formatMarketCap(item.marketCap)}</td>
                  <td className="px-2 py-3">{formatVolume(item.volume)}</td>
                  <td className="px-2 py-3">
                    {/* Placeholder for sparkline chart; fallback to mini bar for reduced motion */}
                    <div className="h-6 w-24 bg-line rounded" />
                  </td>
                </tr>
              ))}
              {/* Bottom spacer rows */}
              {endIndex < totalRows && (
                <tr style={{ height: (totalRows - endIndex) * rowHeight }} aria-hidden="true" />
              )}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={columns.length} className="text-center py-8">
                    No results found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
      {/* Toast notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </section>
  );
}