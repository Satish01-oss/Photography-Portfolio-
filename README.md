# Shashiclicks

Landing page for Shashiclicks, photographers in Hyderabad.

- `site/` is the finished website
- `src/` holds the public page scripts. `npm run build` generates the legal summaries and approved content from `content/`, synchronizes the shared footer, then bundles the public page scripts into `site/js/`. Keep a `<footer class="contact" id="contact"></footer>` slot and a `#top` target on new pages.

With Node 22 or newer, run `npm ci`, `npm run build`, then `npm start`. Visit [Careers](http://127.0.0.1:3000/careers/) for a local application test.

Use synthetic details and sample files only. The loopback server serves `site/` and receives multipart submissions at `/api/applications`. It writes one folder per unique submission under the Git-ignored `.local-applications/` with `application.json` and a résumé. Keep this folder private. Avoid serving the checkout root while applications are present.

The [shared configuration](src/application.mjs) defaults to future openings. After changing `hiring`, rebuild and restart the server. Static hosting alone does not receive applications. Production storage, file scanning, applicant review, notifications and retention still need setup.

The application form enables uploads on localhost and 127.0.0.1 only. Other hosted previews point visitors to Contact. Connect and verify a production receiver before enabling real submissions or changing the success message.

The [search build](src/sync-seo.mjs) runs after the content and footer steps. It generates [sitemap.xml](site/sitemap.xml) and the inner pages’ canonical links, sharing metadata and structured data for https://shashiclicks.com/. Check the domain and [URL map](project.md#launch-url-map) before cutover. Keep the original policy paths accessible.

[Contact](http://127.0.0.1:3000/contact/) prepares a message for the visitor to send through WhatsApp or email. It stores no enquiry on the server. Use `?session=newborn#inquiry` to preselect a session. The map and original policy readers require a network connection. Edit the inline policy summaries in Contact and run the build to refresh their printable pages. Keep the source links on the studio domain.

## Updating approved content

For a specific quote, filter the gallery, open the photo and choose **Copy photo link** or **Ask on WhatsApp**. File stems are permanent photo identifiers. Keep them stable when reordering approved photos. Local preview links work only on the preview machine.

These repository workflows are available to site maintainers. Work with [the studio handoff](client-handoff.md) to select media and record permissions, then run the build and review the output locally before deploying.

- [Service galleries](content/service-galleries.json) use the Services card ID as the key. Each gallery has `name`, `quote` and `photos`. Photo entries use `image` without the extension, thumbnail `width` and `height`, `caption`, and `tags`. The first photo is the cover for generated galleries. Put WebP variants in `site/img/s` and `site/img/l`. Use `indoor`, `outdoor`, `couples`, `black-and-white` or `silhouette` where applicable.
- [Film portfolio](content/films.json) entries use `title`, `summary`, `poster` (WebP filename in both image sizes) and `credits`, plus either an approved HTTPS `url` or a studio-supplied `file` in `site/media`. Local films accept MP4 or WebM and optional English `captions` in VTT. A film appears only with `published: true`. The first published film's poster is the service card cover.
- [Journal posts](content/journal-posts.json) use `slug`, `title`, `category`, `summary`, `byline`, `cover` and `sections`. The cover uses `file` (WebP filename in both image sizes), `alt` and an optional `caption`. Sections contain `title`, a `paragraphs` array and an optional `image` using the same fields with only a full-size file required. Set `published: true` for approved posts. The build generates the card, reader dialog content and article URL.
- [Gear](content/gear.json) stores Amazon affiliate URLs by equipment ID. Set `lensPhotos` to a map with keys `28`, `50` and `70` once all three photos are approved. Each value has an `image` WebP filename in `site/img/l` and an `alt` description. The labelled simulation is the launch configuration. Keep `lensPhotos` as `null` to use the responsive WebP variants of the marigold photograph.

Vercel reads its settings from `vercel.json`.

Canon AT-1 3D model by [AleixoAlonso](https://sketchfab.com/3d-models/canon-at-1-retro-camera-9de66868d0f240e985da00c9480bfc82), CC BY 4.0, adapted.
