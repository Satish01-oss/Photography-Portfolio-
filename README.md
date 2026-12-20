# Shashiclicks

Landing page for Shashiclicks, photographers in Hyderabad.

- `site/` is the finished website
- `src/` holds the public page scripts. `npm run build` generates the four printable summaries from `site/contact/index.html`, copies the Home contact footer into each directory with an `index.html`, syncs the Journal popup from the full maternity article, then bundles the Home, Services, Awards, Gear, Blog, Careers, Contact and detail page scripts into `site/js/`. Keep a `<footer class="contact" id="contact"></footer>` slot and a `#top` target on new pages.

With Node 22 or newer, run `npm ci`, `npm run build`, then `npm start`. Visit [Careers](http://127.0.0.1:3000/careers/) for a local application test.

Use synthetic details and sample files only. The loopback server serves `site/` and receives multipart submissions at `/api/applications`. It writes one folder per unique submission under the Git-ignored `.local-applications/` with `application.json` and a résumé. Keep this folder private. Avoid serving the checkout root while applications are present.

The [shared configuration](src/application.mjs) defaults to future openings. After changing `hiring`, rebuild and restart the server. Static hosting alone does not receive applications. Production storage, file scanning, applicant review, notifications and retention still need setup.

[Contact](http://127.0.0.1:3000/contact/) prepares a message for the visitor to send through WhatsApp or email. It stores no enquiry on the server. Use `?session=newborn#inquiry` to preselect a session. The map and original policy readers require a network connection. Edit the inline policy summaries in Contact and run the build to refresh their printable pages. Keep the source links on the studio domain.

Vercel reads its settings from `vercel.json`.

Canon AT-1 3D model by [AleixoAlonso](https://sketchfab.com/3d-models/canon-at-1-retro-camera-9de66868d0f240e985da00c9480bfc82), CC BY 4.0, adapted.
