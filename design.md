# Shashiclicks website design

**Seven-page wireframe · 15 December 2026**\
Hyderabad photography studio · Design and development reference

> **Home is locked.** Preserve the entire existing page, including its header, links, copy, camera, shutter, scroll sequence, wall, filters, lightbox, founder portraits, testimonial, contact area and responsive behaviour. Only add sections the owner explicitly requests. Any edit to an existing element needs a separate instruction.

[Page map](#page-map) · [Page designs](#page-designs) · [Colour](#colour) · [Typography](#typography) · [Layout](#layout) · [Components](#components) · [Photography](#photography) · [Motion](#motion) · [Handoff](#handoff)

## The visual idea

The opening camera gives the studio a recognisable introduction. Once a visitor turns to a practical question, let the photographs and the answers take over. A family choosing a session should see the people in the frame, understand what the shoot involves and know what to ask Shashi and Neelam.

Use **cool daylight, generous margins and warm photographs**. Set the largest words in Ibarra Real Nova. Keep captions and decisions in Hanken Grotesk. Put text beside faces. Give a single picture room to breathe before showing a group. Use burgundy to mark the moment when looking turns into making contact.

| A close connection | A moment in motion | A sense of place |
| --- | --- | --- |
| ![Mother between two children in matching outfits](site/img/s/family_03.webp) | ![Two children on a bench reaching for bubbles](site/img/s/sibling_28.webp) | ![A couple framed by tall pink arches](site/img/s/pre_27.webp) |
| Keep all three faces together. Use this scale to introduce family sessions. | Leave space around the reaching arm and bubbles. Let the gesture lead the eye. | Preserve the architecture and the small figures. Use a wide image to change pace between close portraits. |

These are existing studio photographs and examples of framing. Each belongs to its own shoot. A published story should draw from one verified session.

**Reading the specification.** “Existing” describes the current site. The [interactive wireframe](wireframe.html) shows the latest proposed structure. Example headings and labels are working copy. The [project brief](project.md) supplies business requirements and the [comparison](comparison.md) explains the priority given to session choice, booking clarity and studio facilities.

## Page map

Use the [seven-page map](project.md#current-wireframe-scope) for navigation and the [wireframe](wireframe.html) for the latest layouts. The site map and device controls belong to the review interface. The separate admin preview is outside the seven public pages.

Home places the studio tour directly before Our process and the compact burgundy footer. The Services comparison adapts the photo divider from `before after.html` and the paired film panels from `BeforeAndAfter.html`. A shared timeline controls preview playback. Fine pointers get a responsive burgundy cursor on links, with native controls on forms, touch devices and reduced motion. Use a centred maximum content width of 1560 px on ultrawide screens.

The implemented [Home studio](site/index.html#studio-tour) pairs a 3:2 portrait with a 16:9 film on a sky-blue background. The images rise and unmask in sequence, stacking through 820 px. The film mounts after activation and closes back to its poster.

[Our Process](site/index.html#process) uses an ink background with a brass progress line and numbered markers. At 900 × 660 px and above, a sticky left column holds the heading, one illustrated scene, the date inquiry and two 46 px step buttons. Scrolling and the buttons move through the same seven steps. Smaller windows show the artwork with each step, above its text through 700 px. Without JavaScript or with reduced motion the entire illustrated list is visible immediately.

The [artwork](site/img/process.svg) combines burgundy, cream and brass objects with portfolio prints in a 520 × 320 viewBox. The handset rings, prints fan out, the clock advances, swatches open, a portrait emerges from the camera, exposure changes and a download lands beside the 30-day reminder. Keep the numbers, terms and deadlines in HTML.

### Earlier eight-page concept

The following table, navigation notes and page studies preserve the original design exploration. Use their visual and component guidance within the current seven-page grouping. The [design guide](design.html) still illustrates the earlier Sessions example.

| Page | Proposed address | Visitor question | Main action |
| --- | --- | --- | --- |
| 1. Home | `/` | Do I like their work? | See the photos |
| 2. Sessions | `/sessions/` | Which shoot suits us? | Explore a session |
| 3. Stories | `/stories/` | What does one whole shoot look like? | Ask for a shoot like this |
| 4. Studio | `/studio/` | Who will photograph us and where? | Get directions |
| 5. Process | `/process/` | What happens after we call? | Discuss a date |
| 6. Packages | `/packages/` | What will we receive and what will it cost? | View prices |
| 7. Journal | `/journal/` | How should we prepare or learn more? | Read a guide or register |
| 8. Contact | `/contact/` | How can we reach the team? | Book on WhatsApp or send an inquiry |

**Where the rest of the brief lives.** Studio includes About, the two profiles, facilities, gear, awards and reviews. Stories includes Before / After. Journal includes the blog and workshops. Careers has a dedicated page. Contact holds four individually linked policy sections. Admin controls and optional private proofing are separate from the public browsing experience. If seven pages are preferred, place Process above the package overview and retain links to each booking step.

### Navigation and entry points

- **Home today.** The transparent header overlays the page, with a blurred backdrop after scrolling. Shashiclicks® sits at left, followed by Home, Services, Awards, Gear, Blog, Careers and Contact. The outlined Book a shoot button opens WhatsApp. Home and the wordmark return to the top. Home’s Contact link reaches the footer, with a Contact us link to the full page. Inner headers link directly to Contact. Mark the current page with a persistent underline and `aria-current="page"`.
- **Services navigation.** Services links directly to the top of the catalogue page on desktop and inside Menu. Awards opens the recognition page. Gear opens the equipment page. Blog opens The Journal. Careers opens directly on inner pages. The Home Careers menu offers the application and studio email.
- **Compact layout.** Through 1100 px, keep the wordmark, Menu and booking action visible. The pale list drops below the header. The toggle changes to Close and each topic expands inline. Escape closes the innermost disclosure and restores focus. Tapping outside, following a link or crossing the breakpoint closes the menu.
- **Inner pages.** Reuse the same navigation order, active underline, compact layout and booking action. Link the wordmark to `/` and use the selected session in WhatsApp when known.
- **Inner footers.** Close each page with one relevant next step and a compact burgundy footer. Include studio contact details, social links, Careers and individual Privacy, Terms, Warranty and Cookies links. Use the existing legal credit wherever the adapted camera model appears.

### Three example journeys

1. A parent opens `/services/#newborn`, sees the first 48 hours option and asks about timing and pricing on WhatsApp.
2. A family follows `/stories/#family`, opens a complete shoot and uses WhatsApp with the story title already filled in. Back returns to the same filter, image and scroll position.
3. A workshop visitor follows `/journal/#workshops`, checks the date and curriculum, registers and sees confirmation on the page. A closed workshop stays readable as an archive.

## Page designs

All layouts below the Home entry are proposed. The sequences describe the order visitors read the page. The mobile layout follows that same order.

### 1. Home · The camera and the wall

**Existing composition.** The brand and navigation sit on the sky field. “They grow up. Photos don’t.” frames the Canon camera on wide screens and stacks above it on upright screens. The brass shutter and “See the photos” lead into a photographic sequence. The camera opens, the viewpoint moves through the lens and the photographs settle into the wall.

The wall pairs search with category filters and a masonry gallery. The studio statement leads to Neelam’s wide portrait and Shashi’s lower portrait, a right-aligned client quotation, Studio and Our Process. The original photo dialog offers related images and a WhatsApp request tied to the photo title.

**[Home footer](site/index.html#contact).** Aim for half the viewport with a minimum height of `min(50svh, 680px)`. Let the content expand when needed. On burgundy, group the booking invitation, Explore links, studio address and contact details in four columns. Through 880 px, put booking and navigation above two columns of details. Place the copyright, model credit and Back to top above a large Hanken Grotesk 800 wordmark. It fades from cream through rose into burgundy. The wordmark is decorative branding and all contact information remains in plain text. Compare the current red with two muted burgundies in the [footer colour preview](footer-preview.html).

**Preservation check.** Keep the same order, anchor targets, timing, image crops, mobile controls and existing reduced-motion path. Keep all inner-page heading, form and motion rules scoped to those pages.

### 2. Sessions · Choosing the shoot

**[Services](site/services/index.html)** uses a full-height sky gradient and four loose prints around the centred Ibarra Real Nova title. Burgundy highlights the italic ampersand. Stagger the prints, reveal the title and use light pointer parallax for a mouse. On phones arrange prints above and below the text.

**Directory.** Use portrait ID cards up to 428 px wide with a punched slot, Shashiclicks wordmark, service number, photograph and short description. Keep every card upright and align the top and bottom edges. Keep the centre card at full opacity and fade cards progressively farther from the centre. Advance the row right to left every 4.6 seconds while visible and let it follow the pointer during a drag. Provide pause, previous, next, keyboard and swipe controls. Reduced motion starts paused with instant card changes. Keep all nine summaries and WhatsApp links readable without scripts.

**Packages and editing.** Four coloured cards use the studio’s photographs as prints, film strips, a combination of both, and a phone preview. Keep WhatsApp pricing buttons aligned. On the comparison image, place a white handle at 50% with burgundy arrows. Drag, tap or use the keyboard to change the split. Hover leaves it in place. Keep the simulated before label and a visible focus outline. Follow with three numbered reasons to book and the shared Home footer.

**Hero to catalogue.** As the hero scrolls away, gather the four prints into a row on wide screens or a two-by-two group on phones. Pivot them into the matching empty frames for Wedding, Newborn, Maternity and Kids & family. All photos settle together. Start carousel playback after landing. Use natural scrolling and show the filled cards immediately for reduced motion.

**Scroll entrances.** Reveal section headings with a rising mask. Stagger package cards that enter together and follow with their artwork. Use a short rise for the comparison and Why us benefits, and move the two studio prints in from opposite sides. Play these entrances once when the content reaches the viewport.

| Group | Entries and distinctions |
| --- | --- |
| Family | Maternity / Pregnancy, Newborn (including the first 48 hours), Kids including siblings, cake smash and family, and Grow With Me. |
| Celebrations | Wedding and Pre-Wedding, plus Events covering cradle ceremonies, baby showers, God Bharai, Seemantham, Dhoti and Saari functions, first birthdays and corporate events. Show the difference between a birthday portrait and event coverage. |
| Professional | Personal Branding for headshots, matrimony, fashion and modelling. E-Commerce & Product for jewellery, food, handbags and marketplaces. Interior & Architecture for hotels, commercial spaces, homes and villas. |

**Session detail.** Clicking a card or its View details button opens a dialog with a portfolio photo, session options, enquiry guidance and a service-specific WhatsApp link. Use side-by-side columns on desktop and a scrollable stack on phones. The Close button and Escape return focus to the selected card. Existing links such as `/services/#maternity` select the corresponding card. The earlier `/services/#first-48` link selects Newborn.

### 3. Stories · One shoot at a time

**Opening.** Give one landscape image eight columns, with a four-column title, session type, short caption and “Open this story” beside it. Place a short index of other shoots below. Each entry is a photograph and caption with a clear link. On mobile let the image lead, followed immediately by the caption and action.

**Story sequence.** Open on a wide scene, move closer with two portraits, pause for a detail and close on a relationship or gesture. Use the available material to set the length. Place an attributed quotation in the space between groups only when it belongs to the same family. Keep the home wall as the place to search across individual photographs.

**Editing showcase.** Show one aligned before/after pair at a time with a labelled selector for colour grading, retouching, or backdrop transformation. Keep the crop and scale identical. Pin “Before” and “After” to opposite edges on opaque backgrounds. Start at 50%. Provide a keyboard range control and separate buttons to see either image in full. On mobile put the slider below the photograph to preserve vertical scrolling.

**Exit.** “Ask for a shoot like this” includes the story title and service. Offer the next story as a secondary text link. Show Pinterest sharing only on approved public images.

### 4. Studio · The people and the rooms

**Opening.** Lead with a real photograph of the studio in use beside “Meet Shashi and Neelam”. Use the existing founder layout as the visual reference. Give each photographer a linked profile section with their role, journey and way of working. Preserve the wide 3:2 and vertical 4:5 relationship.

**Walkthrough.** Follow a visitor’s route from arrival to the lounge, changing area, newborn comfort area and sets. Pair a wide walkthrough film with captioned stills. Associate each photograph with a practical detail such as access, seating or preparation. Confirm parking, hygiene and room availability with the team.

**Trust.** Pair a short equipment note with work made using that setup. List verified awards by year, issuing organisation and work. Use “Are we liked?” for client quotations, optional video reviews and Google Reviews with source links. End with opening hours and a link to `/contact/#directions`. On mobile stack each caption with its own image and put the directions link near the first address.

### 5. Process · From the first call to delivery

**Opening.** Use a small photograph of the team working and the heading “What happens after you call?” On wide screens keep a narrow chapter list at left while the steps run down the right. Use a thin rule and a filled current marker. On phones use one ordered list with visible step titles. Every step can be read without playing an animation.

| Step | Information visible in the step |
| --- | --- |
| Talk | Discuss the vision, preferred date and requirements by phone. |
| Choose | Review the portfolio and standard or tailored packages. |
| Reserve | Agree on the slot and pay a **50% advance** to confirm. Each session includes a **30-minute buffer**. |
| Prepare | Settle the theme, clothing and props. Arrive **15 minutes early**. |
| Shoot | Pay the remaining **50%** when the session ends. |
| Select and edit | Explain selection, editing after payment and the agreed delivery timeline. |
| Download | Back up final files within **30 days of delivery**. Explain permanent deletion after that period and link to the full terms. |

**Exit.** Keep the retention message visible in ordinary text before “Discuss a date”. Use the [studio workflow](project.md#booking-workflow-and-policies) for final wording. A contact request and a confirmed reservation have distinct success messages.

### 6. Packages · Comparing deliverables

**Opening.** Let the visitor choose a session, then compare Photography, Videography, Photo + Video and Reel add-ons. Put the selector under a short title. Use a restrained ruled comparison with aligned labels for duration, setups, edited files, films, album, turnaround and extras. Use studio-approved data. Only show package types that apply to the selected shoot.

**Pricing access.** The page provides a public overview of service differences. Any package selection or pricing request opens the same labelled form for name, mobile and email. A direct link to a specific package opens that form with its context. Explain what the visitor will receive before asking for details. Preserve the selection through validation, submission and retry.

**After submission.** Show the chosen pricing view or an authorised PDF link once the server accepts the lead. The brief calls for immediate WhatsApp and email notifications to the studio. Keep the visitor’s success state separate from notification retries. Display rupee amounts with Indian grouping and aligned numerals. Never use competitor prices as Shashiclicks offers.

**Mobile.** Show one package at a time with the same sequence of labels and an obvious way to switch. Preserve the selected session across switches. Keep price, primary action and inclusions in the same reading order.

### 7. Journal · Guides and workshops

**Opening.** A featured photograph occupies seven columns and a practical headline occupies five. Use “Preparing for your first family shoot” as a sample title. Below, provide three filters for Guides, Behind the scenes and Workshops. A simple list pairs each title with a thumbnail, category and date.

**Reading.** Open a linked article in the same page with a 60–68 character text measure. Let selected photographs break out to the wider grid. Keep captions beneath their images. End with the relevant session link and a return to the filtered list. On phones use one column and retain the reader’s position when returning.

**Workshops.** Put upcoming dates before past events. Show the audience, location, schedule, curriculum, instructor and registration status together. Active entries open a registration form. Closed entries explain the status and keep the curriculum available. Give each published article and workshop a stable link. Link to Instagram for recent work if the live feed is unavailable.

### 8. Contact · Reach the team

**Opening.** Pair the sky surface and Ibarra Real Nova headline with a burgundy paper envelope, gold seal with the studio’s registered logo and two studio photographs. At 560 px high and above, ScrollTrigger moves the pocket down as a print lifts and rotates into the cream enquiry form. A burgundy wash fills the background. Keep the sequence reversible. On mobile, stack the envelope below the title and place contact options above the form. Short screens and reduced motion keep the sections in normal flow.

**Enquiry.** Collect name, mobile number, email, session and message. Show errors at the fields, allow editing, and let the visitor choose WhatsApp or email after review. The app handles the final send. The session query accepts Services card IDs.

**Visit.** Use the existing published address and contact details from [Home](site/index.html). Provide a readable address, copy action and “Get directions” before the optional embedded map. Keep a plain map link available if the embed fails.

**Policies.** Place these after the main inquiry and directions. Link `/contact/#privacy`, `#terms`, `#warranty` and `#cookies` to independently expandable, printable sections. A direct link opens the requested text and focuses its heading. Pair each summary with the full published document on demand, a direct source link and a printable standalone summary generated by [policy sync](src/sync-legal.mjs).

## Colour

### Existing palette

Use the [landing stylesheet](site/css/style.css) as the reference for names and values. The first eight entries are existing CSS variables. The remaining colours are existing literal values given descriptive labels here.

| Token or role | Value | Application |
| --- | --- | --- |
| `--pale` | `#F2F5F6` | Default page background, space around photographs, flash |
| `--sky` | `#C3D2DB` | Camera field and occasional quiet introduction on an inner page |
| `--ink` | `#0B1014` | Iris, image backing, deepest transition surface |
| `--text` | `#17222A` | Headings, body text, solid buttons, selected filters |
| `--soft` | `#43545F` | Captions, metadata, supporting copy, search icon |
| `--red` | `#8A1025` | Burgundy contact field, hover, focus, selection and form errors |
| `--brass` | `#B98636` | Centre tone of the physical shutter control |
| `--line` | `#17222A2E` | Hairline separators at about 18% opacity |
| White | `#FFFFFF` | Dialog surfaces, reverse text, contact actions |
| Field / hover | `#DFE7EB` / `#CAD7DE` | Search and filter backgrounds / hovered filters |
| Icon hover | `#E6ECEF` | Circular control feedback |
| Reverse secondary | `#F2CDD3` | Small legal copy on burgundy |
| Header / overlay | `#F2F5F6F5` / `#0B1014D9` | Solid navigation wash / dialog backdrop |
| Image caption | `#0000` to `#0B1014C9` | Lower-edge fade on wall photographs |

**Home finishes.** The camera sits over `radial-gradient(120% 90% at 50% 28%, #DDE7EC 0, #C3D2DB 52%, #A5B9C6 100%)`. The shutter uses `radial-gradient(circle at 38% 30%, #E7C88F, #B98636 55%, #7F5A1E)` with a pale ring and pressed shadow. These finishes belong to the camera scene. Use flat surfaces for the inner pages.

### Colour pairings for new work

Contrast ratios below are calculated from the solid sRGB values, rounded to two decimals. Check photographs, gradients and translucent layers in their rendered context.

| Foreground | Background | Contrast | Typical use |
| --- | --- | --- | --- |
| Text | Pale | 14.76:1 | Main reading |
| Text | Sky | 10.44:1 | Intro heading |
| Soft | Pale | 7.17:1 | Caption |
| Soft | Field | 6.28:1 | Field hint |
| Burgundy | Pale | 8.79:1 | Underlined link, error |
| White | Text | 16.17:1 | Primary action |
| White | Burgundy | 9.63:1 | Contact heading |
| Reverse secondary | Burgundy | 6.62:1 | Footer detail |

Brass on pale measures 2.94:1. Keep it decorative. Use soft outlines for necessary field boundaries and reserve the low-contrast line for decorative separators. Pair every status with words. A successful form can use a check and dark text on sky. An error uses a burgundy message and field outline on pale. Give important information over a photograph a solid backing.

## Typography

The current [font request](site/index.html) loads **Ibarra Real Nova** at 400 and 500, plus **Hanken Grotesk** at 400, 500, 600 and 800 with swap behaviour. Use `"Ibarra Real Nova", Georgia, serif` for editorial text and `"Hanken Grotesk", system-ui, sans-serif` for interface text. Set serif display text at 400 with `-0.02em` tracking and balanced wrapping. The 500 serif weight is available for deliberate emphasis. Keep names, controls and paragraphs in the sans family.

### Existing styles

| Role | Family / weight | Size | Line height and details |
| --- | --- | --- | --- |
| Camera headline | Ibarra 400 | `min(6.7vw, 12.6svh)` | 0.94, split to either side |
| Upright camera headline | Ibarra 400 | `min(13.4vw, 8svh)` | 0.94, stacked above camera |
| Short upright headline | Ibarra 400 | `min(12vw, 6.6svh)` | At heights up to 700 px in upright layout |
| Story lines | Ibarra 400 | `clamp(1.9rem, 3.7vw, 3.6rem)` | 1.08 |
| The wall | Ibarra 400 | `clamp(2.6rem, 5vw, 4.6rem)` | 1 |
| Studio statement | Ibarra 400 | `clamp(2.2rem, 5.5vw, 5.4rem)` | 1.04, maximum 17em |
| Testimonial | Ibarra 400 | `clamp(1.7rem, 3.3vw, 3rem)` | 1.15, block up to 54rem |
| Footer invitation | Ibarra 400 | `clamp(2rem, 2.8vw, 3rem)` | 1.05, 1.3–1.8rem on phones through 540 px |
| Photo dialog title | Ibarra 400 | `2.2rem` | 1.08 |
| Wordmark | Hanken 800 | `1.25rem` | Tracking `-0.03em`, exact casing “Shashiclicks” |
| Profile name / H3 | Hanken 600 | `1.15rem` | 1.3 |
| Body and captions | Hanken 400 | `1.0625rem` | 1.55, captions use soft |
| Navigation / filter | Hanken 500 | Inherited `1.0625rem` | 1.55 |
| Button | Hanken 600 | `1rem` | Centre in the control |
| Legal | Hanken 400 | `0.9rem` | 1.55 |

### Proposed inner-page styles

Use the studio statement for an editorial H1, the wall heading for major H2s and the dialog title for a service subheading. On dense pages such as Packages, use the wall scale for the H1 and the smaller dialog scale for H2s. Preserve the semantic heading order regardless of size.

| Style | 390 px | 1024 px | 1440 px | Rule |
| --- | ---: | ---: | ---: | --- |
| Editorial H1 | 35.2 px | 56.3 px | 79.2 px | Statement scale |
| Major H2 | 27.2 px | 51.2 px | 72 px | Detail scale through 820 px, then wall scale on editorial pages |
| Detail heading | 27.2 px | 32.8 px | 35.2 px | `clamp(1.7rem, 3.2vw, 2.2rem)` at 1.1 |
| Body | 17 px | 17 px | 17 px | 1.55, up to 68ch |
| Form label | 16 px | 16 px | 16 px | Hanken 600 at 1.4 |
| Metadata | 14.4 px | 14.4 px | 14.4 px | Legal scale on light backgrounds in soft |

These are reference sizes at a 16 px root. On editorial pages below 821 px use the detail scale for H2s so the page title leads. Allow headings to wrap at word boundaries. Use sentence case, keep short names intact, and avoid manual line breaks outside the existing hero. Use tabular numerals for aligned package amounts and dates.

## Layout

### Existing measurements

- **Outer margin** uses `clamp(16px, 3vw, 44px)`. It measures 16 px at 390, 30.72 px at 1024 and 43.2 px at 1440. The largest images can come right to this margin.
- **Header** uses a centred 1560 px maximum width, 16 px vertical padding and `clamp(16px, 2.1vw, 32px)` between links. Through 1100 px, show Menu with 12 px vertical padding. Short landscape screens use 10 px. Keep 44 px targets and remove menu motion for reduced motion.
- **Wall** begins with 104 px top padding, or 84 px through 820 px. The heading sits beside a search field up to 420 px wide. The header group ends 26 px above the images.
- **Gallery columns** use the measured inner grid width. Below 560 px use two columns, 560–899 use three, 900–1239 use four and 1240 or more use five. Each next image fills the shortest column. Gaps follow viewport width, 10 px through 820 and 18 px above.
- **Portrait pair** uses `7fr 4fr` with `clamp(20px, 5vw, 90px)` between portraits. Shashi’s image starts 26% lower relative to its column width. On mobile the portraits stack with a 56 px gap and an 18% left inset on the second.
- **Breathing room** comes from the studio block’s `clamp(90px, 15vh, 180px)` top and bottom padding. Founder captions start 18 px below the image and measure up to 25em. The contact information moves from four columns to two at 1100 px and one at 820 px.

### Proposed grid for inner pages

| Viewport | Grid | Gaps | Composition |
| --- | --- | --- | --- |
| Through 820 px | 4 columns | 10 px | Single reading column, optional two-up thumbnails |
| 821–1100 px | 8 columns | 18 px | 3 + 5 split or a stacked introduction when text is long |
| 1101 px and wider | 12 columns | 18 px | 5 + 7 introduction, 8 + 4 story, 3 + 9 process |
| Above 1680 px | Same 12 columns | 18 px | Centre a 1600 px maximum inner grid. Full-width colour fields continue to the edges. |

Use the Home margin at every width. Reserve 104 px above the first inner heading and 84 px on small screens. Use `scroll-margin-top` of at least the visible header height plus 16 px on section targets. A fixed header must leave focused controls visible.

| Relationship | Suggested spacing |
| --- | --- |
| Name to role, field to hint | 4–8 px |
| Icon to text, related controls | 8–12 px |
| Image to caption, label group to next control | 16–18 px |
| Paragraph to action, neighbouring fields | 24 px |
| Heading to list, diagram to explanation | 32 px |
| Related image groups | 48–56 px |
| New chapter | `clamp(64px, 9vw, 144px)` |

Use the photographs, alignment and changes in spacing to group content. Keep article and studio images square-cornered. Use rounded corners only for interactive tiles, controls and dialogs. Reserve visible depth for the physical shutter and overlays.

## Components

### Controls and feedback

| Component | Resting appearance | Interaction and state |
| --- | --- | --- |
| Primary button | Text-colour fill, white label, 48 px minimum height, 24 px side padding, 6 px corners | Burgundy hover, 0.97 pressed scale |
| Outline button | 1.5 px inset current-colour line, 44 px minimum height, 18 px sides, 6 px corners | Text-colour fill and white label on light backgrounds |
| Reverse button | White fill, burgundy label | Sky fill and dark label on hover |
| Inline link | Underline in body copy, matching text colour | Visible focus and underline on active navigation |
| Filter | Field background, 44 px minimum height, 17 px sides, 6 px corners, 8 px gap | Hover colour, then dark selected state with white text and `aria-pressed` |
| Icon control | 44 × 44 px circle, 22 px line icon, 2 px stroke, rounded ends | Pale hover disc, descriptive accessible name |
| Search | 48 px high, 6 px corners, 20 px magnifier, 46 px left inset | Visible label or accessible name, clear query, recoverable empty state |
| Disclosure | Thin rule, generous text row, single directional chevron | Toggle with Enter or Space, expose `aria-expanded` and link to its panel |

**Focus.** Use a 2 px burgundy outline with 3 px offset on light surfaces, white on burgundy or ink. Match the wall’s 3 px focus outline on interactive photography. Place a solid backing behind controls over varied imagery. Ensure the full target remains available with a keyboard, touch and zoom.

**Writing.** Speak as Shashi and Neelam in plain, specific language. Use “Check available dates”, “View maternity prices” or “Get directions” when those describe the result. Use “Send inquiry” for a form that requests a conversation. Reserve booking confirmation wording for a confirmed booking. Retain the existing Home copy verbatim.

### Gallery and image viewer

**Service galleries** use an ink-coloured viewer with the image centred above the caption and two actions, **Copy photo link** and **Ask on WhatsApp**. Keep previous, count, next and close controls above the image. Allow horizontal swipes within the selected filter and retain vertical scrolling and pinch zoom. Keep the thumbnail visible during loading or a retry. The following wall and side-panel layout belongs to Home.

Keep image proportions from [the photo catalogue](src/photos.js). Small WebP files come from `site/img/s/`, large files from `site/img/l/`. Each photo record supplies its file stem, category, title, ratio and placeholder colour. Let the small image remain visible while the large version decodes. Use a readable caption alongside a photo when touch users need the information.

- **Tiles.** Use 12 px corners on desktop and 10 px through 820 px. On hover the image scales to 1.045 inside its frame. The image title appears over a lower gradient. Provide equivalent keyboard access.
- **Desktop viewer.** Use a white 18 px radius panel over the ink backdrop, with 24 px outside padding. The image fits within `min(84vh, 820px)` in height. The side panel is 370 px wide, or 300 px from 821–1100 px. Include the title, category, photo-specific inquiry and up to six related thumbnails.
- **Phone viewer.** Use an edge-to-edge single column with the image contained within 68svh, followed by details. Keep previous, next and close controls reachable above the safe area. Reserve bottom padding for those controls.
- **Behaviour.** Keep focus inside the dialog. Support Escape, previous and next buttons, and arrow keys. Preserve the current results and restore focus to the originating tile. Pause background scrolling while open. If the large file fails, keep the preview with a retry action.
- **Empty results.** Retain the search query, state that nothing matched and offer “Show all photos”. When a category contains no approved work, omit it from public filters.

### Forms, dialogs and external services

Use a single column with visible labels, 48 px minimum input height, 6 px corners, 14–16 px horizontal padding, 16 px minimum input text and a soft boundary. Give message fields at least four lines. Mark optional fields in words. Use name, telephone and email autocomplete and allow international number entry.

Pricing and registration dialogs use a white panel up to 480 px wide with 24–32 px padding, an Ibarra heading, a visible close button and the selected service or workshop. On small screens they can fill the viewport. Keep the fields scrollable above the keyboard, preserve entered values after errors and return focus to the trigger on close.

| State | What the visitor sees |
| --- | --- |
| Ready | Which session or workshop is selected, what happens on submission and a privacy link |
| Invalid | A specific correction next to each field, linked to the input. Focus the first error. |
| Sending | Stable button width, “Sending…” status announced politely, repeat submission disabled |
| Accepted | A clear result and next step, including the requested price view where applicable |
| Failed | Keep entered values. Offer retry and direct WhatsApp or email contact. |
| Upload | Filename, progress, replace or remove, and a clear reason if rejected |
| Offline or embed unavailable | A normal link to the relevant video, map, review source or social profile |

For the future floating WhatsApp and FAQ chatbot on inner pages, use one compact contact area. Prioritise direct WhatsApp and keep the FAQ assistant secondary. Collapse it around dialogs, forms and fixed navigation. State clearly when an automated reply hands off to the studio. Keep Instagram, Maps, Reviews and video frames dimensioned before loading. If a service is unavailable, the surrounding page should still work.

## Photography

**Selection.** Build the edit around a gesture, an expression or a relationship. Alternate wider views with details to show scale. Preserve skin tones, the photographer’s grading and approved marks. Use the existing images as the colour source for the work itself. Reserve the shared brand palette for the interface.

| Use | Frame and crop |
| --- | --- |
| Scene setter | 3:2 or original landscape. Preserve room around faces and hands. |
| Portrait | 4:5 or native vertical. Check eyes, hands, clothing and existing marks at both crops. |
| Masonry and full viewer | Original ratio. Contain the complete image in the viewer. |
| Editing comparison | Same dimensions and fixed focal point on both sides. |
| Film | Original orientation, 16:9 for landscape tours and 9:16 for vertical clips. Use a real poster frame, captions and playback controls. |

Use descriptive alternative text for meaningful images and empty alt text for decorative repeats. Write captions that add the occasion or story. Check permission for publication and sharing, particularly for children and editing examples. Keep private selections separate from public pages and social controls.

**Loading.** Reserve intrinsic dimensions. Select responsive WebP sizes for the rendered width. Prioritise the first visible photograph, lazy-load later groups and fetch full-resolution display files on demand. Keep the camera model and its rendering work on Home. Load embedded players after interaction where possible.

## Motion

The camera is the longest sequence in the site. An inner page should let a visitor read its first heading and use its first action immediately. Borrow the easing and the way photographs come into view from [the landing interactions](src/main.js).

| Moment | Existing reference | Proposed use on inner pages |
| --- | --- | --- |
| Arrival | Nine-blade iris, masked headline and emerging photographs | A single 450–600 ms image reveal with `power3.out`. Text is readable from the start. |
| Hover / press | Button 250 ms, chip 200 ms, nav underline 350 ms | Retain these timings and the restrained pressed scale |
| Photo hover | 900 ms, `cubic-bezier(.2,.8,.2,1)`, caption 300 ms | Fine pointers only, clip the enlargement inside the frame |
| Filtering | Exit 300 ms, reposition 750 ms `power3.inOut` | Reuse on photographic grids. Update plain lists immediately. |
| Viewer | Open 600 ms `expo.out`, side content 500 ms, 50 ms stagger | Expand from the selected image. Swap using a 150 ms fade out and 350 ms fade in. |
| Studio | Circular portrait reveal and subtle vertical movement | One optional mask on the tour photograph. Keep captions stationary. |
| Process | [Home scene transitions](src/process.js) | Crossfade the outgoing scene over 230 ms and introduce the next over 480 ms. Let the individual objects settle within 1.4 s. Keep all text readable throughout and allow scrolling in either direction. |
| Contact | Four groups rise 18 px over 700 ms, staggered by 80 ms. The gradient wordmark rises over 1 s. | Keep the footer visible without motion and preserve the credit links. |

**Reduced motion on new pages.** Render final positions immediately. Skip smooth scrolling, parallax, masked entrances, animated grid movement and scale changes. Show selection, focus and current-step feedback instantly. Support changes to the system setting during a visit. Keep every section visible if JavaScript or a motion library fails.

## Handoff

### Design file organisation

| Sheet | Include |
| --- | --- |
| Foundations | Colour tokens and pairings, type styles, grid examples, spacing, icon strokes and approved crops |
| Components | Header, compact menu, disclosure, filters, photo tile, viewer, comparison, timeline, form controls, dialogs and footer with all states |
| Home reference | Read-only reference frames for camera, wall, open photo, founders and contact, in desktop and phone layouts |
| Seven inner pages | A wide and narrow frame for each page, plus the intermediate layout where columns or navigation change |
| Journeys | Session to pricing, story to inquiry, workshop registration, career upload and policy deep link |
| Content and exceptions | Long titles, missing photos, no results, unavailable embeds, validation, loading, error and success states |

### Before implementation

- Confirm the seven public routes, the implementation scope for Home and the legal presentation choice. Map legacy links to the relevant page or section. Keep stable IDs when display titles change.
- Collect same-session story sets, paired editing originals, studio photographs, walkthroughs, workshop dates, confirmed package details, review permissions and final policy text. The [project plan](project.md) tracks business inputs and integrations.
- Give each public page a unique title, useful description, one H1, logical heading levels and a share image. Ensure a shared link restores the intended section. Provide a plain route back to the parent list.
- Scope new CSS and scripts to the inner layouts. The current stylesheet contains global heading rules and the landing script assumes camera and gallery elements exist. Reuse the measured values and behaviours without mounting the Home sequence on unrelated pages.

### Review before release

- [ ] Compare Home before and after at identical viewport sizes and motion settings. Test the shutter, skip link, scroll sequence, category and search combinations, photo navigation, related work, founder portraits, contact links and responsive header.
- [ ] Check 320, 390, 768, 820, 821, 1024, 1100, 1101 and 1440 px widths, plus short landscape screens. Check the gallery against its actual container thresholds. At 200% zoom, keep labels, prices and actions readable.
- [ ] Test keyboard-only and touch paths, visible focus, menu closing, return focus, browser Back, deep links, form errors and screen reader announcements. Include reduced motion and failed media.
- [ ] Verify normal text at 4.5:1 or higher and large text and required control boundaries at 3:1 or higher. Check every photograph with overlaid text individually.
- [ ] Verify each lead flow in a test environment, including retries, selected package, gated download, email and WhatsApp notifications, both career states and workshop closure.
- [ ] Test mobile loading with a slow connection. Watch for images moving content, blocked booking controls, heavy video embeds and scripts that interfere with scrolling.

**Reference check.** The existing local Home was inspected at 1440 × 900 with motion and 390 × 844 with reduced motion. Both loaded the two fonts and 71 gallery items. Searching “twins” and selecting the result opened “Twins, wrapped as one” and Escape closed the viewer. The wireframe uses a shortened gallery and a captured frame of the camera for layout review.


### Awards and Recognition page

The [Awards page](site/awards/index.html) opens with three portraits blended into one wide composition. The crimson maternity photograph sits between monochrome newborn and bridal portraits. Centre the light Ibarra Real Nova title, Hanken Grotesk recognition line and View awards button over the dark lower gradient. On tall screens, adjust the individual crops so all three subjects remain visible above the title.

ScrollTrigger lifts the image to reveal the sky background and the ThreeBestRated certificate. View awards jumps to the same chapter. The certificate opens in a native dialog. Portrait reveals introduce each photographer’s honour. The three client quotes advance manually. Reduced motion and short screens keep both chapters in normal reading order.

The [Awwwards GSAP gallery](https://www.awwwards.com/websites/gsap/) and [photography collection](https://www.awwwards.com/websites/photography/) informed the typography and pacing. MotionSites’ [Kessler](https://motionsites.ai/design/vision-reveal) informed the portrait reveals. Brand Motion’s [Archive of Light](https://brandmotion.dev/store/archive-of-light) informed the transition into the collection.


### Gear and equipment page

The [Gear page](site/gear/index.html) carries the Awards transition into a camera close-up. Use ivory Ibarra Real Nova over the dark photograph with a light rose ampersand, Hanken Grotesk for controls and a pale button. Keep the lens visible above the title in portrait layouts. The chapter links lead to Cameras, Lenses and Lighting & studio.

ScrollTrigger zooms into the glass and opens a circle onto the sky catalogue. Calculate the origin from the actual image crop. Reduced motion and screens shorter than 630 px retain document order without a sticky reveal. Keep the affiliate notice above the catalogue. Use three columns above 1100 px, two through 1100 px and one through 640 px. The plus opens a native dialog with previous and next controls scoped to the selected filter. Keep the retailer link available outside the viewer and identify bundles and model searches in the action text.

[Lighting & Studio](site/gear/index.html#studio-kit) closes the page in dark burgundy. Keep the 2:1 composition intact at every width so each callout stays on its equipment. Selecting the softbox, backdrop or reflector zooms into the corresponding part of the image before revealing the equipment description and Amazon link. Place the detail alongside the subject above 820 px and directly below the image at 820 px and under. Full setup and Escape restore the view and return focus to the hotspot. With JavaScript disabled, the hotspots link to the matching cards, which stack below 721 px. Reduced motion shows the close-up and detail immediately. As the image enters, a subtle shade lifts with the visitor’s scroll. Keep the links and cards usable without motion or JavaScript. Label the scene as an illustration.

### The Journal

The [Journal](site/blog/index.html) opens with a full-screen portrait, a cream Ibarra headline, blush italics and a translucent burgundy gradient. The four thumbnails switch portraits for the same guide. Use a brief wipe and subtle scroll movement. Every guide link opens at the title. Topic and colour cards select the accompanying photograph. Reset both scroll containers after the dialog opens, even when switching screen sizes.

Read the guide opens a native dialog. Above 760 px the selected portrait stays on the left and the article scrolls on the right. At 760 px and below the photo and text share a single vertical scroll area. Support Escape, a persistent close control, backdrop dismissal and a return to the opening link. Keep [the full article](site/blog/maternity-photoshoot-guide/index.html) available by direct URL and without JavaScript. Reduced motion shows the selected portrait and dialog immediately.

The cover draws on [MotionSites’ Kessler](https://motionsites.ai/design/vision-reveal) for image reveals and [Brand Motion’s paired portraits](https://brandmotion.dev/store/ruturaj-augmented-portfolio) for switching photographs in place. The studio portfolio supplies the imagery.

### Services and Awards detail pages

Use the shared navigation and footer, a sky hero with a portfolio image or certificate, Ibarra Real Nova titles and a link back to the section. Stack the copy and image on smaller screens. Animate the hero image when motion is enabled and keep all text and links available in the static layout. Service pages link directly to WhatsApp with the specific session named. The Recognition page links to the original certificate image. Testimonials shows all three published quotes together.

### Careers

“Why join us?” pairs a sky background with a cream story panel. The five draft reasons use previous, next and pause buttons. Focus pauses rotation, reduced-motion mode uses manual navigation, and all reasons remain readable without JavaScript.

[Work with us](site/careers/index.html) opens on a sky gradient with a centred Ibarra Real Nova headline and burgundy italic emphasis. Four portfolio prints surround the existing generated photographer image. Explore roles moves to the cards. Apply now skips to the form.

Animate the five prints up from a stack. At 560 px of viewport height and above, a sticky cover and GSAP ScrollTrigger share one scroll range. Move the photographer out of frame as the four remaining prints rotate and scale into the live cards. The landing positions come from the rendered grid. Keep each print’s source, crop, aspect ratio and order paired between the fan and the corresponding card. Use four columns on wide landscape screens and two at 900 px or below and on portrait screens. Show captions as the cards settle. Reverse the movement on upward scroll. Smooth desktop wheel steps with Lenis and keep touch scrolling native. Reduced motion and short screens keep both layouts in regular document flow.

Selecting a role sets the form selection. In wide landscape layouts a print beside the form follows the selection. The burgundy section enters with a curved upper edge that flattens on approach. Keep upload controls and errors stable while the candidate fills in details.

Use a cream form on burgundy with persistent labels, a visible upload area, file name, removal action, linked error messages and a keyboard-focusable result. Require a portfolio when hiring. Keep it optional for future openings. Preserve details after an interrupted upload.

The restrained image motion draws on [Gianluca Gradogna’s Codrops case study](https://tympanus.net/codrops/2025/01/30/case-study-gianluca-gradogna-portfolio-25/). The portrait interaction takes cues from [Monodesk](https://motionsites.ai/design/interactive-portfolio) and [Kessler](https://motionsites.ai/design/vision-reveal). The [application](https://dribbble.com/search/job-application-form-ui), [role selection](https://dribbble.com/search/select-role) and [upload field](https://dribbble.com/search/file-upload-field) galleries informed the form layout.

### Additional sections on the six inner pages

Load [editions.css](site/css/editions.css) only on Services, Awards, Gear, Blog, Careers and Contact. Keep the hero, sticky scenes, Home and the shared footer independent. Use Ibarra Real Nova with burgundy emphasis, Hanken Grotesk labels, existing buttons and wide cream or pale blue backgrounds. Limit the image groups to 1460 px and the two-column compositions to 1340 px.

Use a single portrait beside the booking questions, three adjoining expandable panels for selected work, a simulated viewfinder for Gear and swatches under the Journal prints. Pair the Journal checklist with the guide link. Group application images like a contact sheet and overlap white-bordered prints next to the social profiles. At 730 px and below, stack the editorial columns and turn the Awards interaction vertical.

Use native disclosure, radio and checkbox controls. Scroll-linked entrances use CSS view timelines where supported. Keep the resting layout visible without motion and honour reduced motion. The Journal reuses the existing guide dialog and the same standalone fallback.

### Phone layout checks

Use the full menu row as the tap target on phones. At 445 px and below, arrange the five footer navigation links in two rows of three and two. Let the Services pricing cards shrink inside their column even when a quote label wraps. Keep the Careers role prints at equal aspect ratios and align the application prompts across each row. On short landscape screens up to 960 px wide and 500 px high, use the width for the photo and text together. Check the primary action at 568 × 320. The Home camera, existing scroll sequences and desktop layouts retain their current design.
