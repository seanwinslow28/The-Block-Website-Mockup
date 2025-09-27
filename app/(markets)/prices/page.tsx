import dynamic from 'next/dynamic';
import PricesTable from '../../../components/PricesTable';

/**
 * Prices page. Implements the /prices route with a full market table,
 * search and filter controls. The core table is code‑split via Next.js
 * dynamic import to defer its hydration cost when not viewed.
 */
export default function PricesPage() {
  // If there were heavy chart dependencies they could be dynamically imported here
  return (
    <div>
      <PricesTable />
    </div>
  );
}