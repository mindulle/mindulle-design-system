'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  applyLang,
  DEFAULT_LANG,
  LANG_STORAGE_KEY,
  normalizeLang,
  resolveInitialLang,
  type MdsLang,
} from './lang';
import { normalizePathname, resolveDocumentTitle, ROUTE_TITLES } from './dictionary';

interface LanguageContextValue {
  lang: MdsLang;
  setLang: (next: MdsLang) => void;
  toggleLang: () => void;
  mounted: boolean;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: DEFAULT_LANG,
  setLang: (next: MdsLang) => {
    applyLang(next, { persist: true, syncUrlQuery: true });
  },
  toggleLang: () => undefined,
  mounted: false,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<MdsLang>(DEFAULT_LANG);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname() || '/';
  const langRef = useRef<MdsLang>(DEFAULT_LANG);
  const originalTitleRef = useRef<Map<string, string>>(new Map());
  const lastAppliedTitleRef = useRef<string | null>(null);

  langRef.current = lang;

  useEffect(() => {
    const resolved = resolveInitialLang();
    langRef.current = resolved.lang;
    setLangState(resolved.lang);
    applyLang(resolved.lang, { persist: resolved.fromQuery });
    setMounted(true);

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== LANG_STORAGE_KEY) return;
      const next = normalizeLang(event.newValue) ?? DEFAULT_LANG;
      langRef.current = next;
      setLangState(next);
      applyLang(next, { persist: false });
    };

    const handlePopState = () => {
      const next = resolveInitialLang();
      langRef.current = next.lang;
      setLangState(next.lang);
      applyLang(next.lang, { persist: next.fromQuery });
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  useEffect(() => {
    if (!mounted || typeof document === 'undefined') return;

    const routeKey = normalizePathname(pathname);
    const hasExplicitRouteTitle = Object.prototype.hasOwnProperty.call(ROUTE_TITLES, routeKey);

    const syncTitle = () => {
      const current = document.title;

      // Never cache a carried-over title that we ourselves applied on a previous route.
      if (
        !originalTitleRef.current.has(routeKey) &&
        current &&
        current !== lastAppliedTitleRef.current
      ) {
        originalTitleRef.current.set(routeKey, current);
      }

      // On dynamic routes (e.g. /docs/components/*) wait for Next.js 15 / React 19
      // to hoist the new route's <title> before translating and locking it in.
      if (!originalTitleRef.current.has(routeKey) && !hasExplicitRouteTitle) {
        return;
      }

      const originalTitle = originalTitleRef.current.get(routeKey) ?? current;
      const desired = resolveDocumentTitle(routeKey, lang, originalTitle);
      lastAppliedTitleRef.current = desired;
      if (document.title !== desired) {
        document.title = desired;
      }
    };

    syncTitle();

    // Next.js 15 / React 19 metadata hoisting can reconcile <title> after initial
    // mount or SPA route transition; observe <head> to translate or re-apply.
    if (typeof MutationObserver === 'undefined' || !document.head) return;
    const observer = new MutationObserver(() => {
      syncTitle();
    });
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [lang, pathname, mounted]);

  const setLang = useCallback((next: MdsLang) => {
    langRef.current = next;
    setLangState(next);
    applyLang(next, { persist: true, syncUrlQuery: true });
  }, []);

  const toggleLang = useCallback(() => {
    const next: MdsLang = langRef.current === 'ko' ? 'en' : 'ko';
    setLang(next);
  }, [setLang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, mounted }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
