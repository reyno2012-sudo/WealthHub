/**
 * [INPUT]: depends on process.env.HITHINK_FINANCE_API_KEY and optional HITHINK_FINANCE_BASE_URL
 * [OUTPUT]: exports Hithink REST client helpers for ticker search, A-share/ETF/fund quotes, 7x24 flash news, and health status
 * [POS]: server-side market data gateway for Hithink-Tech-Org/Financial-API with TTL caching, HTTP 429 circuit-breaker, and zero-key fallback
 * [PROTOCOL]: Update this header on change, then check GEMINI.md
 */

export type HithinkMode = 'LIVE' | 'FALLBACK_NO_KEY' | 'RATE_LIMITED' | 'DAILY_LIMITED';

export interface HithinkServiceStatus {
  configured: boolean;
  mode: HithinkMode;
  source: 'client-key' | 'server-env' | 'none';
  baseUrl: string;
  dailyLimitResetAt: string | null;
}

export interface HithinkConnectionTestResult {
  ok: boolean;
  mode: HithinkMode;
  source: 'client-key' | 'server-env' | 'none';
  code?: number;
  message: string;
  sample?: {
    thscode: string;
    name: string;
    assetType: string;
  };
}

export interface HithinkTickerItem {
  thscode: string;
  ticker: string;
  name: string;
  exchange: string | null;
  asset_type: string;
  currency?: string;
  list_date?: string | null;
}

export interface HithinkPriceQuote {
  thscode: string;
  ticker?: string;
  lastPrice: number;
  prevPrice?: number;
  priceChange?: number;
  priceChangeRatioPct?: number;
  volume?: number;
  turnover?: number;
  timestampMs: number | null;
  endpoint: 'a-share-snapshot' | 'fund-market-snapshot' | 'fund-nav-snapshot';
}

export interface HithinkHoldingInput {
  code?: string;
  category?: string;
  name?: string;
}

export interface HithinkNewsItem {
  id: string;
  title: string;
  source: string;
  date: string;
  summary: string;
  tags: string[];
  url?: string;
  dataSource: 'hithink';
}

interface HithinkApiEnvelope<T> {
  code: number;
  message?: string;
  request_id?: string;
  data: T | null;
}

interface CacheEntry<T> {
  expiresAt: number;
  value: T;
}

const DEFAULT_BASE_URL = 'https://fuyao.aicubes.cn';
const REQUEST_TIMEOUT_MS = 8000;
const MAX_CACHE_ENTRIES = 200;

const TTL_QUOTES_MS = 20_000;
const TTL_NEWS_MS = 60_000;
const TTL_SEARCH_MS = 10 * 60_000;

// Public flash-news channel IDs from Hithink Financial-API docs/api/news/news-flash.md
const FLASH_CHANNELS: Array<{ tagId: number; label: string }> = [
  { tagId: 21103, label: 'A股' },
  { tagId: 21105, label: '港股' },
  { tagId: 21107, label: '美股' }
];

const memoryCache = new Map<string, CacheEntry<unknown>>();
let rateLimitUntilMs = 0;
let dailyLimitUntilMs = 0;

function getApiKey(overrideApiKey?: string): {
  key: string;
  source: 'client-key' | 'server-env' | 'none';
} {
  const clientKey = (overrideApiKey || '').trim();
  if (clientKey.length > 0) {
    return { key: clientKey, source: 'client-key' };
  }
  const envKey = (process.env.HITHINK_FINANCE_API_KEY || '').trim();
  if (envKey.length > 0) {
    return { key: envKey, source: 'server-env' };
  }
  return { key: '', source: 'none' };
}

function getBaseUrl(): string {
  return (process.env.HITHINK_FINANCE_BASE_URL || DEFAULT_BASE_URL).trim().replace(/\/+$/, '');
}

function getNextShanghaiMidnightMs(nowMs = Date.now()): number {
  const shanghaiOffsetMs = 8 * 60 * 60 * 1000;
  const shifted = new Date(nowMs + shanghaiOffsetMs);
  const nextDayUtcMs = Date.UTC(
    shifted.getUTCFullYear(),
    shifted.getUTCMonth(),
    shifted.getUTCDate() + 1,
    0,
    5,
    0
  );
  return nextDayUtcMs - shanghaiOffsetMs;
}

