# Shashiclicks competitor comparison

**Hyderabad and Secunderabad · 15 December 2026 · Eight studios**

**Owner decision** — Preserve the full [current landing page](site/index.html), including its order, design, copy, interactions and mobile behaviour. Only add explicitly requested sections. The PDF's proposed hero replacement is superseded. The ideas below are for review. See [project.md](project.md) for the standing instruction.

## What would help a family book?

Shashiclicks already answers “Do I like their work?” unusually well. A parent can search for a red gown or twins, open a photograph, explore related work and start a WhatsApp inquiry that names that photograph. The strongest opportunity is to answer the next two questions **“Which shoot fits us?”** and **“What happens once we book?”** [Current gallery and inquiry logic](src/main.js)

I would start with two short additions, a session guide and a booking walkthrough. Save a studio tour for when the team has photographs of the rooms parents will actually use. A second gallery, extra chat buttons and a new opening animation would duplicate work the current page already does.

## Side-by-side review

The sample concentrates on the maternity, newborn and family work featured on the current homepage. It includes homepages, individual service pages and pricing pages. Each link goes to the specific experience reviewed. Prices are examples displayed at review time. A studio hire package, a photo session and a year of shoots cover different deliverables.

| Studio and page | What a family can explore | Price and booking experience | Most useful lesson |
| --- | --- | --- | --- |
| [SriPhotography · packages](https://sriphotography.in/packages.html) | Jump straight to maternity, newborn or pre-birthday. Compare studio and home options, add-ons and album delivery. | Basic maternity lists ₹15,000 for three hours and 20 edits. A maternity plus newborn offer has its own WhatsApp link. | Show what changes between choices and keep the chosen session in the inquiry. |
| [DragonWorks · newborn](https://dragonworksphotography.com/newborn/) | Browse a photographic album, read about comfort and breaks, and check the space needed for a home shoot. | Studio packages start at ₹12,000. Home adds ₹5,000. The [booking page](https://dragonworksphotography.com/booking/) describes category, package, date, contact details and a 50% advance. | Explain the difference between asking for a date and securing it. |
| [Tiny Toddlers · pre-birthday and cake smash](https://www.tinytoddlersphotography.com/pricing/pre-birthday-and-cake-smash-photo-shoot-packages/) | A long guide combines themes, preparation tips, timing questions and a link to event coverage. | Visible tiers include ₹15,000, ₹18,000 and ₹23,000. Visitors can ask about dates over WhatsApp or [request a quote](https://www.tinytoddlersphotography.com/request-a-quote/). | Distinguish a portrait session before the birthday from coverage of the party itself. |
| [Cherish Pixel · home](https://cherishpixelstudio.com/) | Service links, costumes, studio and outdoor options, newborn care and a monthly plan. | Its FAQ lists candid sessions from ₹15,000 and ₹65,000 for months 1–12. The main booking button opens WhatsApp. | Give Grow With Me a concise explanation of which months and occasions it covers. |
| [The Kidz Foto Garage · home](https://thekidzfotogarage.com/) | The site advertises 35+ themes, separate image and video galleries, FAQs, facilities and testimonials. | Four- and six-hour packages list ₹15,000 and ₹18,000. Inclusions emphasize sets, props, dressing space and refreshments. A mobile call bar stays prominent. | Specify whether a package covers the set, the photographer, editing and final files. |
| [Lilliputs · home](https://lilliputsphotography.in/) | Photographer story, training, named newborn scenes, category filters, monthly milestones and reviews. | The opening choices take visitors to the gallery or the contact section on the same page. | Pair a session with a concrete example and a clear way to inquire. The existing Shashiclicks wall already supports discovery. |
| [Clear Clicks · first-year shoot](https://clearclicksstudio.com/first-year-baby-photoshoot/) | Theme gallery, family photos, turnaround, outfit and payment FAQs and a Google ratings section. | A ₹10,000 promotion combines baby and family photos. The baby portion specifies four themes, two to three hours, 20 edits and one week for editing. Phone booking repeats throughout. | Put duration, edited image count and delivery time together where parents compare options. |
| [Shooting Zone · baby and kids](https://shootingzonehyderabad.com/baby-kids-themed-photoshoots-in-hyderabad/) | Milestone and ceremony questions, including Annaprasana, plus outfit guidance, areas served and a map. | One theme in 60 minutes or two in 90 minutes. Visitors can share the child's age and preferred theme on WhatsApp for a price. | Explain the experience before asking for contact details. This fits the planned pricing form. |

## How the pages look on desktop and mobile

Browser observations at **1280 × 900** and **390 × 844** CSS pixels. The phone observations describe the first screen after resizing. They are useful for judging density and cropping. Device testing, full accessibility audits and speed measurements are outside this review.

| Page | Desktop composition | Phone behaviour and trade-off |
| --- | --- | --- |
| [SriPhotography](https://sriphotography.in/packages.html) | A cool grey page, slim gradient strip, rounded white navigation, black buttons and a separate white combo panel beside the introduction. | The panel stacks beneath the category links. A bottom WhatsApp and call bar keeps contact within reach but occupies space over the page. |
| [DragonWorks](https://dragonworksphotography.com/newborn/) | A cream background and burgundy controls frame an open, two-page album beneath the headline and starting price. | One portrait fills the album frame. Book and WhatsApp stay together at the bottom. This was the clearest adaptation of a two-image layout to a narrow screen. |
| [Tiny Toddlers](https://www.tinytoddlersphotography.com/pricing/pre-birthday-and-cake-smash-photo-shoot-packages/) | Centred script logo, widely spaced navigation, a fine uppercase serif title and a long article on white. | The title fills most of the first screen and breaks a place name across lines. A shorter visible heading would bring preparation advice into view sooner. |
| [Cherish Pixel](https://cherishpixelstudio.com/) | A pale, cloud-like photograph fills the opening screen. Red serif copy and a compact service list occupy the left side. | The crop puts text over the child's face. Keep essential text in its own space when a portrait has little empty background. |
| [Kidz Foto Garage](https://thekidzfotogarage.com/) | A navy contact strip and white menu sit above a large dark newborn photograph. A bold welcome block follows. | The photo scales to the screen width. A bright yellow call bar competes with the text below it. |
| [Lilliputs](https://lilliputsphotography.in/) | Soft peach, muted rose and green accents, a mixed italic serif headline and an asymmetric collage of newborn portraits. | The headline, actions and figures come first. A chat control overlaps the figures. The document measured 469 px across in a 390 px viewport during this check. |
| [Clear Clicks](https://clearclicksstudio.com/first-year-baby-photoshoot/) | Blue and red centred prices dominate a white offer panel, followed by a wide blue phone prompt. | The promotion wraps into many short lines before any theme examples appear. Useful as a checklist of inclusions, less useful for judging the photography quickly. |
| [Shooting Zone](https://shootingzonehyderabad.com/baby-kids-themed-photoshoots-in-hyderabad/) | White and vivid pink type over a darkened child portrait, two actions and a short review line. | The tighter crop places the face under the copy. The two actions still fit side by side, with another WhatsApp control at the lower edge. |

## How the sites are built

Six reviewed pages loaded WordPress assets or identified WordPress in their public markup — DragonWorks, Tiny Toddlers, Cherish Pixel, Kidz Foto Garage, Clear Clicks and Shooting Zone. SriPhotography uses links to HTML pages and in-page package anchors. Lilliputs uses section anchors for its gallery and contact actions. These observations establish public page patterns only. The CMS behind the latter two, private dashboards, lead delivery, backups and booking reliability remain unverified.

Three patterns matter for this repository.

1. **Direct links** work for visitors who know the session they want. SriPhotography links to a specific package section. Shashiclicks could use ordinary links from a future guide to approved service pages.
2. **A guided inquiry** is useful when parents are unsure. Shooting Zone asks about age and theme. Shashiclicks already carries a photo title into WhatsApp. A new session link could carry the session name in the same way.
3. **A calendar requires availability data.** DragonWorks describes blocked dates and subsequent confirmation. The current Shashiclicks process specifies a conversation, an agreed date and a deposit. A walkthrough can explain that process without promising live availability.

The current HTML, CSS and JavaScript can support the two proposed sections. The later CMS, protected pricing, uploads and notification work in the [redevelopment plan](project.md) requires separate decisions. No framework migration is needed for these two additions alone.

## Proposed additions, in priority order

### 1. Which session fits your family?

**Possible location** — After the complete photo wall and before the existing studio section. Keep the wall's scroll sequence and lightbox independent.

Use a short list of family situations with a session name, a one-line distinction and an action. For example, “Planning a first birthday?” could lead to two choices, a styled pre-birthday portrait session or photography at the event. “Following the first year?” could show the three Grow With Me paths with their start and end milestones. Give Newborn and First 48 distinct entries once the missing SC 1 details arrive.

Use existing photography sparingly. One image beside the list is enough. A parent should be able to choose a session without scrolling through another gallery. Show approved session details up front. If the pricing gate from the brief goes ahead, reserve the name, mobile and email form for pricing requests and preserve the session choice through submission.

### 2. From the first call to delivery

**Possible location** — After the existing founder profiles and testimonial, before Contact.

Use a short ordered sequence that parents can scan on a phone. Follow the studio's own [booking terms](project.md#booking-workflow-and-policies).

| Stage | What a parent needs to know |
| --- | --- |
| Plan | Discuss the shoot by phone, review packages and agree on a date. |
| Reserve | A 50% advance secures the slot. The team helps with themes, clothing and props. |
| Shoot | Arrive 15 minutes early. Sessions include a 30-minute buffer. The balance is due after the shoot. |
| Receive | Editing follows payment. Delivery follows the agreed timeline. Download and back up files within 30 days of delivery before deletion. |

### 3. Inside the studio, when photographs are ready

Use two or three real views of the space with captions explaining where to change, feed or settle a baby and how to find parking. Confirm the amenities and hygiene procedures before publishing. Link to the full tour when available. This would answer practical questions that the current photographer portraits leave open.

## Checks for any future addition

- Match the existing Ibarra Real Nova and Hanken Grotesk typography, colours and spacing. Scope new styles to the added section. Keep the camera and shutter as the primary motion moment.
- Keep key text clear of faces and available without hover. Allow keyboard navigation, visible focus and comfortable touch targets. For reduced motion, show the complete content immediately.
- Reserve space for images and lazy-load below-the-fold media. Check the new section at 320, 390, 768 and 1280 px for wrapping, overlap and horizontal overflow.
- Compare the original and updated landing page at desktop and phone widths. Verify the shutter, scrolling, search, filters, lightbox, related photos, previous and next controls, WhatsApp links and existing anchors still behave identically.
- Before adding more sections, ask a first-time visitor to find the right session, explain when their slot is confirmed and locate the delivery policy. Use the answers to decide whether further content is needed.

**Research limits** — This is a sample of direct local family photography competitors. The wider wedding, product, architecture and corporate markets need their own comparisons if those service pages proceed. Public pages, links and visible controls were inspected. No inquiries, bookings, messages or payments were submitted. Studio claims, promotions and review counts are self-reported. The priorities above are design judgments, with no competitor conversion data available.
