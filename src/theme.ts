export type Theme = 'light' | 'dark';

export const THEME_KEY = 'cmyksoda-theme';

function readSavedTheme(): Theme | null {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch {
    return null;
  }
}

export function bindThemeToggle(
  button: HTMLButtonElement,
  onSync: (theme: Theme) => void,
): void {
  const root = document.documentElement;
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const themeColorMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  let hasSaved = readSavedTheme() !== null;

  function apply(theme: Theme): void {
    root.dataset.theme = theme;
    if (themeColorMeta) {
      themeColorMeta.content = theme === 'dark' ? '#14151b' : '#ffffff';
    }
    onSync(theme);
  }

  const initial: Theme =
    root.dataset.theme === 'dark' || root.dataset.theme === 'light'
      ? root.dataset.theme
      : media.matches
        ? 'dark'
        : 'light';

  apply(initial);

  button.addEventListener('click', () => {
    const next: Theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    hasSaved = true;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
    apply(next);
  });

  media.addEventListener('change', ({ matches }) => {
    if (!hasSaved) apply(matches ? 'dark' : 'light');
  });

  window.addEventListener('storage', (event) => {
    if (event.key !== THEME_KEY) return;
    if (event.newValue === 'light' || event.newValue === 'dark') {
      hasSaved = true;
      apply(event.newValue);
    }
  });
}
