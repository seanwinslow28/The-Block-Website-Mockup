interface CoinPageProps {
  params: {
    symbol: string;
  };
}

/**
 * A stub for individual asset detail pages. In a full application, this
 * would fetch additional data and render charts, fundamentals, etc.
 */
export default function CoinPage({ params }: CoinPageProps) {
  return (
    <div>
      <h1 className="text-xl font-semibold mb-4">{params.symbol.toUpperCase()}</h1>
      <p>Detailed statistics, news and charts for {params.symbol.toUpperCase()} will appear here.</p>
    </div>
  );
}