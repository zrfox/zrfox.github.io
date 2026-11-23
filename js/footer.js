// Keeps the copyright year current.
export function initFooterYear(el) {
  if (!el) return;
  el.textContent = new Date().getFullYear();
}
