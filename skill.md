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

Last reviewed **2026-12-15**. Status describes this checkout. Record a deployment separately only when actually verified.

| Area | State | Where to look and what still matters |
| --- | --- | --- |
| Home · `/` | Implemented | [Public entry](site/index.html). Existing WhatsApp links open a conversation. |
| Home navbar | Verified locally | [Header](site/index.html) is transparent and follows the seven wireframe labels. Services links directly to `/services/` on desktop and in Menu. [Styles](site/css/style.css) and [menu controls](src/navigation.js) switch to Menu through 1100 px. |
| Camera and wall | Implemented | [Interaction source](src/main.js), [camera](src/camera.js), [photo data](src/photos.js). The wall has 71 catalogue entries with small and large WebP files. |
| Design guide | Verified locally | [Interactive guide](design.html) at the repository root. Includes working controls, responsive frames, a live Home embed and simulated form submissions. It sits outside the public output. |
| [Wireframe](wireframe.html) | Preview | Seven pages plus a separate review toolbar, site map, device controls and admin flow. [Behaviour](wireframe/preview.js), [content](wireframe/catalogue.js) and [styles](wireframe/style.css) live outside the public output. |
| Home Studio | Verified locally | [Studio](site/index.html#studio-tour) follows the founders. [Section styles](site/css/home-sections.css) and [GSAP effects](src/main.js) handle the media reveal. The film uses a Shashiclicks behind-the-scenes clip. Room photos and a dedicated tour remain open. |
| Our Process | Verified locally | [Seven booking steps](site/index.html#process) with a green WhatsApp Discuss a date button. [Scene logic](src/process.js) animates [SVG layers](site/img/process.svg) and portfolio prints. Scroll or use the desktop buttons. Each step includes its own static illustration without JavaScript or with reduced motion. |
| Compact footer | Verified locally | [Home footer](site/index.html#contact) uses a four-column burgundy layout, the gradient Shashiclicks name, booking, social and credit links. [Footer sync](src/sync-footer.mjs) copies it to Services on build. The [wireframe](wireframe.html#home/footer) also includes planned pages and policies. Add those destinations as they become available. |
| Services · `/services/` | Verified locally | [Services](site/services/index.html) opens with four [scroll-linked prints](src/print-flight.js) that settle into matching cards together. The catalogue has ten upright portrait ID cards with service details, WhatsApp inquiries, four illustrated packages, a draggable photo comparison, Why us and the global footer. [Motion and navigation](src/services.js) support touch, keyboard and reduced motion. Prices and paired media await approval. |
| Awards and Gear | Preview | Two pages. Recognition with testimonials, then equipment with affiliate links. Review product matches and replace five model searches with direct links where possible. |
| Blog and Careers | Preview | Two pages. Admin publishes stories. Candidates submit résumés for current or future vacancies. The team reviews applicants and previews follow-up. |
| Contact and policies | Preview | Inquiry, directions and four inline documents. Compare optional standalone layouts under [admin legal review](wireframe.html#admin/legal). Obtain approved text. |
| [Admin](wireframe.html#admin) | Preview | Sample data lasts until refresh. No live publishing, résumé storage, authentication or message delivery. Keep real personal data out of this prototype. |
| Operations | Proposed | CMS, server-side forms, uploads, dual notifications, integrations and migration need implementation. Private client proofing is optional. |
| Project maintenance | Implemented | Root `skill.md` holds the working state. `AGENTS.md` directs future project work to read and maintain it. |
| Source control | Verified | Local `main` tracks `origin/main` in [Photography-Portfolio-](https://github.com/Satish01-oss/Photography-Portfolio-). Check the remote commit separately from any hosting deployment. |

Use **Proposed** for a documented idea, **Preview** for a demonstrator, **Implemented** for a working project entry point and **Verified** for a specific checked outcome with evidence. For partial work, name the working part and the outstanding part. Use **Blocked** only with a concrete dependency and a next action.

## 1. Start from the actual checkout

Read the request and run `git status --short --untracked-files=all`. Inspect relevant existing changes, including untracked project files. Keep unrelated work intact. Compare this table with actual files and routes. If they disagree, investigate and correct the record as part of the task.

| Decision | Source to consult |
| --- | --- |
| Scope, services, booking policies and dependencies | [Project plan](project.md), then the [original brief](docs/Shashiclicks%20WEBSITE%20Re%20DEVELOPMENT.pdf) for missing context |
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
- Reuse the navbar order and [menu controls](src/navigation.js) on new public pages. Keep the current page underlined with `aria-current="page"`. Link Services directly to the page. Keep existing service IDs shareable. Check carousel wrapping, pause, horizontal drag, arrow keys and script-free access. Clicking a card opens the service dialog. Keep the active card focusable when closing it and use [service details](src/service-details.js) for per-offering content. The comparison handle starts at 50%. Support dragging, taps and keyboard adjustment. Hover must leave the split in place. Verify mobile taps, keyboard focus, Escape and both sides of 1100 px.
- Match Ibarra Real Nova and Hanken Grotesk, pale and sky surfaces, dark text and burgundy actions. Reuse [component states](design.md#components), [grid rules](design.md#layout) and [motion](design.md#motion). Mirror new reusable visual decisions in `design.md` and `design.html`.
- Keep each Services hero print’s `data-service` and image source paired with its carousel card. When changing the order, check all four destinations around Maternity, including the two cards that wrap from the end of the list. Test scroll reversal, direct links, resize and reduced motion.
- For an approved section after the wall, insert it outside the complete `.wall-wrap`. The sticky stage and wall depend on measured heights and scroll positions. Recheck anchors after media and fonts load.
- Keep each process illustration and its copy together in the ordered list. The script moves the artwork into a sticky column only with motion enabled at 900 × 660 px or larger. Check the active number after a resize, after filtering the wall and on a direct visit to `/#process`. Serve the external SVG from the same origin as Home.
- Use the Home `#contact` footer across public pages. Edit it in `site/index.html` and rebuild. Include the `.contact` footer slot, `#top` anchor and `home-sections.css` on each new page. Target half a screen and allow more room when text wraps. Verify the last letter of the gradient name, the camera model credit and Back to top at the end of the document. A scroll reveal must finish within the available scroll range.

### Gallery, camera and media

- For a catalogue change, match each `f` stem in `src/photos.js` to both `site/img/s/` and `site/img/l/`. Keep `c` as category, `t` as title, `r` as height divided by width and `k` as placeholder colour. Check the rendered order, crops and descriptive text.
- Search for the file stem in the shutter deck and scroll sequence in `src/main.js` and in `design.html` before renaming or removing media. The scroll sequence reads ratios from the catalogue. Preserve the [Canon model](site/model/canon-at1.glb) and its attribution.
- Publish approved media only. Keep private galleries, uploaded resumes and gated downloads out of the static output. Never place credentials or real lead details in this file.

### Booking and integrations

- Preserve the distinction between a WhatsApp conversation, an accepted inquiry and a confirmed booking. Keep the chosen session or photograph attached to the inquiry. Separate Newborn and First 48. The missing SC 1 detail is still open.
- For pricing, contact, workshop and career workflows, follow the [integration requirements](project.md#required-behaviour-and-integrations). Check validation, interrupted submissions, retries, duplicate prevention and the visitor's success state. Verify email and WhatsApp delivery independently using authorised test destinations. Keep demo forms local.
- Track what runs in the browser, what needs a server and what needs external accounts. A successful UI demonstration only verifies the interface. Obtain explicit authorisation for external messages or publication.

## 4. Build and preview the right entry point

Run commands from the repository root. Reuse an existing server if it serves the correct checkout. Ports can change between sessions.

| Task | Action |
| --- | --- |
| Install from a fresh checkout | `npm ci` using the existing lockfile |
| Sync the footer and rebuild scripts | `npm run build` updates top-level page directories from the Home footer. esbuild bundles the Home and Services scripts into `site/js/`. Edit source and regenerate the bundles. |
| Preview the public site | `npx serve site --listen tcp://127.0.0.1:3000` and check `/` plus affected routes |
| Preview the guide locally | Use the existing guide server if available. Otherwise run `python -m http.server 3001 --bind 127.0.0.1` from the checkout and open `/design.html`. The guide needs sibling `site/` assets. |
| Preview the wireframe | Check `http://127.0.0.1:3002/wireframe.html`. If needed run `python -m http.server 3002 --bind 127.0.0.1` from the project root. Use the site map for deep links. Test full width, tablet, phone, 3440 px ultrawide and reduced motion. |
| Review a documentation-only change | Check the file, links, examples and stated project facts against the checkout. A site build is only needed for affected build inputs. |

## 5. Verify the outcome

Choose checks that match the change. Record what actually ran and where.

- **Visual work** — Inspect the real page in a browser at desktop and mobile widths, for example 1440 × 900 and 390 × 844. Check keyboard, touch, focus, scroll, reduced motion, failed media and console errors. Inspect 320 px and both sides of the 820 and 1100 px boundaries when layout or navigation changes.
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

**2026-12-15 · GitHub project update**

- **Included** — Home and Services updates, [scrolling hero prints](src/print-flight.js), generated scripts, the [wireframe](wireframe.html), [design guide](design.html) and [project documents](project.md).
- **Repository checks** — Fetched `origin/main`, confirmed the local branch was current before committing and rebuilt both scripts with `npm run build`.
- **Verified locally** — Checked the scroll sequence in Edge on desktop and phone layouts, the Explore all services link, carousel controls, details dialog, direct service entry, return to the hero, reduced motion and script-free access.
- **Next** — Confirm the missing First 48 brief and add approved pricing, paired editing media and dedicated portfolio samples when available.
