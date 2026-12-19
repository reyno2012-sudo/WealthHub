import { MarketNews } from '../types';
import { INITIAL_NEWS } from '../data/mockInitialData';
import { buildHithinkHeaders } from './hithinkConfig';

export const AXDATA_PROJECT_URL = 'https://github.com/Hithink-Tech-Org/Financial-API';

/**
 * Fallback real-time financial market news feed (10 headlines)
 */
export const FALLBACK_AXDATA_NEWS: MarketNews[] = INITIAL_NEWS;

/**
 * Fetch news from /api/news/stream (Hithink Financial-API first, graceful fallback)
 */
export async function fetchAxDataNews(): Promise<MarketNews[]> {
  try {
    const res = await fetch('/api/news/stream', {
      method: 'GET',
      headers: buildHithinkHeaders({ Accept: 'application/json' })
    });

    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.news) && data.news.length > 0) {
        return data.news;
      }
    }
  } catch (err) {
    console.warn('AxData API stream fetch warning, using client fallback:', err);
  }

  return FALLBACK_AXDATA_NEWS;
}
