// App entry point: wire up page behaviour.
import { initThemeToggle } from './theme.js';
import { initFooterYear } from './footer.js';

initThemeToggle(document.getElementById('themeBtn'));
initFooterYear(document.getElementById('yr'));
