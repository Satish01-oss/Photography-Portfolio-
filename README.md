# Shashiclicks

Landing page for Shashiclicks, photographers in Hyderabad.

- `site/` is the finished website
- `src/` holds the Home and Services scripts. `npm run build` copies the Home contact footer into each top-level page directory with an `index.html`, then bundles both scripts into `site/js/`. Keep a `<footer class="contact" id="contact"></footer>` slot and a `#top` target on new pages.

Run locally: `npm ci`, `npm run build`, then `npx serve site`.

Vercel reads its settings from `vercel.json`.

Canon AT-1 3D model by [AleixoAlonso](https://sketchfab.com/3d-models/canon-at-1-retro-camera-9de66868d0f240e985da00c9480bfc82), CC BY 4.0, adapted.