export function getHithinkStatus(overrideApiKey?: string): HithinkServiceStatus {
  const { key, source } = getApiKey(overrideApiKey);
  const configured = key.length > 0;
  const now = Date.now();
  let mode: HithinkMode = 'LIVE';

  if (!configured) {
    mode = 'FALLBACK_NO_KEY';
  } else if (dailyLimitUntilMs > now && source === 'server-env') {
    mode = 'DAILY_LIMITED';
  } else if (rateLimitUntilMs > now && source === 'server-env') {
    mode = 'RATE_LIMITED';
  }

  return {
    configured,
    mode,
    source,
    baseUrl: getBaseUrl(),
    dailyLimitResetAt:
      dailyLimitUntilMs > now && source === 'server-env'
        ? new Date(dailyLimitUntilMs).toISOString()
        : null
  };
}

function getCached<T>(key: string): T | null {
  const entry = memoryCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    memoryCache.delete(key);
    return null;
  }
  return entry.value as T;
}

function setCached<T>(key: string, value: T, ttlMs: number): void {
  if (memoryCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = memoryCache.keys().next().value;
    if (oldestKey) memoryCache.delete(oldestKey);
  }
  memoryCache.set(key, { expiresAt: Date.now() + ttlMs, value });
}

function toFinitePositive(value: unknown): number | null {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) {
    return null;
  }
  return value;
}

function toFiniteNumber(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined;
}

function formatShanghaiNewsTime(ms: number | null | undefined): string {
  const date = typeof ms === 'number' && Number.isFinite(ms) ? new Date(ms) : new Date();
  const parts = new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).formatToParts(date);

  const get = (type: string) => parts.find(p => p.type === type)?.value || '00';
  return `${get('month')}月${get('day')}日 ${get('hour')}:${get('minute')}`;
}

export function formatShanghaiQuoteTime(ms: number | null | undefined): string {
  const date = typeof ms === 'number' && Number.isFinite(ms) ? new Date(ms) : new Date();
  const parts = new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).formatToParts(date);

  const get = (type: string) => parts.find(p => p.type === type)?.value || '00';
  return `${get('month')}/${get('day')} ${get('hour')}:${get('minute')}`;
}

