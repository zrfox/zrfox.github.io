# Portfolio site

Static single-page site, no build step.

## Layout

```
index.html          page markup only (no inline CSS/JS)
assets/favicon.svg  favicon (was a data: URI)
css/
  main.css          entry point; @imports the files below in order
  tokens.css        CSS variables, light/dark theme values
  base.css          reset, body, .wrap, section/h2 defaults
  components.css    shared pieces: .btn, .cta, .tags/.tag, .badge
  nav.css           sticky nav + theme button
  hero.css          intro header
  projects.css      project cards
  timeline.css      experience/education rows
  skills.css        skills grid
  contact.css       contact section
  footer.css        footer
  print.css         print overrides
js/
  theme-init.js     tiny blocking script in <head>; applies saved theme before first paint
  main.js           ES module entry; wires up behaviour
  theme.js          theme toggle + localStorage persistence
  footer.js         current-year in footer
```

Each CSS file owns its own `@media (max-width: 640px)` rules so a component's styles stay in one place.

## Running locally

`js/main.js` is an ES module, so the page must be served over HTTP (browsers block
module imports from `file://`):

```
python3 -m http.server 8000
# then open http://localhost:8000
```
