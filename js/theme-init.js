// Applies the saved theme before first paint to avoid a flash of the wrong theme.
// Loaded as a small blocking script in <head>; keep it dependency-free and tiny.
(function () {
  try {
    var saved = localStorage.getItem('theme');
    if (saved) document.documentElement.setAttribute('data-theme', saved);
  } catch (e) {}
})();