function chunkArray<T>(items: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

async function hithinkGet<T>(
  endpointPath: string,
  params: Record<string, string | number | undefined>,
  cacheTtlMs: number,
  overrideApiKey?: string
): Promise<T | null> {
  const { key: apiKey, source } = getApiKey(overrideApiKey);
  if (!apiKey) return null;

  const now = Date.now();
  if (source === 'server-env' && (dailyLimitUntilMs > now || rateLimitUntilMs > now)) {
    return null;
  }

  const url = new URL(`${getBaseUrl()}${endpointPath}`);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== '') {
      url.searchParams.set(k, String(v));
    }
  });

  const cacheKey = url.toString();
  const cached = getCached<T>(cacheKey);
  if (cached !== null) return cached;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        'X-api-key': apiKey,
        Accept: 'application/json'
      },
      signal: controller.signal
    });

    const payload = (await response.json().catch(() => null)) as HithinkApiEnvelope<T> | null;

    if (response.status === 429 || payload?.code === 4001) {
      const msg = String(payload?.message || '').toLowerCase();
      if (source === 'server-env') {
        if (msg.includes('daily_limited')) {
          dailyLimitUntilMs = getNextShanghaiMidnightMs(Date.now());
          console.warn('[Hithink] Daily quota reached; circuit-breaker active until Shanghai midnight.');
        } else {
          rateLimitUntilMs = Date.now() + 5000;
          console.warn('[Hithink] Rate limited (HTTP 429); backing off 5s and falling back.');
        }
      }
      return null;
    }

    if (!response.ok || !payload || payload.code !== 0 || payload.data === null) {
      if (payload?.code === 2001 || payload?.code === 2003) {
        console.warn(`[Hithink] Authentication error (code=${payload.code}); falling back.`);
      } else if (payload?.code) {
        console.warn(
          `[Hithink] Non-zero business code=${payload.code} on ${endpointPath} (request_id=${payload.request_id || 'n/a'})`
        );
      }
      return null;
    }

    if (cacheTtlMs > 0) {
      setCached(cacheKey, payload.data, cacheTtlMs);
    }
    return payload.data;
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    console.warn(`[Hithink] Request failed on ${endpointPath}: ${reason}`);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function testHithinkConnection(
  overrideApiKey?: string
): Promise<HithinkConnectionTestResult> {
  const { key: apiKey, source } = getApiKey(overrideApiKey);
  if (!apiKey) {
    return {
      ok: false,
      mode: 'FALLBACK_NO_KEY',
      source: 'none',
      message: '未检测到同花顺 API Key，当前处于自动降级演示模式。'
    };
  }

  const url = `${getBaseUrl()}/api/meta/tickers/search?q=600519.SH&limit=1`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'X-api-key': apiKey,
        Accept: 'application/json'
      },
      signal: controller.signal
    });

    const payload = (await response.json().catch(() => null)) as HithinkApiEnvelope<{
      item?: HithinkTickerItem[];
    }> | null;

    if (response.status === 429 || payload?.code === 4001) {
      const msg = String(payload?.message || '').toLowerCase();
      const isDaily = msg.includes('daily_limited');
      return {
        ok: false,
        mode: isDaily ? 'DAILY_LIMITED' : 'RATE_LIMITED',
        source,
        code: 4001,
        message: isDaily
          ? '同花顺今日免费调用额度已达上限（daily_limited），系统将自动保持降级演示模式。'
          : '请求触发秒级限流（rate_limited），请稍后再试。'
      };
    }

    if (payload?.code === 2001 || payload?.code === 2003) {
      return {
        ok: false,
        mode: 'FALLBACK_NO_KEY',
        source,
        code: payload.code,
        message: '同花顺 API Key 无效或未获授权，请检查 Key 是否复制完整。'
      };
    }

    if (!response.ok || !payload || payload.code !== 0) {
      return {
        ok: false,
        mode: 'FALLBACK_NO_KEY',
        source,
        code: payload?.code,
        message: `同花顺接口返回异常（HTTP ${response.status}${payload?.code ? `, code=${payload.code}` : ''}）。`
      };
    }

    const first = payload.data?.item?.[0];
    return {
      ok: true,
      mode: 'LIVE',
      source,
      code: 0,
      message: first
        ? `连接成功！已通过同花顺实时校验标的：${first.name} (${first.thscode})`
        : '连接成功！同花顺金融数据接口鉴权通过。',
      sample: first
        ? {
            thscode: first.thscode,
            name: first.name,
            assetType: first.asset_type
          }
        : undefined
    };
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    return {
      ok: false,
      mode: 'FALLBACK_NO_KEY',
      source,
      message: `无法连接同花顺服务（${reason}），已保持演示模式运行。`
    };
  } finally {
    clearTimeout(timer);
  }
}

export function normalizeCnThscode(rawCode?: string): string | null {
  if (!rawCode) return null;
  const code = rawCode.trim().toUpperCase();
  if (/^\d{6}\.(SH|SZ|BJ|OF)$/.test(code)) {
    return code;
  }
  if (/^\d{6}$/.test(code)) {
    if (/^(6|5|900)/.test(code)) return `${code}.SH`;
    if (/^(0|1|2|3)/.test(code)) return `${code}.SZ`;
    if (/^(4|8|92)/.test(code)) return `${code}.BJ`;
  }
  return null;
}

