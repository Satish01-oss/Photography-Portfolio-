# Shashiclicks website redevelopment

> **Owner instruction · 15 December 2026** — Preserve the entire current landing page. Keep the header, 3D camera and shutter sequence, copy, photo wall, filters, lightbox, profiles, testimonial, contact area, links, styling, motion and responsive behaviour intact and in the same order. Only add sections the owner requests. Any change to an existing element requires explicit instructions from the owner. This takes precedence over the PDF and [competitor research](comparison.md).

**Status** — [Home](site/index.html) remains the public entry point and now includes the seven-item navigation, Studio, Our Process and the compact footer. The [interactive wireframe](wireframe.html) covers the remaining page plans. The [six-page source brief](docs/Shashiclicks%20WEBSITE%20Re%20DEVELOPMENT.pdf) records the original requirements.

## Current wireframe scope

The owner's latest seven-page grouping supersedes the earlier eight-page design proposal and the PDF's 29-page estimate. The 15 sections below remain a source inventory. The wireframe is separate from production. The owner approved the wireframe navbar, Studio, Our Process and the compact Home footer.

The transparent Home navbar follows the wireframe order. Services opens `/services/` directly on desktop and mobile. Home and Services share the Home contact footer. Awards, Gear, Blog and Careers show related content or contact options until their pages are ready. The green Discuss a date button opens the existing WhatsApp conversation.

