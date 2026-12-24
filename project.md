# Shashiclicks website redevelopment

> **Owner instruction · 15 December 2026** — Preserve the entire current landing page. Keep the header, 3D camera and shutter sequence, copy, photo wall, filters, lightbox, profiles, testimonial, contact area, links, styling, motion and responsive behaviour intact and in the same order. Only add sections the owner requests. Any change to an existing element requires explicit instructions from the owner. This takes precedence over the PDF and [competitor research](comparison.md).

**First draft · 20 December 2026** — All seven main pages and nine supporting pages are ready for a guided local walkthrough. Open the [completion checklist](website-checklist.html) on the preview computer and run `npm start` to use its [local page links](http://127.0.0.1:3000/). The [wireframe](wireframe.html) still contains the admin prototype. The [six-page brief](client-references/Shashiclicks%20WEBSITE%20Re%20DEVELOPMENT.pdf) records the original scope.

**Published draft · 20 December 2026** — [Vercel site](https://shashiclicks.vercel.app/) and [Journal](https://shashiclicks.vercel.app/blog/). Vercel serves the static output from `site/`. The Careers upload endpoint requires the local server. [Vercel configuration](vercel.json) preserves trailing slashes for the site’s relative links when building from GitHub.

**First client decision** — [Home](site/index.html#process) specifies permanent deletion after 30 days. The [published warranty](https://shashiclicks.com/warranty-policy/) gives backups a two-month maximum. Ask the studio whether delivered files and internal backups follow separate schedules. Agree on the wording before publication.

## Current wireframe scope

The owner's latest seven-page grouping supersedes the earlier eight-page design proposal and the PDF's 29-page estimate. The 15 sections below remain a source inventory. The wireframe is separate from production. The owner approved the wireframe navbar, Studio, Our Process and the compact Home footer.

The transparent Home navbar follows the wireframe order. Services opens `/services/` directly on desktop and mobile. Home and Services share the Home contact footer. Awards opens the new page directly. Gear opens the equipment catalogue. Blog opens The Journal. The Home Careers menu offers an application link alongside the original email option. Inner pages link straight to Careers. Inner pages link directly to Contact. Home retains its Contact footer anchor, with a link to the new page and all policies in the shared footer. The green Discuss a date button opens the existing WhatsApp conversation.

| Public page | Flow in the prototype |
| --- | --- |
| [Home](wireframe.html#home) | Camera and wall → About us → Studio → Our Process → [compact animated footer](site/index.html#contact). Implemented locally. The footer targets half a screen with a gradient Shashiclicks wordmark at the bottom. The shared footer links to Contact and all four policies. |
| [Services](site/services/index.html) | Explore nine services on upright portrait ID cards. Open a card for session options and WhatsApp enquiries. Compare four illustrated packages, request pricing, drag a centre handle to preview a simulated colour grade and read Why us. The simulated comparison remains for the first draft. Each pricing button opens WhatsApp for a personalised quote. See [Maternity](site/services/maternity/index.html) and [Newborn](site/services/newborn/index.html) for session options and portfolio examples. |
| [Awards](site/awards/index.html) | See all three portraits together and scroll to the 2026 Certificate of Excellence. Enlarge the certificate, explore both photographers’ awards and browse four linked summaries of public Google reviews. The owner approved the main page for the first draft. See [Recognition](site/awards/recognition/index.html) and [Testimonials](site/awards/testimonials/index.html) for separate shareable pages. |
| [Gear](site/gear/index.html) | Explore cameras and lenses, enlarge a model, follow a disclosed Amazon India link or explore lighting and studio tools through callouts on an illustrated set. The Gear design is complete for the first draft. |
| [Blog](site/blog/index.html) | Browse the featured studio guide through a full-screen portrait cover. Every topic and colour card opens the guide at its title with the selected photo. The standalone article also starts at the beginning. The first article adapts the [studio’s published maternity guide](https://shashiclicks.com/blog/). |
| [Careers](site/careers/index.html) | Scroll through the opening photo fan to choose one of four role cards, or jump directly to the application. Submit details and a résumé on the local preview. Future openings are selected pending studio confirmation. Portfolio links become required when hiring. Production review and notifications remain open. |
| [Contact](site/contact/index.html) | Open the envelope, review an enquiry and send it through WhatsApp or email. Visit the studio via Google Maps. Read four inline summaries, load published documents on request and review separate printable layouts. |

The [admin preview](wireframe.html#admin) demonstrates publishing, hiring status, applicant review, legal presentation and gear link review. It uses temporary tab memory. A production system still requires authentication, storage, approved content and delivery services. The prototype's sample stories, pricing response, policy outlines and media slots are review content.

### Additional sections for the first draft

The six inner pages have seven more sections. Keep Home and the supporting pages as they are. The additions reuse the studio portfolio and existing destinations.

- [Services booking questions](site/services/index.html#questions) cover reservations, styling, quotes and arrival.
- [Selected work](site/awards/index.html#studies) groups three portraits in a single expandable gallery. The images illustrate the studio’s work without claiming individual prizes.
- [Gear framing](site/gear/index.html#framing) simulates 28, 50 and 70 mm framing using the [same studio photograph](https://shashiclicks.com/wp-content/uploads/2021/02/IMG_3965.jpg). The 1059 × 651 published original was resampled into 1920 px and 3840 px responsive WebP variants for cleaner zoom.
- [Journal colours](site/blog/index.html#colours) opens the maternity guide at the beginning with the chosen portrait. The [preparation checklist](site/blog/index.html#session-notes) is for the current visit. No new posts or saved profiles are implied.
- [Portfolio tips](site/careers/index.html#portfolio-notes) offer advice without changing application requirements.
- [Follow the studio](site/contact/index.html#social) gives direct links to Instagram, YouTube and Facebook. Live feeds remain separate.

### Client revision progress

The Services carousel starts with Maternity, Grow With Me and Newborn. The [Maternity pilot](site/services/maternity/index.html#gallery) uses 15 photographs from the existing draft. It has shareable filters, a full-size viewer and a WhatsApp quote message that includes the shared gallery. The other galleries and the final Maternity selection await the studio’s assets. Contact now links directly to the studio tour and shows the notice about passport and visa photos.

Awards and Testimonials show four summaries of published Google reviews. Each summary links to the individual review. View all reviews opens the Reviews tab for the studio’s Hifly Capital location. The [review source index](https://wanderlog.com/place/details/4646409/shashiclicks) connects the reviewer names to their original Google links. No live review feed is required.

### Gear references

Page 3, section 10 of the [client brief](client-references/Shashiclicks%20WEBSITE%20Re%20DEVELOPMENT.pdf) covers cameras, lenses, lighting and studio equipment. The [studio list](https://shashiclicks.com/gear/) describes gear used over the years. Its five camera and four lens names are the basis of the first draft. The product photos come from that page except the [RF 50mm f/1.4L VCM](https://in.canon/en/consumer/rf50mm-f-1-4l-vcm/main/product), which uses Canon India’s matching image. The camera hero and lighting scene are generated illustrations. Softboxes, reflectors and backdrops are shopping categories pending the studio’s exact inventory.

The public page uses the studio’s existing Amazon India tracking tag. Eight products have model links, including a labelled RF 28–70mm bundle. The original R5 Mark II short URL failed and the old 5D link described another version. Use the destinations in [Gear](site/gear/index.html) for review. The Nikon COOLPIX P100 link searches by name because no matching Amazon India listing was confirmed. Stock varies. The studio’s own kit is unavailable for sale or hire.

### Awards references

The [studio website](https://shashiclicks.com/) supplied the [2026 ThreeBestRated certificate](site/img/hyderabad-2026.webp) and the history of local recognition. The [ThreeBestRated studio profile](https://threebestrated.in/shashiclicks-photographers-hyderabad-ts-tQyYt) identifies the individual honours and the [studio testimonials](https://shashiclicks.com/testimonials/) provide the client quotes. Confirm publication approval for the certificate and testimonials at handover.

## Current project

Home serves from `site/index.html`, Services from `site/services/index.html`, Awards from `site/awards/index.html`, Gear from `site/gear/index.html` and Blog from `site/blog/index.html`. Home includes an interactive 3D camera hero, a searchable and filterable photo wall with a lightbox, founder profiles, a testimonial, studio contact details, social links and WhatsApp booking. Photo metadata is in `src/photos.js`. The gallery uses small and large WebP variants with lazy loading for photos farther down the wall.

The frontend uses HTML, CSS and JavaScript. Home uses GSAP, Lenis and Three.js. esbuild produces Home and Services bundles in `site/js/`. Vercel is configured to build and serve `site/`. Local startup is documented in [README.md](README.md). The brief gives Next.js, React and WordPress with Elementor Pro as example technologies. Stack and CMS selection are open.

## Sitemap and page requirements

| Section | Changes requested in the brief |
| --- | --- |
| 1. Home | Keep the existing landing page. The PDF's proposed showreel or slider replacement is superseded. Its service overview, portfolio highlights, testimonial and award preview, Instagram feed and direct call to action are ideas to assess against existing content before requesting any additions. |
| 2. About Us | Tell the brand story and explain its vision and philosophy. Give Neelam and Shashi dedicated profiles covering each person's journey and role. |
| 3. Our Studio | Show shooting zones, sets, and backdrops through photos and a walkthrough video. Cover amenities including the makeup and changing room, newborn comfort zone, client lounge, and parking. Document studio safety and hygiene standards. The brief allows a single page for this section. |
| 4. Services | The owner chose a direct link and one catalogue in place of the brief’s dropdown and individual pages. Keep the proposed galleries, films, FAQs and terms in mind for future service details. |
| 5. Pricing & Packages | Cover Photography Only, Videography Only, Combo (Photo + Video), and Reel Add-ons. Discuss personalised pricing through WhatsApp. Do not display prices on the website. |
| 6. Before / After | Provide a draggable comparison slider. Show RAW versus final and colour grading, photo manipulation and high-end retouching, and theme or backdrop transformations. Use the brief's [image comparison demo](https://twinkletheme.com/codecanyon/osteo-image-compare/?storefront=envato-elements) as an interaction reference. |
| 7. Our Process | Build a vertical or horizontal animated timeline for booking, pre-shoot consultation, shoot day, selection and editing, final delivery, and data retention and deletion. Include the detailed booking workflow below. |
| 8. Awards & Recognition | Showcase national and international awards, certificates, and media features. |
| 9. Testimonials | Use “Are we liked?” as the section heading or lead. Include written client reviews, client photo or video reviews, and a Google Reviews integration. |
| 10. Gear & Equipment | Showcase professional cameras, lenses, lighting, and studio equipment. |
| 11. Workshops | List upcoming and past photography workshops, show the curriculum, and include a registration form. |
| 12. Blog | Publish SEO-friendly articles, behind-the-scenes stories, and client shoot guides. The current scope covers the public reading experience for posts already shared by the studio. An editor-facing publishing panel remains part of the original brief. |
| 13. Career | List Photographer, Cinematographer, Photo Editor (single images and albums), and Video Editor (full videos, teasers, and highlights). An admin controls the vacancy status. When open, show the “Post Your Portfolio” application form. When closed, show “All packed right now, but please feel free to send your resume for future openings” and allow resume uploads. |
| 14. Contact Us | Show the studio address, embedded Google Maps, phone, email, and social links. Add a general inquiry form. |
| 15. Legal Pages | Link to Privacy Policy, Terms & Conditions, Warranty Policy, and Cookie Policy in the footer. Put the booking and data policies in the footer or terms section. |

### Service catalogue

| Group | Required coverage |
| --- | --- |
| 4A. Maternity / Pregnancy Shoot | Maternity and pregnancy photography. |
| 4B. Newborn & First 48 | The owner clarified that photography during the baby’s first 48 hours belongs under Newborn. |
| 4C. Kids | Sibling, Cake Smash, and Family. |
| 4D. Grow With Me | Three variants covering newborn month 1 through month 12, maternity through the first birthday event, and maternity through months 1–12. |
| 4E. Personal Branding | Headshots, matrimony, fashion, and modelling. |
| 4F. E-Commerce & Product | Jewellery, food, handbags, and photography for Amazon or Flipkart. |
| 4G. Wedding & Pre-Wedding | Wedding and pre-wedding photography. |
| 4H. Events | Cradle, baby showers (God Bharai or Seemantham), Dhoti and Saari functions, first birthdays, and corporate events. |
| 4I. Interior & Architecture | Hotels, commercial properties, and residential properties including homes and villas. |

## Contact and document review

[Contact](site/contact/index.html) uses the [studio’s published contact information and map](https://shashiclicks.com/contact/). Visitors can prepare an enquiry, edit the draft and choose a messaging app. No server collection, automatic notification or booking occurs in this draft. Google Maps and original policy readers connect to their providers only on request.

The [privacy policy](https://shashiclicks.com/privacy-policy/), [terms](https://shashiclicks.com/terms-conditions/), [warranty](https://shashiclicks.com/warranty-policy/) and [cookie policy](https://shashiclicks.com/cookie-policy/) are the studio’s current sources. The Contact page offers original documents alongside short summaries. The standalone print layouts use the same summaries for [Privacy](site/contact/privacy-policy/index.html), [Terms](site/contact/terms-conditions/index.html), [Warranty](site/contact/warranty-policy/index.html) and [Cookies](site/contact/cookie-policy/index.html).

**Before release** — Confirm the summaries, privacy coverage for applications and enquiries, and the cookie disclosures for the new site. Resolve the retention wording. The client brief specifies deletion after 30 days while the published warranty describes a backup archive for up to two months. This draft keeps the 30-day download reminder and links to the original warranty without promising additional recovery time.

## Booking workflow and policies

The workflow below comes from “SC 2” on pages 5 and 6 of the brief. The owner's shoot and booking graphic from 15 December 2026 confirms the seven steps and the 30-day reminder. [Our Process](site/index.html#process) pairs each step with an animated illustration using the studio’s existing portfolio. The text carries all deadlines and payment terms independently of the animation.

1. Discuss the client's shoot requirements, vision, and preferences by phone.
2. Share tailored and predefined package options along with the latest portfolio.
3. Agree on a date and time. Reserve the slot after the client pays a 50% advance. Include a 30-minute buffer in every session.
4. Help clients choose themes, outfits, and props, and advise them on how to prepare.
5. Ask clients to arrive 15 minutes early so the shoot fits its confirmed slot. Collect the remaining 50% when the shoot wraps.
6. After full payment, select and edit the photos and videos and deliver the final files within the agreed timeline.
7. Store final delivered files securely for 30 days from delivery. Ask clients to download and back them up during that period. The brief calls for permanent deletion after 30 days and states that the studio assumes no responsibility for lost or unsaved files.

## Required behaviour and integrations

- **Pricing enquiries** — The owner chose direct WhatsApp conversations for package and pricing enquiries. Each package button opens a prefilled enquiry for that package. Prices are not displayed on the website. This replaces the pricing lead-form and pricing-unlock workflow in the original brief.
- **Careers first draft** — Run `npm start` for local uploads. The [form](src/careers.js) and [server](src/local-server.mjs) share [validation and hiring status](src/application.mjs). PDF, DOC and DOCX files up to 5 MB are accepted. Use sample data only. Confirm the generated cover, hiring status, production storage, access controls, retention, file scanning and delivery with the studio.
- **Proposed notifications** — The brief requests immediate email and WhatsApp notifications for contact enquiries, workshop registrations and career submissions. These are pending. The career flow needs portfolio applications and resume uploads according to the vacancy status.
- **Navigation and design** — Use a direct Services link, responsive navigation and a shared footer with room for legal links.
- **Galleries** — Provide smooth scroll animation, hover effects, and a fast, full-screen lightbox. Verify desktop, touch, keyboard, and reduced-motion behaviour during implementation.
- **Social and communication** — Integrate the live Instagram post and Reel feed, add Pinterest Pin-it controls to gallery images and link the Pinterest profile, provide a floating direct WhatsApp chat button, and add an AI chatbot for basic FAQs and lead capture. Include Google Reviews on Testimonials and Google Maps on Contact.
- **SEO and migration** — Add page-specific metadata, image alt text, and appropriate schema markup. Inventory old website URLs and map each to its new destination with a permanent HTTP 301 redirect. Generate an XML sitemap and submit it in Google Search Console at launch.
- **Technology** — Select a stack that supports the multi-page site, editable content, media performance, secure forms and uploads, and the required integrations.

## Launch URL map

The [current studio navigation](https://shashiclicks.com/) is the starting inventory for migration. Keep the existing paths for Home (including About), Services, Gear, Blog, Careers and Contact. Review the site's CMS export and Search Console landing pages for unlisted links before switching domains.

| Existing path | Proposed destination |
| --- | --- |
| /maternity-photos-hyderabad/ | /services/maternity/#gallery |
| /newborn-photography-hyderabad/ | /services/newborn/ |
| /infant-toddler-photography-hyderabad/ | /services/#grow-with-me |
| /kids-photography-hyderabad/, /sibling-photography-hyderabad/, /family-photography-hyderabad/ | /services/#kids-family |
| /event-photography-hyderabad/ | /services/#events |
| /wedding-photography-hyderabad/, /pre-post-wedding-photography-hyderabad/ | /services/#wedding |
| /professional-headshot-hyderabad/, /fashion-portfolio-photography/ | /services/#personal-branding |
| /product-photography-hyderabad/ | /services/#product |
| /interior-walkthrough/ | /services/#interiors |
| /pricing/ | /services/#pricing |
| /testimonials/ | /awards/testimonials/ |
| /legal/ | /contact/#legal |

- Keep /privacy-policy/, /terms-conditions/, /warranty-policy/ and /cookie-policy/ available as full documents. The Contact readers link to those paths. Redirecting them to their own summaries would break the readers.
- Preserve /matrimony-hyderabad/ and /shoot-locations/ pending equivalent content. Keep /video/ available until /services/cinematography/#films is live.
- The old /blog/ article is credited in the maternity guide. Archive the original or update its source link before replacing the old blog.
- Prefer the final gallery page over a card anchor when it is ready. Confirm the target origin and apply the approved 301 rules on the client's host at cutover. Check the destination in a browser, including its fragment and any tracking parameters. Validate [the generated sitemap](site/sitemap.xml) and submit it after the live routes pass.

## Recommended additions from the brief

- Automatically compress large photos and deliver WebP with lazy loading. Reuse suitable existing WebP assets and extend the workflow to new uploads.
- Add basic context-menu and drag deterrents to gallery images. Download prevention cannot be guaranteed for images delivered to a browser.
- Consider optional client proofing through password-protected galleries shared by private link so clients can select photos.
- Prepare GA4 and Meta Pixel integration for traffic tracking and future campaigns.
- Provide an easy-to-use CMS for gallery updates, blog publishing, and vacancy status changes. Blog publishing and vacancy controls also appear in the page requirements above.
- Serve the site over HTTPS and schedule daily or weekly automated backups.

## Repository layout

The source brief and redevelopment plan live in this checkout. Keep public assets under the selected stack's public directory and keep private files, form uploads, and gated pricing delivery outside the public site.

```text
shashi clicks/
  project.md                                  Redevelopment scope and implementation checklist
  comparison.md                               Competitor research and proposed additions
  client-references/
    Shashiclicks WEBSITE Re DEVELOPMENT.pdf    Source brief
  site/
    index.html                                Current landing page
    css/style.css                             Current site styles
    js/main.js                                Generated browser bundle
    img/                                      Image assets, including s/ and l/ WebP variants
    model/canon-at1.glb                        Current hero camera model
  src/
    main.js                                   Landing page and gallery interactions
    camera.js                                 Camera scene
    photos.js                                 Gallery metadata
    old/camera-drawn.js                        Earlier camera implementation
  package.json
  package-lock.json
  README.md
  vercel.json
```

Once the stack is selected, use its project conventions to place the following inside this repository.

| Area | Files or folders to add during implementation |
| --- | --- |
| Pages and routing | Page entries for the approved route inventory, shared layouts, navigation, footer, and service templates. |
| Shared frontend | Gallery and lightbox, before/after slider, process timeline, form and modal components, and social or communication widgets. |
| Content | Page copy and CMS schemas for services, galleries, workshops, reviews, awards, gear, legal pages, and career status. |
| Media | Approved public images, thumbnails, before/after pairs, and public video files or embed references. |
| Backend and admin | Form handlers, delivery integrations, secured uploads, authentication and admin permissions, and CMS configuration. Commit an environment-variable example with placeholders if needed. |
| Migration and launch | Legacy URL inventory, redirects, sitemap configuration, and launch verification notes. |

## Inputs and decisions before release

- Confirm production URLs for the seven pages and the preferred legal layout. Confirm the exact naming and deliverables of all three Grow With Me variants.
- Confirm the nine gear entries, image rights, lighting and studio models, Nikon listing and affiliate tracking before publication.
- Supply approved profiles, service copy and terms, studio details, public contact information, FAQs, workshop information, gear details, awards, review media, and legal copy. Provide approved photo and video assets, including a showreel or slider images, studio walkthrough, service videos, and paired editing samples.
- Confirm package descriptions and WhatsApp contact details. Confirm recipients for each form, the WhatsApp and email delivery accounts, and how submitted leads, portfolios, and resumes should be stored and retained.
- Confirm the publishing workflow and admin access, optional proofing scope, chatbot knowledge sources and lead handoff, and the accounts or identifiers for Instagram, Pinterest, Google Reviews, Maps, Google Search Console, GA4, and Meta Pixel. The studio already has hosting.
- Collect legacy URLs and verify their replacement destinations with the site owner before migration.

## Implementation and verification checklist

The [final publishing checklist](website-checklist.html) puts the client revisions in work order and keeps the earlier review checks as a reference. Start with Contact, branding and service order while collecting approved assets. The improved 28 mm, 50 mm and 70 mm simulation is ready for launch using the existing photo. Test the Maternity gallery before rolling out the remaining eight photo galleries and the Cinematography & Video Production portfolio. Resolve publishing access, Careers delivery and outstanding studio approvals before publishing.

### First draft verified locally

- [x] Build and open Home, Services, Awards, Gear, Blog, Careers and Contact, plus two session pages, two awards pages, one guide and four printable policy summaries.
- [x] Check shared navigation, footer destinations, local HTML references and both image sizes for the 71-photo wall.
- [x] Review Home, the studio clip, the seven-step process, the Services catalogue, four WhatsApp pricing links and the simulated before-and-after control. First 48 hours belongs under Newborn.
- [x] Review the certificate viewer, testimonials, Gear filters and close-ups, and the public guide reader.
- [x] Verify local application validation, retry and storage with synthetic files. Check enquiry review, edits and prepared email and WhatsApp text without sending.
- [x] Exercise desktop and phone layouts, scroll animations and reduced motion. Check horizontal overflow from 320 to 3440 px on the main pages.

### Client review and launch work

The [copy-ready studio handoff](client-handoff.md) lists media, approvals, operational choices and launch access. The gallery build reads [the photo catalogue](content/service-galleries.json). The Awards page accepts additional certificate links with a title in `data-enlarge`. Careers has a rotating five-reason draft for studio review.

The [maintainer content workflow](README.md#updating-approved-content) prepares service pages and gallery links, the film card and portfolio, Journal articles and cards, and updates to Gear and the focal-length comparison. The studio's approved material and self-service editing decisions are still part of the launch handoff.

- [x] Add Shashiclicks® to the shared navigation. Use the studio’s [published logo](https://shashiclicks.com/) as a local WebP on the Contact envelope seal. Verify the studio-tour link and the passport and visa photo notice.
- [x] Verify the opening service cards with keyboard and phone swipe. Maternity comes first, followed by Grow With Me and Newborn.
- [x] Prepare a [footer colour preview](footer-preview.html) with the current red and two muted alternatives.
- [ ] Record Neelam’s preferred footer colour and apply any approved change to the shared footer.

- [ ] Resolve retention wording. Approve policies, content, portfolio permissions, gear listings and affiliate tracking. Obtain final studio media and approved service before-and-after pairs.
- [ ] Agree on workshop placement and registration, any additional service media or FAQs, review feeds and social features. Confirm vacancy status and recipients.
- [ ] Set up secure editorial access, production application storage, screening and staff review. Verify production forms and agreed notifications.
- [ ] Complete agreed integrations and repeat accessibility, browser, device and performance checks with approved content.
- [ ] Verify metadata, redirects, sitemap, HTTPS, backups and approved analytics on the studio’s production site. Complete training and sign-off. Publish on the studio’s existing hosting and submit the sitemap.
