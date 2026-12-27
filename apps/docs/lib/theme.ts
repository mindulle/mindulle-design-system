export const THEME_STORAGE_KEY = 'theme';

export type MdsTheme = 'day' | 'night';

export function readStoredTheme(): MdsTheme {
  if (typeof window === 'undefined') return 'day';
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark' || stored === 'night') return 'night';
    if (stored === 'light' || stored === 'day') return 'day';
  } catch {
    // storage may be unavailable (private mode / restricted contexts)
  }
  const root = document.documentElement;
  if (root.classList.contains('dark') || root.dataset.theme === 'dark') return 'night';
  return 'day';
}

/**
 * Apply the DAY/NIGHT state to the document root.
 * `persist` writes the localStorage entry used by the pre-paint init script.
 */
export function applyTheme(theme: MdsTheme, options: { persist?: boolean } = {}): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const isNight = theme === 'night';
  root.classList.toggle('dark', isNight);
  root.classList.toggle('light', !isNight);
  root.dataset.theme = isNight ? 'dark' : 'light';
  root.style.colorScheme = isNight ? 'dark' : 'light';
  if (options.persist) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isNight ? 'dark' : 'light');
    } catch {
      // ignore storage restrictions
    }
  }
}

/**
 * Inline script injected into <head> so the stored DAY/NIGHT choice is applied
 * before first paint (no FOUC, no hydration mismatch).
 */
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');var n=t==='dark'||t==='night';var r=document.documentElement;r.classList.toggle('dark',n);r.classList.toggle('light',!n);r.dataset.theme=n?'dark':'light';r.style.colorScheme=n?'dark':'light';}catch(e){}})();`;
