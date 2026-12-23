import { initScrollReveals } from '@/scripts/reveal';
import { initStickyHeaders } from '@/scripts/sticky-header';
import { initThemeToggle } from '@/scripts/theme';

let bound = false;

function runCommonInit(): void {
  initThemeToggle();
  initScrollReveals();
  initStickyHeaders();

  if (document.querySelector('[data-copy-message]')) {
    void import('@/scripts/whatsapp-fallback').then(({ bindCopyMessageButtons }) => {
      bindCopyMessageButtons();
    });
  }
}

export function initCommonPageLifecycle(): void {
  if (typeof document === 'undefined') return;
  if (bound) return;
  bound = true;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runCommonInit, { once: true });
  } else {
    runCommonInit();
  }
}