| Public page | Flow in the prototype |
| --- | --- |
| [Home](wireframe.html#home) | Camera and wall → About us → Studio → Our Process → [compact animated footer](site/index.html#contact). Implemented locally. The footer targets half a screen with a gradient Shashiclicks wordmark at the bottom. Link the remaining pages and individual policies as they go live. |
| [Services](site/services/index.html) | Explore ten shoots on upright portrait ID cards. Open a card for session options and WhatsApp enquiries. Compare four illustrated packages, request pricing, drag a centre handle to preview a simulated colour grade and read Why us. The paired-film layout and pricing form remain in the [wireframe](wireframe.html#services). |
| [Awards](wireframe.html#awards) | Recognition → client testimonials |
| [Gear](wireframe.html#gear) | Filter equipment → affiliate disclosure and model links |
| [Blog](wireframe.html#blog) | Browse and read studio stories. Only the admin workflow includes publishing. |
| [Careers](wireframe.html#careers) | Choose a role → submit a résumé for a vacancy or future opening → team review and follow-up |
| [Contact](wireframe.html#contact) | Inquiry, studio directions and four legal documents. Default to inline documents with standalone page layouts available for review. |

The [admin preview](wireframe.html#admin) demonstrates publishing, hiring status, applicant review, legal presentation and gear link review. It uses temporary tab memory. A production system still requires authentication, storage, approved content and delivery services. The prototype's sample stories, pricing response, policy outlines and media slots are review content.

## Current project

Home serves from `site/index.html` and the single Services catalogue serves from `site/services/index.html`. Home includes an interactive 3D camera hero, a searchable and filterable photo wall with a lightbox, founder profiles, a testimonial, studio contact details, social links and WhatsApp booking. Photo metadata is in `src/photos.js`. The gallery uses small and large WebP variants with lazy loading for photos farther down the wall.

The frontend uses HTML, CSS and JavaScript. Home uses GSAP, Lenis and Three.js. esbuild produces Home and Services bundles in `site/js/`. Vercel is configured to build and serve `site/`. Local startup is documented in [README.md](README.md). The brief gives Next.js, React and WordPress with Elementor Pro as example technologies. Stack and CMS selection are open.

## Sitemap and page requirements

| Section | Changes requested in the brief |
| --- | --- |
| 1. Home | Keep the existing landing page. The PDF's proposed showreel or slider replacement is superseded. Its service overview, portfolio highlights, testimonial and award preview, Instagram feed and direct call to action are ideas to assess against existing content before requesting any additions. |
| 2. About Us | Tell the brand story and explain its vision and philosophy. Give Neelam and Shashi dedicated profiles covering each person's journey and role. |
| 3. Our Studio | Show shooting zones, sets, and backdrops through photos and a walkthrough video. Cover amenities including the makeup and changing room, newborn comfort zone, client lounge, and parking. Document studio safety and hygiene standards. The brief allows a single page for this section. |
| 4. Services | The owner chose a direct link and one catalogue in place of the brief’s dropdown and individual pages. Keep the proposed galleries, films, FAQs and terms in mind for future service details. |
| 5. Pricing & Packages | Cover Photography Only, Videography Only, Combo (Photo + Video), and Reel Add-ons. Gate all pricing links and package clicks with the lead form described below. |
| 6. Before / After | Provide a draggable comparison slider. Show RAW versus final and colour grading, photo manipulation and high-end retouching, and theme or backdrop transformations. Use the brief's [image comparison demo](https://twinkletheme.com/codecanyon/osteo-image-compare/?storefront=envato-elements) as an interaction reference. |
| 7. Our Process | Build a vertical or horizontal animated timeline for booking, pre-shoot consultation, shoot day, selection and editing, final delivery, and data retention and deletion. Include the detailed booking workflow below. |
| 8. Awards & Recognition | Showcase national and international awards, certificates, and media features. |
| 9. Testimonials | Use “Are we liked?” as the section heading or lead. Include written client reviews, client photo or video reviews, and a Google Reviews integration. |
| 10. Gear & Equipment | Showcase professional cameras, lenses, lighting, and studio equipment. |
| 11. Workshops | List upcoming and past photography workshops, show the curriculum, and include a registration form. |
| 12. Blog | Publish SEO-friendly articles, behind-the-scenes stories, and client shoot guides. Editors need an admin panel for publishing new posts. |
| 13. Career | List Photographer, Cinematographer, Photo Editor (single images and albums), and Video Editor (full videos, teasers, and highlights). An admin controls the vacancy status. When open, show the “Post Your Portfolio” application form. When closed, show “All packed right now, but please feel free to send your resume for future openings” and allow resume uploads. |
| 14. Contact Us | Show the studio address, embedded Google Maps, phone, email, and social links. Add a general inquiry form. |
| 15. Legal Pages | Link to Privacy Policy, Terms & Conditions, Warranty Policy, and Cookie Policy in the footer. Put the booking and data policies in the footer or terms section. |

### Service catalogue

| Group | Required coverage |
| --- | --- |
| 4A. Maternity / Pregnancy Shoot | Maternity and pregnancy photography. |
| 4B. Newborn & First 48 | Treat Newborn and First 48 as distinct offerings. The source references “SC 1”, but the corresponding note is missing from the six-page PDF. |
| 4C. Kids | Sibling, Cake Smash, and Family. |
| 4D. Grow With Me | Three variants covering newborn month 1 through month 12, maternity through the first birthday event, and maternity through months 1–12. |
| 4E. Personal Branding | Headshots, matrimony, fashion, and modelling. |
| 4F. E-Commerce & Product | Jewellery, food, handbags, and photography for Amazon or Flipkart. |
| 4G. Wedding & Pre-Wedding | Wedding and pre-wedding photography. |
| 4H. Events | Cradle, baby showers (God Bharai or Seemantham), Dhoti and Saari functions, first birthdays, and corporate events. |
| 4I. Interior & Architecture | Hotels, commercial properties, and residential properties including homes and villas. |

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

- **Pricing lead capture** — Open a popup requesting name, mobile number, and email when a visitor clicks any package or pricing link. On successful submission, immediately send the studio the lead on WhatsApp and by email, and unlock the pricing view or PDF download for the visitor.
- **Other lead forms** — Contact inquiries, workshop registrations, and career submissions also send immediate email and WhatsApp notifications. The career flow needs portfolio applications and resume uploads according to the vacancy status.
- **Navigation and design** — Use a direct Services link, responsive navigation and a shared footer with room for legal links.
- **Galleries** — Provide smooth scroll animation, hover effects, and a fast, full-screen lightbox. Verify desktop, touch, keyboard, and reduced-motion behaviour during implementation.
- **Social and communication** — Integrate the live Instagram post and Reel feed, add Pinterest Pin-it controls to gallery images and link the Pinterest profile, provide a floating direct WhatsApp chat button, and add an AI chatbot for basic FAQs and lead capture. Include Google Reviews on Testimonials and Google Maps on Contact.
- **SEO and migration** — Add page-specific metadata, image alt text, and appropriate schema markup. Inventory old website URLs and map each to its new destination with a permanent HTTP 301 redirect. Generate an XML sitemap and submit it in Google Search Console at launch.
- **Technology** — Select a stack that supports the multi-page site, editable content, media performance, secure forms and uploads, and the required integrations.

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
  docs/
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
| Backend and admin | Form handlers, delivery integrations, gated pricing access, secured uploads, authentication and admin permissions, and CMS configuration. Commit an environment-variable example with placeholders if needed. |
| Migration and launch | Legacy URL inventory, redirects, sitemap configuration, and launch verification notes. |

## Inputs and decisions before implementation

- Confirm production URLs for the seven pages and the preferred legal layout. Supply the missing SC 1 note or approve separate copy, media, and page treatment for Newborn and First 48. Confirm the exact naming and deliverables of all three Grow With Me variants.
- Confirm the nine gear entries and their affiliate destinations. Five model searches need verified individual product links.
- Supply approved profiles, service copy and terms, studio details, public contact information, FAQs, workshop information, gear details, awards, review media, and legal copy. Provide approved photo and video assets, including a showreel or slider images, studio walkthrough, service videos, and paired editing samples.
- Supply package details and the pricing PDF or pricing view content. Confirm recipients for each form, the WhatsApp and email delivery accounts, and how submitted leads, portfolios, and resumes should be stored and retained.
- Confirm the CMS and hosting setup, admin access, optional proofing scope, chatbot knowledge sources and lead handoff, and the accounts or identifiers for Instagram, Pinterest, Google Reviews, Maps, Google Search Console, GA4, and Meta Pixel.
- Collect legacy URLs and verify their replacement destinations with the site owner before migration.

## Implementation and verification checklist

- [ ] Approve the route inventory and page content. Build all 15 sections, the agreed detail pages, shared navigation, and legal footer.
- [x] Build the seven-step Home timeline and verify the illustrated sequence, step controls, desktop and mobile layouts, and reduced-motion fallback locally.
- [ ] Build the service template, portfolio galleries and comparison sliders. Verify mobile and desktop layouts, navigation, keyboard and touch interactions, and reduced-motion behaviour in a browser.
- [ ] Wire pricing, contact, workshop, and career forms. Verify submission validation, success and failure states, both notification channels, pricing unlock, and both career states including their uploads.
- [ ] Set up editable blog publishing and career status controls. Verify author and admin flows and approved gallery editing capabilities.
- [ ] Connect and verify Instagram, Pinterest, Google Reviews, Maps, floating WhatsApp, and the FAQ chatbot.
- [ ] Review performance with production media. Verify metadata, image alt text, structured data, every mapped 301 redirect, and the XML sitemap. Submit the sitemap in Google Search Console after launch.
- [ ] Verify the agreed recommendations, including analytics, backups, HTTPS, and private client proofing if included.
