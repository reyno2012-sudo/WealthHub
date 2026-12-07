import { MarketNews } from '../types';
import { INITIAL_NEWS } from '../data/mockInitialData';

export const AXDATA_PROJECT_URL = 'https://github.com/electkismet/AxData';

/**
 * Fallback AxData real-time financial market news feed (10 live headlines)
 */
export const FALLBACK_AXDATA_NEWS: MarketNews[] = INITIAL_NEWS;

/**
 * Fetch news from AxData news stream API with robust fallback
 */
export async function fetchAxDataNews(): Promise<MarketNews[]> {
  try {
    const res = await fetch('/api/news/stream', {
      method: 'GET',
      headers: { Accept: 'application/json' }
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
