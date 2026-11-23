// Light/dark theme toggle. Persists the choice in localStorage.
const STORAGE_KEY = 'theme';
const root = document.documentElement;

function currentTheme() {
  return (
    root.getAttribute('data-theme') ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  );
}

export function setTheme(theme) {
  root.setAttribute('data-theme', theme);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch (e) {}
}

export function toggleTheme() {
  setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
}

export function initThemeToggle(button) {
  if (!button) return;
  button.addEventListener('click', toggleTheme);
}
