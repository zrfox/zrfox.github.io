# Portfolio site

Static single-page site, no build step.

## Layout

```
index.html          page markup, plus a tiny inline <head> script that applies the
                    saved theme before first paint (avoids a flash of the wrong theme)
styles.css          all styles, in cascade order: tokens → base → components → nav →
                    hero → projects → timeline → skills → contact → footer
main.js             page behaviour (theme toggle, footer year); loaded with `defer`
assets/favicon.svg  favicon
```

Each section of `styles.css` keeps its own `@media (max-width: 640px)` rules so a
component's styles stay in one place.

## Adding interactivity

Add it to `main.js`. It runs after the DOM is parsed, so elements can be queried
directly. If it grows enough to want splitting into modules, switch the tag to
`<script type="module" src="main.js">` (modules are deferred automatically) and use
`import` — note that modules need the page served over HTTP, not opened via `file://`.

## Running locally

Open `index.html` directly, or serve it:

```
python3 -m http.server 8000
# then open http://localhost:8000
```
