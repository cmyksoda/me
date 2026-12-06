import { bindThemeToggle } from './theme';

const toggle = document.querySelector<HTMLButtonElement>('.theme-toggle');

if (toggle) {
  bindThemeToggle(toggle, (theme) => {
    toggle.setAttribute('aria-label', `switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    toggle.setAttribute('aria-pressed', String(theme === 'dark'));
  });
}
