export const VT_DIR_STORAGE_KEY = 'mds:vt-dir';

export type ViewTransitionDirection = 'to-docs' | 'to-specimen';

export type TopbarSection = 'specimen' | 'docs';

export function isValidViewTransitionDirection(
  value: string | null | undefined
): value is ViewTransitionDirection {
  return value === 'to-docs' || value === 'to-specimen';
}

export function getViewTransitionDirection(
  current: TopbarSection,
  target: TopbarSection
): ViewTransitionDirection | null {
  if (current === target) return null;
  return target === 'docs' ? 'to-docs' : 'to-specimen';
}

/**
 * Mark the outgoing document and sessionStorage with the cross-document
 * view-transition direction (`to-docs` or `to-specimen`).
 */
export function setViewTransitionDirection(dir: ViewTransitionDirection): void {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.vtDir = dir;
  }
  if (typeof window !== 'undefined') {
    try {
      window.sessionStorage.setItem(VT_DIR_STORAGE_KEY, dir);
    } catch {
      // storage may be unavailable (private mode / restricted contexts)
    }
  }
}

export function clearViewTransitionDirection(): void {
  if (typeof document !== 'undefined') {
    delete document.documentElement.dataset.vtDir;
  }
  if (typeof window !== 'undefined') {
    try {
      window.sessionStorage.removeItem(VT_DIR_STORAGE_KEY);
    } catch {
      // ignore storage restrictions
    }
  }
}

/**
 * 100% static inline pre-paint script injected into <head>.
 * Restores the allowlisted `to-docs` / `to-specimen` direction from
 * sessionStorage onto `<html data-vt-dir>` before `pagereveal` starts the
 * native `@view-transition`, then cleans up once settled.
 */
export const VIEW_TRANSITION_INIT_SCRIPT = `(function(){try{var k='${VT_DIR_STORAGE_KEY}';var d=sessionStorage.getItem(k);if(d==='to-docs'||d==='to-specimen'){var r=document.documentElement;r.dataset.vtDir=d;var done=false;var c=function(){if(done)return;done=true;if(r.dataset.vtDir===d)delete r.dataset.vtDir;try{if(sessionStorage.getItem(k)===d)sessionStorage.removeItem(k);}catch(e){}};window.addEventListener('pagereveal',function(e){if(e&&e.viewTransition&&e.viewTransition.finished){e.viewTransition.finished.finally(c);}else{c();}},{once:true});setTimeout(c,700);}}catch(e){}})();`;
