'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { applyLang, DEFAULT_LANG, LANG_STORAGE_KEY, normalizeLang, resolveInitialLang, type MdsLang } from './lang';
import { resolveDocumentTitle } from './dictionary';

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
  const originalTitleRef = useRef<Map<string, string>>(new Map());

  useEffect(() => {
    const resolved = resolveInitialLang();
    setLangState(resolved.lang);
    applyLang(resolved.lang, { persist: resolved.fromQuery });
    setMounted(true);

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== LANG_STORAGE_KEY) return;
      const next = normalizeLang(event.newValue) ?? DEFAULT_LANG;
      setLangState(next);
      applyLang(next, { persist: false });
    };

    const handlePopState = () => {
      const next = resolveInitialLang();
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

    const syncTitle = () => {
      const current = document.title;
      if (!originalTitleRef.current.has(pathname) && current) {
        originalTitleRef.current.set(pathname, current);
      }
      const originalTitle = originalTitleRef.current.get(pathname) ?? current;
      const desired = resolveDocumentTitle(pathname, lang, originalTitle);
      if (document.title !== desired) {
        document.title = desired;
      }
    };

    syncTitle();

    // Next.js 15 / React 19 metadata hoisting can reconcile <title> after initial
    // mount or route transition; re-apply the localized title if it reverts.
    if (typeof MutationObserver === 'undefined' || !document.head) return;
    const observer = new MutationObserver(() => {
      syncTitle();
    });
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [lang, pathname, mounted]);

  const setLang = useCallback((next: MdsLang) => {
    setLangState(next);
    applyLang(next, { persist: true, syncUrlQuery: true });
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next: MdsLang = prev === 'ko' ? 'en' : 'ko';
      applyLang(next, { persist: true, syncUrlQuery: true });
      return next;
    });
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, mounted }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