export function classifyCnThscode(
  thscode: string,
  category?: string
): 'a-share' | 'fund-market' | 'fund-otc' | 'unsupported' {
  if (thscode.endsWith('.OF')) return 'fund-otc';
  if (!/\.(SH|SZ|BJ)$/.test(thscode)) return 'unsupported';

  const pure = thscode.slice(0, 6);
  // Exchange-traded ETFs / LOFs / Bond ETFs on SSE & SZSE
  if (/^(15|16|50|51|52|56|58)\d{4}$/.test(pure)) {
    return 'fund-market';
  }
  if (category === '基金' && !/^(6|0|3|4|8|92)/.test(pure)) {
    return 'fund-otc';
  }
  return 'a-share';
}

export async function searchHithinkTickers(
  query: string,
  limit = 5,
  overrideApiKey?: string
): Promise<HithinkTickerItem[]> {
  const q = query.trim();
  if (!q) return [];

  const data = await hithinkGet<{ timestamp?: number; item?: HithinkTickerItem[] }>(
    '/api/meta/tickers/search',
    { q, limit: Math.min(50, Math.max(1, limit)) },
    TTL_SEARCH_MS,
    overrideApiKey
  );

  return Array.isArray(data?.item) ? data.item : [];
}

export async function fetchAShareSnapshots(
  thscodes: string[],
  overrideApiKey?: string
): Promise<Map<string, HithinkPriceQuote>> {
  const result = new Map<string, HithinkPriceQuote>();
  const unique = Array.from(new Set(thscodes));
  if (unique.length === 0) return result;

  for (const batch of chunkArray(unique, 50)) {
    const data = await hithinkGet<{
      timestamp?: number | null;
      item?: Array<{
        thscode?: string;
        ticker?: string;
        last_price?: number | null;
        prev_price?: number | null;
        price_change?: number | null;
        price_change_ratio_pct?: number | null;
        volume?: number | null;
        turnover?: number | null;
      }>;
    }>('/api/a-share/prices/snapshot', { thscodes: batch.join(',') }, TTL_QUOTES_MS, overrideApiKey);

    const ts = typeof data?.timestamp === 'number' ? data.timestamp : null;
    for (const row of data?.item || []) {
      const code = row.thscode?.toUpperCase();
      const lastPrice = toFinitePositive(row.last_price);
      if (!code || lastPrice === null) continue;
      result.set(code, {
        thscode: code,
        ticker: row.ticker,
        lastPrice,
        prevPrice: toFiniteNumber(row.prev_price),
        priceChange: toFiniteNumber(row.price_change),
        priceChangeRatioPct: toFiniteNumber(row.price_change_ratio_pct),
        volume: toFiniteNumber(row.volume),
        turnover: toFiniteNumber(row.turnover),
        timestampMs: ts,
        endpoint: 'a-share-snapshot'
      });
    }
  }

  return result;
}

export async function fetchFundMarketSnapshots(
  thscodes: string[],
  overrideApiKey?: string
): Promise<Map<string, HithinkPriceQuote>> {
  const result = new Map<string, HithinkPriceQuote>();
  const unique = Array.from(new Set(thscodes));
  if (unique.length === 0) return result;

  // Note: /api/fund/market/snapshot uses singular query parameter `thscode` (max 100 items)
  for (const batch of chunkArray(unique, 100)) {
    const data = await hithinkGet<{
      timestamp?: number | null;
      item?: Array<{
        thscode?: string;
        ticker?: string;
        last_price?: number | null;
        prev_price?: number | null;
        price_change?: number | null;
        price_change_ratio_pct?: number | null;
        volume?: number | null;
        turnover?: number | null;
      }>;
    }>('/api/fund/market/snapshot', { thscode: batch.join(',') }, TTL_QUOTES_MS, overrideApiKey);

    const ts = typeof data?.timestamp === 'number' ? data.timestamp : null;
    for (const row of data?.item || []) {
      const code = row.thscode?.toUpperCase();
      const lastPrice = toFinitePositive(row.last_price);
      if (!code || lastPrice === null) continue;
      result.set(code, {
        thscode: code,
        ticker: row.ticker,
        lastPrice,
        prevPrice: toFiniteNumber(row.prev_price),
        priceChange: toFiniteNumber(row.price_change),
        priceChangeRatioPct: toFiniteNumber(row.price_change_ratio_pct),
        volume: toFiniteNumber(row.volume),
        turnover: toFiniteNumber(row.turnover),
        timestampMs: ts,
        endpoint: 'fund-market-snapshot'
      });
    }
  }

  return result;
}

