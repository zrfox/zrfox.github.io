# Portfolio site

Static single-page site, no build step.

## Layout

```
index.html          page markup, plus a tiny inline <head> script that applies the
                    saved theme before first paint (avoids a flash of the wrong theme)
styles.css          all styles, in cascade order: tokens → base → components → nav →
                    hero → projects → timeline → skills → contact → footer
main.js             page behaviour (theme toggle, live demos, footer year); loaded with `defer`
assets/favicon.svg  favicon
.claude/launch.json local preview server for Claude Code (python http.server on 8123)
```

Each section of `styles.css` keeps its own `@media (max-width: 640px)` rules so a
component's styles stay in one place.

## Live project demos

A project card can open its running app in a "theater": a modal `<dialog>` that
grows out of the card to most of the screen (full screen on phones). Close, Esc,
or a click outside shrinks it back. The app loads in an iframe on first open
and stays loaded, so whatever a visitor typed survives a close.

To add one, copy the bash2powershell `<article>` in `index.html` and change:

- the `<dialog>`'s `id`, `data-src` (the app's URL) and `aria-label`
- the button's `aria-controls`, to match that `id`
- the title, links and text

No JavaScript changes are needed: `main.js` wires up every `.demo-toggle`. The
app has to allow being framed (no `X-Frame-Options: DENY`/`SAMEORIGIN` and no
CSP `frame-ancestors` that leaves this site out).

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
