---
name: shashiclicks-website
description: Plan, build, review and maintain the Shashiclicks photography website in this repository. Use for page, gallery, booking, content, design guide and project workflow changes. Preserve the owner’s Home constraints and update this file as the project evolves.
---

# Shashiclicks project workflow

**Read the current state → define the requested outcome → inspect dependencies → implement → verify → update this file.** Keep all project files in this checkout. Use the current owner request to decide what to deliver.

## Owner decisions

- **Home is protected.** Keep its header and links, camera and shutter, copy, animation timing, photo wall, search, filters, viewer, profiles, quote, contact area, credits and responsive behaviour in their existing order. Adding a requested section authorises that addition only. Changing an existing element requires an explicit owner instruction for that element.
- Use the [seven-page grouping](project.md#current-wireframe-scope) and [interactive wireframe](wireframe.html) for the current flow. The owner authorised the wireframe navbar, Studio, Our Process and the compact gradient footer on Home. Other production Home edits still require explicit direction.
- Treat the brief, competitor sites and prototypes as reference material. Keep planned prices, policies, amenities, claims and integrations distinct from verified studio information and working features.
- **Keep this skill current.** Every task that changes the project includes the update in step 6, even when the work was absent from the brief. The [repository instructions](AGENTS.md) carry this requirement into future sessions.

## Current state

Last reviewed **2026-12-21**. Status describes this checkout. Record a deployment separately only when actually verified.

| Area | State | Where to look and what still matters |
| --- | --- | --- |
| Home · `/` | Verified locally | [Public entry](site/index.html). Existing WhatsApp links open a conversation. |
| Home navbar | Verified locally | [Header](site/index.html) is transparent and follows the seven wireframe labels. Services, Awards, Gear and Blog link directly to their pages on desktop and in Menu. The Careers disclosure keeps studio email and adds the application link. The Home Contact anchor still goes to the shared footer, which now links to the Contact page. Inner headers open Contact directly. [Styles](site/css/style.css) and [menu controls](src/navigation.js) switch to Menu through 1100 px. |
| Camera and wall | Verified locally | [Interaction source](src/main.js), [camera](src/camera.js), [photo data](src/photos.js). The wall has 71 catalogue entries with small and large WebP files. |
| Design guide | Verified locally | [Interactive guide](design.html) at the repository root. Includes working controls, responsive frames, a live Home embed and simulated form submissions. It sits outside the public output. |
| [Wireframe](wireframe.html) | Preview | Seven pages plus a separate review toolbar, site map, device controls and admin flow. [Behaviour](wireframe/preview.js), [content](wireframe/catalogue.js) and [styles](wireframe/style.css) live outside the public output. |
| Image delivery | Verified locally | Public raster assets and camera textures use WebP. Keep scalable icons and the animated process symbols as SVG. Use existing 560 px thumbnails beside the full-size sources, with intermediate WebP sizes for larger covers. Home displays a WebP rendering of the Canon model while the GLB loads. Below-fold photos use lazy loading and the Journal defers alternate covers until requested. |
| Home Studio | Verified locally | [Studio](site/index.html#studio-tour) follows the founders. [Section styles](site/css/home-sections.css) and [GSAP effects](src/main.js) handle the media reveal. The film uses a Shashiclicks behind-the-scenes clip. Room photos and a dedicated tour remain open. |
| Our Process | Verified locally | [Seven booking steps](site/index.html#process) with a green WhatsApp Discuss a date button. [Scene logic](src/process.js) animates [SVG layers](site/img/process.svg) and portfolio prints. Scroll or use the desktop buttons. Each step includes its own static illustration without JavaScript or with reduced motion. |
| Compact footer | Verified locally | [Home footer](site/index.html#contact) uses a four-column burgundy layout, the gradient Shashiclicks name, booking, social and credit links. [Footer sync](src/sync-footer.mjs) copies it to every public subpage on build. Contact us and four policy links use depth-aware paths to Contact. |
| Services · `/services/` | Verified locally | [Services](site/services/index.html) opens with four [scroll-linked prints](src/print-flight.js) that settle into matching cards together. The catalogue has nine upright portrait ID cards with service details, WhatsApp inquiries, four illustrated packages, a draggable photo comparison, Why us and the global footer. [Motion and navigation](src/services.js) support touch, keyboard and reduced motion. Package pricing is discussed directly on WhatsApp without public prices. The current comparison remains in place for the first draft. The [Maternity](site/services/maternity/index.html) and [Newborn](site/services/newborn/index.html) pages are linked from the catalogue and the matching service dialogs. |
| Awards | Verified locally | [Awards](site/awards/index.html) includes a single full-screen composition combining newborn, maternity and bridal portraits, a [GSAP ScrollTrigger sequence](src/awards.js), an expandable 2026 ThreeBestRated certificate, two individual honours and three quotes. The owner approved the main page for the first draft. It links to [Recognition](site/awards/recognition/index.html) and [Testimonials](site/awards/testimonials/index.html). [Sources](project.md#awards-references) are recorded for client review. |
| Gear · `/gear/` | Verified locally | [Gear](site/gear/index.html) has a [scroll-linked lens reveal](src/gear.js), nine model previews with filters and a [Lighting & Studio section](site/gear/index.html#studio-kit) with equipment close-ups, descriptions and category links. The design is complete for the first draft. [Sources and dependencies](project.md#gear-references) include a Nikon search, the labelled lens bundle, generated hero and lighting imagery, and outstanding studio inventory and affiliate checks. |
| Blog · `/blog/` | Verified locally and on Vercel | [The Journal](site/blog/index.html) serves studio-published material for public readers. The cover has four portrait choices. Read the guide opens the [maternity guide](site/blog/maternity-photoshoot-guide/index.html) in a responsive dialog. All nine reader links start at the title. The [reader script](src/blog.js) uses the chosen portrait and resets the scroll position of both the desktop text column and mobile spread on every open. The standalone page remains directly reachable. |
| Careers · `/careers/` | Verified locally | [Careers](site/careers/index.html) includes a [reversible ScrollTrigger animation](src/careers.js) from five prints to four role cards, an original generated photographer portrait and a local application form. The selected image follows the role on wide screens. [Local server](src/local-server.mjs) saves details and a résumé outside the static output. [Shared validation](src/application.mjs) defaults to future openings. Confirm hiring status and hero approval. Production storage, screening, notifications and admin review remain open. |
| Contact and policies | Verified locally | [Contact](site/contact/index.html) has an animated envelope, [reviewable enquiry](src/contact.js), contact links, directions, an optional Google map and four expandable summaries. Load the studio’s originals on demand. [Policy sync](src/sync-legal.mjs) builds four printable summaries. Confirm the [retention discrepancy](project.md#contact-and-document-review), copy approval and production notifications. |
| Seven additional sections | Verified locally | [Inner page additions](project.md#additional-sections-for-the-first-draft) include Services booking questions, Awards selected work, Gear framing, Journal colour portraits and preparation checklist, Careers portfolio tips and Contact social links. [Scoped styles](site/css/editions.css) load only on these six main pages. Keep additions outside the existing sticky scenes. Journal portrait links use the selected image and the unfragmented article URL. The shoot checklist uses native page controls without site storage. |
| [Admin](wireframe.html#admin) | Preview | Sample data lasts until refresh. No live publishing, résumé storage, authentication or message delivery. Keep real personal data out of this prototype. |
| Operations | Proposed | CMS, production forms and uploads, dual notifications, integrations and migration need implementation. Private client proofing is optional. |
| Client references | Organised | [Client-provided files](client-references/) include the redevelopment brief, process image, mouse cursor example and before-and-after examples. The separately mentioned mouse PDF was not located. |
| Phone layout review | Verified locally | All seven public pages share the larger menu hit areas in [style.css](site/css/style.css) and the narrow footer grid in [home-sections.css](site/css/home-sections.css). Scoped phone styles in [Services](site/css/services.css), [Awards](site/css/awards.css), [Gear](site/css/gear.css), [Blog](site/css/blog.css), [Careers](site/css/careers.css) and [Contact](site/css/contact.css) handle narrow cards and short landscape layouts. Verify physical devices and other browser engines before release. |
| Completion checklist | Verified locally | Open the standalone [checklist](website-checklist.html) alongside `npm start`. Its 16 preview links use the loopback server. Seven page cards and the local review count towards first-draft progress. Studio decisions, launch and handover count separately in the overall total. Keep stable checkbox IDs for unchanged tasks. Browser local storage preserves manual choices and the one-time Awards correction. Reset restores reviewed defaults. |
| Project maintenance | Implemented | Root `skill.md` holds the working state. `AGENTS.md` directs future project work to read and maintain it. |
| Published draft | Verified | The [initial Vercel release](https://shashiclicks.vercel.app/) used the static `site/` output on 2026-12-20. [Vercel configuration](vercel.json) serves the same output and preserves trailing slashes for relative routes on Git builds. The Careers upload endpoint requires the local server. |
| Source control | Verified | Local `main` tracks `origin/main` in [Photography-Portfolio-](https://github.com/Satish01-oss/Photography-Portfolio-). Check the remote commit separately from any hosting deployment. |

Use **Proposed** for a documented idea, **Preview** for a demonstrator, **Implemented** for a working project entry point and **Verified** for a specific checked outcome with evidence. For partial work, name the working part and the outstanding part. Use **Blocked** only with a concrete dependency and a next action.

## 1. Start from the actual checkout

Read the request and run `git status --short --untracked-files=all`. Inspect relevant existing changes, including untracked project files. Keep unrelated work intact. Compare this table with actual files and routes. If they disagree, investigate and correct the record as part of the task.

| Decision | Source to consult |
| --- | --- |
| Scope, services, booking policies and dependencies | [Project plan](project.md), then the [original brief](client-references/Shashiclicks%20WEBSITE%20Re%20DEVELOPMENT.pdf) for missing context |
| Page composition, routes, typography, measurements and motion | [Design specification](design.md) and [interactive guide](design.html) |
| Why a design was suggested | [Competitor comparison](comparison.md). Use it for reasoning about choices, never for studio prices or testimonials. |
| Actual behaviour, appearance and build | [Home](site/index.html), [CSS](site/css/style.css), [source](src/main.js), [package scripts](package.json), [hosting settings](vercel.json) and [local setup](README.md) |

For frontend design, implementation and visual review, use the installed `ui-ux-pro-max` and `award-motion-web-design` skills alongside the owner’s direction. The existing website supplies the visual identity.

## 2. Define the change and its boundary

Identify the visitor, the entry point, the action and the observable result. Decide whether this is documentation, a guide sample, a public feature or an integration. Check whether shared styles, imports, assets or links could affect Home. Capture the relevant baseline before a visual change.

For new requirements, record the owner's intent in the appropriate project document. A concrete request can add a feature that the original plan omitted. Keep work within that request. When an input is unavailable, complete independent work and identify the specific remaining dependency.

## 3. Follow the relevant implementation path

### Pages and visual components

- Public files belong under `site/`. For a clean static route such as `/sessions/` use `site/sessions/index.html` and verify direct loading, reloads and relative asset paths. Root planning files and the interactive guide stay outside `site/`.
- Keep new selectors and entry scripts scoped. The existing stylesheet includes global heading, image and mobile rules. The Home script assumes the camera, wall, dialog and contact DOM all exist. Use the relevant shared patterns without running the camera sequence on an inner page.
- Reuse the navbar order and [menu controls](src/navigation.js) on new public pages. Keep the current page underlined with `aria-current="page"`. Link implemented pages directly. Keep existing service IDs shareable. Check carousel wrapping, pause, horizontal drag, arrow keys and script-free access. Clicking a card opens the service dialog. Keep the active card focusable when closing it and use [service details](src/service-details.js) for per-offering content. The comparison handle starts at 50%. Support dragging, taps and keyboard adjustment. Hover must leave the split in place. Verify mobile taps, keyboard focus, Escape and both sides of 1100 px.
- Match Ibarra Real Nova and Hanken Grotesk, pale and sky surfaces, dark text and burgundy actions. Reuse [component states](design.md#components), [grid rules](design.md#layout) and [motion](design.md#motion). Mirror new reusable visual decisions in `design.md` and `design.html`.
- On Gear, keep the scroll origin aligned to the centre of the lens after any crop or asset change. Test the #kit, #cameras, #lenses and #studio-kit links and filtered viewer in both directions. Check each studio close-up and verify focus returns to its hotspot. Check exact model, mount, bundle, tracking tag, disclosure and destination before changing a shopping link. Keep model searches distinct from individual listings.
- When changing the Awards hero, check each portrait crop on desktop and mobile and verify the [scroll transition](src/awards.js) into the certificate. Test the #recognition link, reverse scrolling, keyboard focus and the static layout.
- Keep each Services hero print’s `data-service` and image source paired with its carousel card. When changing the order, check all four destinations around Maternity, including the two cards that wrap from the end of the list. Test scroll reversal, direct links, resize and reduced motion.
- For an approved section after the wall, insert it outside the complete `.wall-wrap`. The sticky stage and wall depend on measured heights and scroll positions. Recheck anchors after media and fonts load.
- Keep each process illustration and its copy together in the ordered list. The script moves the artwork into a sticky column only with motion enabled at 900 × 660 px or larger. Check the active number after a resize, after filtering the wall and on a direct visit to `/#process`. Serve the external SVG from the same origin as Home.
- On Contact, keep #inquiry, #visit, #legal and the four policy anchors working on reload, with keyboard focus and reduced motion. Edit the policy summaries in [Contact](site/contact/index.html) and rebuild. Verify the studio originals render inside the reader after the external loader runs. Keep the direct links available. Check the enquiry draft and encoded WhatsApp and email links with synthetic details without sending messages.
- When changing Careers, keep role labels in the list, select and server validation aligned. Pair the four fan prints with the role cards in the same order, crop and aspect ratio. Measure the landing positions after fonts and resize. Check the two-column grid through 900 px and on portrait screens, motion reversal, the static layout below 560 px high and reduced motion. Test keyboard selection, #roles, #application, vacancy copy and portfolio requirement. Change `hiring` in [application.mjs](src/application.mjs), rebuild and restart the server. Test with synthetic files only. Keep `.local-applications/` private and outside the public tree. Avoid serving the repository root while it contains submissions.
- Use the Home `#contact` footer across public pages. Edit it in `site/index.html` and rebuild. Include the `.contact` footer slot, `#top` anchor and `home-sections.css` on each new page. Target half a screen and allow more room when text wraps. Verify the last letter of the gradient name, the camera model credit and Back to top at the end of the document. A scroll reveal must finish within the available scroll range.

- Add published Blog articles as public pages under `site/blog/` and give each a linked feature or card on the Journal. Use the studio’s shared copy and images. Keep dates and bylines tied to the source. Edit the full maternity article and rebuild to sync the popup. Keep reader links free of fragments. Check the article, topic and colour links, return focus and scroll resets after reopening on both sides of 760 px. The guide build checks the standalone fallback URLs.

### Gallery, camera and media

- For a catalogue change, match each `f` stem in `src/photos.js` to both `site/img/s/` and `site/img/l/`. Keep `c` as category, `t` as title, `r` as height divided by width and `k` as placeholder colour. Check the rendered order, crops and descriptive text.
- Search for the file stem in the shutter deck and scroll sequence in `src/main.js` and in `design.html` before renaming or removing media. The scroll sequence reads ratios from the catalogue. Preserve the [Canon model](site/model/canon-at1.glb) and its attribution.
- Keep media hints specific to the page. Prioritise the initial hero, defer gallery and dialog photos, and keep the actual encoded widths in each srcset. Preserve full-size sources for the photo viewers.
- Publish approved media only. Keep private galleries, uploaded resumes and gated downloads out of the static output. Never place credentials or real lead details in this file.

### Booking and integrations

- Preserve the distinction between a WhatsApp conversation, an accepted inquiry and a confirmed booking. Keep the chosen session or photograph attached to the inquiry. Include photography during the baby’s first 48 hours under Newborn. Preserve the earlier `#first-48` link as an anchor on the Newborn card.
- For pricing, use direct WhatsApp enquiries with the selected package. For contact, workshop and career workflows, follow the [integration requirements](project.md#required-behaviour-and-integrations). Check validation, interrupted submissions, retries, duplicate prevention and the visitor's success state. Verify any form delivery channels independently using authorised test destinations. Keep demo forms local.
- Track what runs in the browser, what needs a server and what needs external accounts. A successful UI demonstration only verifies the interface. Obtain explicit authorisation for external messages or publication.

## 4. Build and preview the right entry point

Run commands from the repository root. Reuse an existing server if it serves the correct checkout. Ports can change between sessions.

| Task | Action |
| --- | --- |
| Install from a fresh checkout | `npm ci` using the existing lockfile |
| Sync the footer and rebuild scripts | `npm run build` generates four Contact print layouts, then updates page directories at any depth from the Home footer. [Guide sync](src/sync-blog.mjs) copies the article text into the Journal dialog. esbuild bundles the Home, Services, Awards, Gear, Blog, Careers, Contact and detail page scripts into `site/js/`. Edit source and regenerate the bundles. |
| Preview the public site | Run `npm start` on Node 22+ for [the local site](http://127.0.0.1:3000/) including Careers uploads. Static previews lack the POST endpoint. |
| Preview the guide locally | Use the existing guide server if available. Otherwise run `python -m http.server 3001 --bind 127.0.0.1` from the checkout and open `/design.html`. The guide needs sibling `site/` assets. |
| Preview the wireframe | Check `http://127.0.0.1:3002/wireframe.html`. If needed run `python -m http.server 3002 --bind 127.0.0.1` from the project root. Use the site map for deep links. Test full width, tablet, phone, 3440 px ultrawide and reduced motion. |
| Review a documentation-only change | Check the file, links, examples and stated project facts against the checkout. A site build is only needed for affected build inputs. |

## 5. Verify the outcome

Choose checks that match the change. Record what actually ran and where.

- **Visual work** — Inspect the real page in a browser at desktop and mobile widths, for example 1440 × 900 and 390 × 844. Check keyboard, touch, focus, scroll, reduced motion, failed media and console errors. Inspect 320 px and both sides of the 820 and 1100 px boundaries when layout or navigation changes.
- **Phone sizing** — Check the edges of the pricing cards and their quote links at 320 px even if the page reports no horizontal overflow. The comparison range intentionally extends under a clipped edge to account for the thumb radius. Check both ends by touch. Keep the Careers photo frames equal before measuring their scroll transition. Review short landscape screens at 568 × 320 and 844 × 390.
- **Home dependencies** — Compare the same views before and after. Try the shutter, skip link, scroll into the wall, search “twins”, filter, clear an empty search, open a photo, use arrows and Escape, and check related photos, anchor destinations and WhatsApp link context. Preserve the credit and contact details.
- **New pages** — Check the entry link, direct URL, refresh, deep link and Back. Verify usable small-screen navigation. The guide’s preview frame is a supplement to checking the actual public route.
- **Forms** — Test the relevant empty, invalid, pending, success and failure states. Record any untested delivery channel, protected download or unavailable service explicitly.

## 6. Update this skill before finishing

1. Review `git diff`, `git diff --cached` and `git status --short --untracked-files=all` against the starting state. Include newly created files. Attribute only work you can verify.
2. Update **Current state** in place and set the review date to the actual work date. For an unlisted capability, add a row with its purpose, state, entry point, relevant files and remaining dependency. For moved or removed features, correct links, tests and instructions that referred to the old behaviour.
3. Add any reusable rule learned from the work to the relevant step. For a changed build command, route, schema, breakpoint or integration, replace the stale instruction where future work will use it. Keep one current rule per decision.
4. Synchronise the affected references. Scope and business decisions belong in `project.md`, visual rules in `design.md`, reusable demonstrations in `design.html` and startup changes in `README.md`. Update only the material affected. Keep the original PDF as source evidence.
5. Replace **Latest handoff** below with the date, delivered outcome, files, actual verification and next unresolved item. Keep earlier durable decisions in the table and workflow. Read-only questions and routine previews with no project change need no new entry.
6. Recheck links and changed files. Summarise the outcome, checks and remaining work to the owner. A change to this skill itself needs just one update pass.

**Example.** If a later request adds a theme shortlist, document the new capability even if it never appeared in the PDF. A working sample in `design.html` earns Preview. Once a public route saves selections, record the actual storage method, entry point and checks for reload, removal and empty state. Record cross-device sync only if it was implemented and tested.

## Latest handoff

**2026-12-21 · WebP delivery and loading**

- **Delivered** — Converted the Awards certificate to WebP and kept a redirect from its old URL. Added responsive variants for the heavier photos, deferred alternate Journal covers and gave the Home camera a matching WebP preview while its model loads. Scroll animations still request their photos before they enter the frame.
- **Verified locally** — Rebuilt with all 170 raster assets in WebP. Validated HTML image paths and source widths and loaded all 16 public pages in Edge at 390 and 1440 px. Checked the Awards, Services, Journal and Home viewers and confirmed the Home preview hands off to the single model download. With a 390 px viewport and the same throttled test, the seven main pages used 36% fewer image bytes during initial load. The 1440 px test used 34% fewer.
- **Next** — The published site continues to serve the static output. Careers uploads require the local server.
