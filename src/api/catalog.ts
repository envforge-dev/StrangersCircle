import type { EventSummary } from '../features/discovery/catalog';
export type CatalogResult = { status:'demo' | 'unavailable'; events: EventSummary[] };
// Live endpoint and authentication contract are not agreed yet.
// Development fixtures are never used as a production fallback.
export async function loadCatalog(): Promise<CatalogResult> {
  if (import.meta.env.DEV) {
    const { fixtures } = await import('../mocks/events');
    return {status:'demo',events:fixtures};
  }
  return {status:'unavailable',events:[]};
}
