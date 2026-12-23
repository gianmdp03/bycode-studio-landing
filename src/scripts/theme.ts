export type ThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'bycode-theme';

let globalListenersBound = false;

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
}

type DocumentWithVT = Document & {
  startViewTransition?: (updateCallback: () => void) => ViewTransitionLike;
};

function getCurrentTheme(): ThemeMode {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function syncToggleButtons(theme: ThemeMode): void {
  const isDark = theme === 'dark';
  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    btn.setAttribute(
      'aria-label',
      isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
    );
    const moon = btn.querySelector<SVGElement>('[data-theme-icon="moon"]');
    const sun = btn.querySelector<SVGElement>('[data-theme-icon="sun"]');
    const label = btn.querySelector<HTMLElement>('[data-theme-label]');

    if (moon) {
      moon.classList.toggle('hidden', isDark);
    }
    if (sun) {
      sun.classList.toggle('hidden', !isDark);
    }
    if (label) {
      label.textContent = isDark ? 'Modo claro' : 'Modo oscuro';
    }
  });
}

export function applyTheme(theme: ThemeMode, persist = true): void {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // ignore storage errors in restricted contexts
    }
  }
  syncToggleButtons(theme);
}

function toggleThemeWithTransition(btn: HTMLButtonElement): void {
  const next: ThemeMode = getCurrentTheme() === 'dark' ? 'light' : 'dark';
  const doc = document as DocumentWithVT;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (typeof doc.startViewTransition !== 'function' || reducedMotion) {
    applyTheme(next, true);
    return;
  }

  const rect = btn.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const maxRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  try {
    document.documentElement.dataset.themeTransition = 'true';
    const transition = doc.startViewTransition(() => {
      applyTheme(next, true);
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 420,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {
        // Fallback already applied inside callback
      });

    transition.finished
      .catch(() => {
        // Ignore skipped transitions on rapid toggling
      })
      .finally(() => {
        delete document.documentElement.dataset.themeTransition;
      });
  } catch {
    delete document.documentElement.dataset.themeTransition;
    applyTheme(next, true);
  }
}

export function initThemeToggle(): void {
  if (typeof document === 'undefined') return;

  const activeTheme = getCurrentTheme();
  syncToggleButtons(activeTheme);

  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
    if (btn.dataset.themeBound === 'true') return;
    btn.dataset.themeBound = 'true';
    btn.addEventListener('click', () => {
      toggleThemeWithTransition(btn);
    });
  });

  if (!globalListenersBound) {
    globalListenersBound = true;

    window.addEventListener('storage', (evt) => {
      if (evt.key === STORAGE_KEY && (evt.newValue === 'dark' || evt.newValue === 'light')) {
        applyTheme(evt.newValue, false);
      }
    });
  }
}
