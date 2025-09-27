/**
 * Stub analytics helpers. In production these would post to an analytics
 * endpoint or push to a data layer. Here we simply log to console.
 */
export function sendEvent(name: string, props: Record<string, any> = {}): void {
  if (typeof window !== 'undefined') {
    // eslint-disable-next-line no-console
    console.debug(`[analytics] ${name}`, props);
  }
}

export type AnalyticsEvent =
  | 'prices_table_sort'
  | 'prices_filter_apply'
  | 'watchlist_add'
  | 'watchlist_remove'
  | 'asset_row_open';