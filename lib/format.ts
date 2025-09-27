/**
 * Helper formatting functions used across the prices table and charts.
 * Keeping these in a separate module facilitates unit testing and reuse.
 */

/**
 * Format a number as a USD currency string. Values below 1 are shown
 * with up to 4 decimal places; larger values use grouping with 2 decimal
 * places.
 */
export function formatCurrency(value: number): string {
  if (value < 1) {
    return '$' + value.toFixed(4);
  }
  return (
    '$' +
    value.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

/**
 * Format a percentage value with a sign and two decimals.
 */
export function formatPercentage(value: number): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
}

/**
 * Format large numbers into human friendly abbreviations: K, M, B, T.
 */
export function formatNumberAbbrev(value: number): string {
  const absVal = Math.abs(value);
  if (absVal >= 1_000_000_000_000) {
    return (value / 1_000_000_000_000).toFixed(2) + 'T';
  }
  if (absVal >= 1_000_000_000) {
    return (value / 1_000_000_000).toFixed(2) + 'B';
  }
  if (absVal >= 1_000_000) {
    return (value / 1_000_000).toFixed(2) + 'M';
  }
  if (absVal >= 1_000) {
    return (value / 1_000).toFixed(2) + 'K';
  }
  return value.toString();
}

export function formatMarketCap(value: number): string {
  return '$' + formatNumberAbbrev(value);
}

export function formatVolume(value: number): string {
  return formatMarketCap(value);
}