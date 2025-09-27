interface TableSkeletonProps {
  rows?: number;
}

/**
 * Skeleton placeholder for the prices table while data is loading. Uses
 * animated pulsing bars to indicate progress. Each row contains
 * several cells to mirror the shape of the final table.
 */
export default function TableSkeleton({ rows = 8 }: TableSkeletonProps) {
  const skeletonRows = Array.from({ length: rows }, (_, i) => i);
  return (
    <div role="status" aria-label="Loading data" className="animate-pulse divide-y divide-line-strong">
      {skeletonRows.map((row) => (
        <div key={row} className="py-3 flex items-center space-x-4">
          {/* rank */}
          <div className="w-4 h-4 bg-line rounded-full" />
          {/* asset */}
          <div className="w-20 h-4 bg-line rounded" />
          {/* price */}
          <div className="w-16 h-4 bg-line rounded" />
          {/* 24h */}
          <div className="w-12 h-4 bg-line rounded" />
          {/* 7d */}
          <div className="w-12 h-4 bg-line rounded" />
          {/* mkt cap */}
          <div className="w-24 h-4 bg-line rounded" />
          {/* volume */}
          <div className="w-24 h-4 bg-line rounded" />
          {/* sparkline */}
          <div className="flex-1 h-4 bg-line rounded" />
        </div>
      ))}
    </div>
  );
}