export async function fetchFundNavSnapshots(
  thscodes: string[],
  overrideApiKey?: string
): Promise<Map<string, HithinkPriceQuote>> {
  const result = new Map<string, HithinkPriceQuote>();
  const unique = Array.from(new Set(thscodes));
  if (unique.length === 0) return result;

  // Note: /api/fund/performance/nav-snapshot accepts 1..20 thscodes per call
  for (const batch of chunkArray(unique, 20)) {
    const data = await hithinkGet<{
      item?: Array<{
        thscode?: string;
        unit_nav?: number | null;
        adj_nav?: number | null;
      }>;
    }>('/api/fund/performance/nav-snapshot', { thscodes: batch.join(',') }, TTL_QUOTES_MS, overrideApiKey);

    for (const row of data?.item || []) {
      const code = row.thscode?.toUpperCase();
      const unitNav = toFinitePositive(row.unit_nav);
      if (!code || unitNav === null) continue;
      result.set(code, {
        thscode: code,
        lastPrice: unitNav,
        timestampMs: null,
        endpoint: 'fund-nav-snapshot'
      });
    }
  }

  return result;
}

export async function fetchHithinkQuotesForHoldings(
  holdings: HithinkHoldingInput[],
  overrideApiKey?: string
): Promise<{ quotes: Map<string, HithinkPriceQuote>; status: HithinkServiceStatus }> {
  const quotes = new Map<string, HithinkPriceQuote>();
  const status = getHithinkStatus(overrideApiKey);
  if (!status.configured || status.mode !== 'LIVE') {
    return { quotes, status };
  }

  const aShareCodes: string[] = [];
  const fundMarketCodes: string[] = [];
  const fundOtcCodes: string[] = [];

  for (const h of holdings) {
    const normalized = normalizeCnThscode(h.code);
    if (!normalized) continue;
    const bucket = classifyCnThscode(normalized, h.category);
    if (bucket === 'a-share') aShareCodes.push(normalized);
    else if (bucket === 'fund-market') fundMarketCodes.push(normalized);
    else if (bucket === 'fund-otc') fundOtcCodes.push(normalized);
  }

  const [aShareRes, fundMarketRes, fundOtcRes] = await Promise.allSettled([
    fetchAShareSnapshots(aShareCodes, overrideApiKey),
    fetchFundMarketSnapshots(fundMarketCodes, overrideApiKey),
    fetchFundNavSnapshots(fundOtcCodes, overrideApiKey)
  ]);

  if (aShareRes.status === 'fulfilled') {
    aShareRes.value.forEach((q, k) => quotes.set(k, q));
  }
  if (fundMarketRes.status === 'fulfilled') {
    fundMarketRes.value.forEach((q, k) => quotes.set(k, q));
  }
  if (fundOtcRes.status === 'fulfilled') {
    fundOtcRes.value.forEach((q, k) => quotes.set(k, q));
  }

  return { quotes, status: getHithinkStatus(overrideApiKey) };
}

