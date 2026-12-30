export const LANG_STORAGE_KEY = 'mds-lang';

export type MdsLang = 'ko' | 'en';

export const DEFAULT_LANG: MdsLang = 'ko';

/**
 * Normalize raw query or storage values to a supported language code.
 * Accepts case-insensitive `ko` and `en`; rejects anything else.
 */
export function normalizeLang(value: string | null | undefined): MdsLang | null {
  if (!value) return null;
  const normalized = value.trim().toLowerCase();
  if (normalized === 'en') return 'en';
  if (normalized === 'ko') return 'ko';
  return null;
}

/**
 * Parse `?lang=en` or `?lang=ko` (case-insensitive) from a query string.
 */
export function parseLangFromSearch(search: string): MdsLang | null {
  if (!search) return null;
  try {
    const params = new URLSearchParams(search);
    for (const [key, value] of params.entries()) {
      if (key.toLowerCase() === 'lang') {
        const parsed = normalizeLang(value);
        if (parsed) return parsed;
      }
    }
  } catch {
    // ignore malformed search strings
  }
  return null;
}

/**
 * Read the persisted language from localStorage, or null if unset/invalid.
 */
export function readStoredLang(): MdsLang | null {
  if (typeof window === 'undefined') return null;
  try {
    return normalizeLang(window.localStorage.getItem(LANG_STORAGE_KEY));
  } catch {
    return null;
  }
}

/**
 * Resolve language with strict priority:
 * 1. `?lang=en` / `?lang=ko` query parameter (case-insensitive)
 * 2. persisted `localStorage` value
 * 3. `'ko'` default
 */
export function resolveInitialLang(options: { search?: string } = {}): {
  lang: MdsLang;
  fromQuery: boolean;
} {
  const search =
    options.search !== undefined
      ? options.search
      : typeof window !== 'undefined'
        ? window.location.search
        : '';

  const fromQuery = parseLangFromSearch(search);
  if (fromQuery) {
    return { lang: fromQuery, fromQuery: true };
  }

  const stored = readStoredLang();
  if (stored) {
    return { lang: stored, fromQuery: false };
  }

  return { lang: DEFAULT_LANG, fromQuery: false };
}

/**
 * Apply the active language to `<html lang>` and `data-lang`.
 * Optionally persists to `localStorage` and updates an existing `?lang=` query
 * parameter via `history.replaceState` (without reloading or losing scroll).
 */
export function applyLang(
  lang: MdsLang,
  options: { persist?: boolean; syncUrlQuery?: boolean } = {}
): void {
  if (typeof document !== 'undefined') {
    const root = document.documentElement;
    root.lang = lang;
    root.dataset.lang = lang;
  }

  if (options.persist && typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage restrictions (private browsing, etc.)
    }
  }

  if (options.syncUrlQuery && typeof window !== 'undefined') {
    try {
      const url = new URL(window.location.href);
      let hadLangParam = false;
      for (const key of Array.from(url.searchParams.keys())) {
        if (key.toLowerCase() === 'lang') {
          url.searchParams.delete(key);
          hadLangParam = true;
        }
      }
      if (hadLangParam) {
        url.searchParams.set('lang', lang);
        const nextUrl = `${url.pathname}${url.search}${url.hash}`;
        window.history.replaceState(window.history.state, '', nextUrl);
      }
    } catch {
      // ignore restricted history APIs
    }
  }
}

/**
 * 100% static pre-paint inline script injected into `<head>`.
 * Resolves `?lang=` > `localStorage` > `'ko'`, persists query overrides,
 * and sets `<html lang>` + `data-lang` before first paint.
 */
export const LANG_INIT_SCRIPT = `(function(){try{var k='${LANG_STORAGE_KEY}';var q=null;var s=window.location.search;if(s){var p=new URLSearchParams(s);p.forEach(function(v,n){if(!q&&n.toLowerCase()==='lang'){var c=v.trim().toLowerCase();if(c==='en'||c==='ko')q=c;}});}var l=q;if(l){try{localStorage.setItem(k,l);}catch(e){}}else{try{var st=localStorage.getItem(k);if(st==='en'||st==='ko')l=st;}catch(e){}}if(!l)l='${DEFAULT_LANG}';var r=document.documentElement;r.lang=l;r.dataset.lang=l;}catch(e){}})();`;
