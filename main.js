// Page behaviour. Loaded with `defer`, so the DOM is ready when this runs.
// The pre-paint half of the theme logic lives inline in index.html's <head>
// (it must run before first paint); both use the same 'theme' storage key.

// ---- Theme toggle: light/dark, persisted in localStorage ----
const THEME_KEY = 'theme';
const root = document.documentElement;

function currentTheme() {
  return (
    root.getAttribute('data-theme') ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  );
}

function setTheme(theme) {
  root.setAttribute('data-theme', theme);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (e) {}
}

document.getElementById('themeBtn')?.addEventListener('click', () => {
  setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
});

// ---- Live demos: "Try it here" grows the app out of its card ----
// Each button names its <dialog class="theater"> by aria-controls; the dialog
// carries data-src. The app's frame is made on the first open, so nothing loads
// until someone asks, and it is kept afterwards, so what they typed survives a
// close. The "growing" is a clip-path animated between the card's outline and
// the full screen, so the app is never stretched while it moves.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

// The card's outline, as an inset() clip on the open dialog.
function clipToCard(card, dialog) {
  const c = card.getBoundingClientRect();
  const d = dialog.getBoundingClientRect();
  const px = (v) => `${Math.max(0, v)}px`;
  return `inset(${px(c.top - d.top)} ${px(d.right - c.right)} ${px(d.bottom - c.bottom)} ${px(c.left - d.left)} round 14px)`;
}

function fullClip(dialog) {
  return `inset(0 round ${getComputedStyle(dialog).borderRadius || '0px'})`;
}

function openTheater(dialog, card) {
  if (dialog.open) return;
  const slot = dialog.querySelector('.theater-frame');
  if (slot && !slot.querySelector('iframe')) {
    const frame = document.createElement('iframe');
    frame.src = dialog.dataset.src;
    frame.title = dialog.getAttribute('aria-label') || 'Live demo';
    frame.allow = 'clipboard-write';
    slot.append(frame);
  }
  dialog.showModal();
  if (reduceMotion.matches) return;
  dialog.animate(
    [{ clipPath: clipToCard(card, dialog) }, { clipPath: fullClip(dialog) }],
    { duration: 480, easing: 'cubic-bezier(.2, .8, .2, 1)' }
  );
}

function closeTheater(dialog, card) {
  if (!dialog.open || dialog.classList.contains('closing')) return;
  if (reduceMotion.matches) return dialog.close();
  dialog.classList.add('closing');
  const shrink = dialog.animate(
    [{ clipPath: fullClip(dialog) }, { clipPath: clipToCard(card, dialog) }],
    { duration: 320, easing: 'cubic-bezier(.4, 0, .8, .4)', fill: 'forwards' }
  );
  shrink.finished.finally(() => {
    dialog.classList.remove('closing');
    dialog.close(); // focus goes back to the "Try it here" button
    shrink.cancel();
  });
}

document.querySelectorAll('.demo-toggle').forEach((btn) => {
  const dialog = document.getElementById(btn.getAttribute('aria-controls'));
  const card = btn.closest('.card');
  if (!dialog || !card) return;
  btn.addEventListener('click', () => openTheater(dialog, card));
  dialog.querySelector('.theater-close')?.addEventListener('click', () => closeTheater(dialog, card));
  // Esc: shrink back instead of vanishing
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeTheater(dialog, card);
  });
  // A click on the dimmed page around the screen lands on the dialog itself.
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) closeTheater(dialog, card);
  });
});

// ---- Footer: keep the copyright year current ----
const yr = document.getElementById('yr');
if (yr) yr.textContent = new Date().getFullYear();