export async function fetchHithinkFlashNews(
  limit = 12,
  overrideApiKey?: string
): Promise<HithinkNewsItem[] | null> {
  const status = getHithinkStatus(overrideApiKey);
  if (!status.configured || status.mode !== 'LIVE') {
    return null;
  }

  const settled = await Promise.allSettled(
    FLASH_CHANNELS.map(async ch => {
      const data = await hithinkGet<{
        items?: Array<{
          id?: string;
          title?: string | null;
          summary?: string | null;
          encoded_url?: string | null;
          tags?: Array<{ id?: number; name?: string }>;
          create_time_ms?: number | null;
        }>;
      }>('/api/news/flash/list', { tag_id: ch.tagId, seq: '0' }, TTL_NEWS_MS, overrideApiKey);

      return { channelLabel: ch.label, items: data?.items || [] };
    })
  );

  const deduped = new Map<string, { item: HithinkNewsItem; sortTime: number }>();

  for (const res of settled) {
    if (res.status !== 'fulfilled') continue;
    const { channelLabel, items } = res.value;

    for (const raw of items) {
      const id = raw.id ? String(raw.id) : '';
      const title = (raw.title || raw.summary || '').trim();
      if (!id || !title || deduped.has(id)) continue;

      const tags = Array.isArray(raw.tags)
        ? raw.tags
            .map(t => (t?.name || '').trim())
            .filter(Boolean)
            .slice(0, 4)
        : [channelLabel];

      const sortTime =
        typeof raw.create_time_ms === 'number' && Number.isFinite(raw.create_time_ms)
          ? raw.create_time_ms
          : Date.now();

      deduped.set(id, {
        sortTime,
        item: {
          id: `hth-${id}`,
          title,
          source: `同花顺快讯 · ${channelLabel}`,
          date: formatShanghaiNewsTime(sortTime),
          summary: (raw.summary || title).trim(),
          tags: tags.length > 0 ? tags : [channelLabel],
          url: raw.encoded_url || 'https://fuyao.aicubes.cn/',
          dataSource: 'hithink'
        }
      });
    }
  }

  if (deduped.size === 0) {
    return null;
  }

  return Array.from(deduped.values())
    .sort((a, b) => b.sortTime - a.sortTime)
    .slice(0, limit)
    .map(entry => entry.item);
}

export interface HithinkResolvedStock {
  code: string;
  name: string;
  category: '股票' | '基金' | '债券' | '现金/货币基金' | '加密资产';
  industry: string;
  defaultPrice: number;
  aiResolved: boolean;
  dataSource: 'hithink';
}

function mapAssetTypeToCategory(
  assetType: string,
  thscode: string
): HithinkResolvedStock['category'] {
  const pure = thscode.slice(0, 6);
  if (/^511\d{3}$/.test(pure)) return '债券';
  if (
    assetType === 'fund-etf' ||
    assetType === 'fund-lof' ||
    assetType === 'fund-otc' ||
    assetType === 'fund-reits'
  ) {
    return '基金';
  }
  return '股票';
}

function mapAssetTypeToIndustry(assetType: string, exchange: string | null): string {
  switch (assetType) {
    case 'fund-etf':
      return 'A股 · 场内ETF';
    case 'fund-lof':
      return 'A股 · LOF基金';
    case 'fund-otc':
      return '公募基金';
    case 'fund-reits':
      return '公募 REITs';
    case 'a-share-index':
      return 'A股 · 指数/板块';
    default:
      return exchange ? `A股 · ${exchange}` : 'A股 · 上市公司';
  }
}

export async function resolveStockFromHithink(
  query: string,
  overrideApiKey?: string
): Promise<HithinkResolvedStock | null> {
  const status = getHithinkStatus(overrideApiKey);
  if (!status.configured || status.mode !== 'LIVE') {
    return null;
  }

  const candidates = await searchHithinkTickers(query, 5, overrideApiKey);
  if (candidates.length === 0) return null;

  const upperQuery = query.trim().toUpperCase();
  const preferred =
    candidates.find(
      c =>
        c.thscode.toUpperCase() === upperQuery ||
        c.ticker.toUpperCase() === upperQuery ||
        c.name.toUpperCase() === upperQuery
    ) || candidates[0];

  const category = mapAssetTypeToCategory(preferred.asset_type, preferred.thscode);
  const { quotes } = await fetchHithinkQuotesForHoldings(
    [{ code: preferred.thscode, category, name: preferred.name }],
    overrideApiKey
  );
  const liveQuote = quotes.get(preferred.thscode.toUpperCase());

  return {
    code: preferred.thscode,
    name: preferred.name,
    category,
    industry: mapAssetTypeToIndustry(preferred.asset_type, preferred.exchange),
    defaultPrice: liveQuote?.lastPrice ?? 10.0,
    aiResolved: false,
    dataSource: 'hithink'
  };
}

