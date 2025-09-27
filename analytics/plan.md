# Analytics Event Taxonomy

This document defines the analytics events used throughout the Block markets application.  
Events should be logged via the `sendEvent` helper in `lib/analytics.ts` and follow this schema:  
`name` (string), `props` (object) with contextual metadata.  
Success metrics describe how the data should be interpreted by analysts.

| Event Name | When Triggered | Props | Success Metric |
|-----------|---------------|-------|---------------|
| `hero_click` | User clicks a hero banner on home/news pages | `{id: string, position: number}` | CTR per hero; measure which stories drive engagement |
| `ticker_hover` | User hovers a ticker asset for ≥ 500ms | `{symbol}` | Determine which assets draw user attention |
| `prices_table_sort` | Column header clicked in prices table | `{column: string, direction: 'asc'|'desc'|null}` | Understand which columns users care about and ordering preferences |
| `prices_filter_apply` | A filter or timeframe chip toggled on /prices | `{type: 'timeframe'|'filter', value: string}` | Adoption of filters and preferred ranges |
| `watchlist_add` | User adds an asset to watchlist | `{symbol}` | Growth of watchlist usage and favourite assets |
| `watchlist_remove` | User removes an asset from watchlist | `{symbol}` | Churn in watchlist usage |
| `asset_row_open` | User clicks an asset row in the prices table | `{symbol}` | Which assets lead to detail page views |
| `chart_range_scrub` | User scrubs the range slider on a price chart | `{symbol, range: string}` | Popularity of chart ranges and interactions |
| `paywall_view` | Paywall or Pro prompt rendered | `{source: string}` | Conversion funnel performance |
| `newsletter_signup` | User submits the newsletter form | `{campaign: string}` | Signup conversion rate |
| `campus_demo_click` | User clicks the Campus request demo call‑to‑action | `{location: string}` | Interest in Campus product |

**Usage guidelines**

- Always include a `timestamp` on the server side when events are ingested.
- Avoid personal data; only use anonymised identifiers (e.g. hashed user IDs). 
- Track errors separately via logging rather than analytics events.
- When adding new events, update this taxonomy and coordinate with the analytics team.