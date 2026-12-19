/**
 * [INPUT]: depends on browser localStorage (guarded for SSR/non-browser environments)
 * [OUTPUT]: exports Hithink client API key storage helpers and X-Hithink-Api-Key header builder
 * [POS]: single source of truth for client-side Hithink Financial-API key persistence across frontend fetchers
 * [PROTOCOL]: Update this header on change, then check GEMINI.md
 */

export const HITHINK_API_KEY_STORAGE = 'wealthos_hithink_api_key';
export const HITHINK_ADMIN_URL = 'https://fuyao.aicubes.cn/admin/';
export const HITHINK_REPO_URL = 'https://github.com/Hithink-Tech-Org/Financial-API';

export function getSavedHithinkApiKey(): string {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return '';
    return (window.localStorage.getItem(HITHINK_API_KEY_STORAGE) || '').trim();
  } catch {
    return '';
  }
}

export function saveHithinkApiKey(apiKey: string): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    const cleaned = apiKey.trim();
    if (cleaned) {
      window.localStorage.setItem(HITHINK_API_KEY_STORAGE, cleaned);
    } else {
      window.localStorage.removeItem(HITHINK_API_KEY_STORAGE);
    }
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}

export function clearHithinkApiKey(): void {
  saveHithinkApiKey('');
}

export function hasSavedHithinkApiKey(): boolean {
  return getSavedHithinkApiKey().length > 0;
}

export function buildHithinkHeaders(
  baseHeaders: Record<string, string> = {}
): Record<string, string> {
  const key = getSavedHithinkApiKey();
  if (!key) return { ...baseHeaders };
  return {
    ...baseHeaders,
    'X-Hithink-Api-Key': key
  };
}
