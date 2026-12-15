const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const overlay = $('#overlay');
const main = $('#main');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const esc = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[char],
  );
const site = 'https://shashiclicks.com/';
const heights = { newborn_07: 840, kids_17: 840, fashion_18: 840, pre_27: 371 };
const image = (file, alt, folder = 's') =>
  `<img src="site/img/${folder}/${file}.webp" width="560" height="${heights[file] || 373}" alt="${esc(alt)}" loading="lazy">`;
const external = (url, label) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`;
const action = (label, href, style = 'solid') =>
  `<a class="button ${style}" href="#${href}">${esc(label)}</a>`;
const heading = (title, body) => `<div class="heading"><h2>${title}</h2><p>${body}</p></div>`;
const options = (list) => list.map((item) => `<option>${esc(item)}</option>`).join('');
const pageLinks = () =>
  Object.entries(pages)
    .map(([key, [label]]) => `<a href="#${key}" ${route === key ? 'aria-current="page"' : ''}>${label}</a>`)
    .join('');
const flags = { legal: 'inline', hiring: false };
const candidates = [];
const media = {};
let route = '';
let currentService = 0;
let reviewIndex = 0;
let activeCategory = 'All';
let selection = wall;
let currentPhoto = 0;
let currentPackage = 0;
let adminSection = 'posts';
let toastTimer;
let filmFrame;
let filmPlaying = false;
let filmProgress = 0;
let notes = '';
function notify(text) {
  clearTimeout(toastTimer);
  $('#notice').textContent = text;
  toastTimer = setTimeout(() => ($('#notice').textContent = ''), 2700);
}
function modal(title, html, wide = false) {
  overlay.classList.toggle('wide', wide);
  $('#inside').innerHTML = `<h2 id="modal-title">${esc(title)}</h2>${html}`;
  if (!overlay.open) overlay.showModal();
  overlay.scrollTop = 0;
  $('#close').focus({ preventScroll: true });
}
$('#close').onclick = () => overlay.close();
overlay.onclick = (event) => {
  const r = overlay.getBoundingClientRect();
  if (
    event.target === overlay &&
    (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)
  )
    overlay.close();
};
function policyTarget(key) {
  return flags.legal === 'inline' ? 'contact/' + key : 'legal/' + key;
}
function policyLinks() {
  return Object.entries(policies)
    .map(([key, [label]]) => `<a href="#${policyTarget(key)}">${label}</a>`)
    .join('');
}
$('#map-open').onclick = () => {
  const links = Object.entries(pages)
    .map(
      ([key, [label, cover, sections]]) => `
    <article><a href="#${key}">${image(cover, '')}<h3>${label} ↗</h3></a>
    ${Object.entries(sections)
      .map(([id, text]) => `<a href="#${key}/${id}">${text}</a>`)
      .join('')}</article>`,
    )
    .join('');
  modal(
    'Website map',
    `
    <p>Choose a page or jump to a section. Use the device controls to compare screen widths.</p>
    <div class="map-grid">${links}
      <article class="map-admin"><a href="#admin"><h3>Admin preview ↗</h3></a>
      <a href="#admin/posts">Publish a story</a><a href="#admin/applicants">Review applicants</a>
      <a href="#admin/legal">Compare legal layouts</a><a href="#admin/gear">Review links</a></article>
    </div>
    <h3>Separate legal page previews</h3>
    <div class="row">${Object.entries(policies)
      .map(([key, [label]]) => `<a href="#legal/${key}">${label}</a>`)
      .join('')}</div>
    <details><summary>References and prototype limits</summary>
      <p>Home uses a captured frame from the original camera scene with a shorter gallery. Open the <a href="site/index.html" target="_blank" rel="noopener">original landing page ↗</a> to test the full interaction. Studio slots and editing examples accept local previews. Forms and the admin area use temporary browser memory. External links open real destinations.</p>
      <div class="row">${sources.map(([name, path]) => external(site + path, name)).join('')}</div>
      <p>Comparison references from Downloads · before after.html and BeforeAndAfter.html</p>
    </details>`,
    true,
  );
};
$('#sizes').onclick = (event) => {
  const choice = event.target.closest('button');
  if (!choice) return;
  document.documentElement.style.setProperty('--frame', choice.dataset.width);
  $$('#sizes button').forEach((button) => button.setAttribute('aria-pressed', button === choice));
  closeMenu();
};
new ResizeObserver(([entry]) => {
  $('#width').textContent = Math.round(entry.contentRect.width) + ' px';
  if (entry.contentRect.width > 1100) closeMenu();
}).observe($('#surface'));

function closeMenu() {
  const toggle = $('#menu');
  if (!toggle) return;
  toggle.setAttribute('aria-expanded', 'false');
  toggle.textContent = 'Menu';
}
function navigation() {
  $('#header').innerHTML = `<div class="bound navbar">
    <a href="#home" class="brand">Shashiclicks</a>
    <button id="menu" aria-expanded="false" aria-controls="pages">Menu</button>
    <nav id="pages" aria-label="Public pages">${pageLinks()}</nav>
    ${action('Book a shoot', 'contact/inquiry', 'line')}
    </div>`;
  $('#menu').onclick = (event) => {
    const button = event.currentTarget;
    const open = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', !open);
    button.textContent = open ? 'Menu' : 'Close';
  };
}
$('#header').addEventListener('focusout', (event) => {
  if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
});
const footerObserver = new IntersectionObserver((entries) => {
  if (entries.some((entry) => entry.isIntersecting)) {
    $('#footer').classList.add('arrived');
    footerObserver.disconnect();
  }
});
function footer() {
  footerObserver.disconnect();
  $('#footer').classList.remove('arrived');
  $('#footer').innerHTML = `<div class="bound">
    <div class="footer-grid">
      <div><a class="brand" href="#home">Shashiclicks</a><p>Photography and films<br>Hyderabad, India</p>${action('Plan a shoot', 'contact/inquiry', 'pale')}</div>
      <div><h3>Explore</h3>${pageLinks()}</div>
      <div><h3>Studio</h3><a href="#home/about">About us</a><a href="#home/studio">Studio tour</a><a href="#home/process">Our process</a><a href="#services/pricing">Pricing</a><a href="#services/comparison">Before & after</a></div>
      <div><h3>Get in touch</h3><a href="tel:+917032857077">+91 70328 57077</a><a href="mailto:contact@shashiclicks.com">contact@shashiclicks.com</a>
      ${external('https://www.instagram.com/shashiclicks/', 'Instagram')}${external('https://www.facebook.com/shashiclicks', 'Facebook')}${external('https://www.youtube.com/@Shashiclicks', 'YouTube')}</div>
    </div>
    <div class="fine"><span>© 2014–2026 Shashiclicks Pvt. Ltd.</span>${policyLinks()}<a href="#top" data-top>Back to top ↑</a></div>
    ${route === 'home' ? `<small>${external('https://sketchfab.com/3d-models/canon-at-1-retro-camera-9de66868d0f240e985da00c9480bfc82', 'Canon AT-1')} by AleixoAlonso · adapted · ${external('https://creativecommons.org/licenses/by/4.0/', 'CC BY 4.0')}</small>` : ''}
  </div>`;
  footerObserver.observe($('#footer'));
}
function inputField(title, name, type = 'text', extra = 'required') {
  return `<label>${title}<input type="${type}" name="${name}" ${extra}></label>`;
}
function contactFields() {
  return (
    inputField('Full name', 'name') +
    inputField('Mobile number', 'phone', 'tel', 'required pattern="[+0-9 ()]{7,20}"') +
    inputField('Email', 'email', 'email')
  );
}
function picker(slot, label, type) {
  return `<label class="file-choice">${label}<input type="file" data-media="${slot}" accept="${type}/*"></label>`;
}
function studio() {
  const labels = ['Shooting floor', 'Sets & backdrops', 'Changing area', 'Client lounge'];
  const index = Number(media.room || 0);
  const file = media['room' + index];
  return `<div class="pair">
    <div>
      <div class="slot">${file ? `<img src="${file}" alt="${labels[index]}">` : `<span>${labels[index]}<small>Studio photo · ${index + 1} / 4</small></span>`}</div>
      <div class="row"><button data-room="-1" aria-label="Previous studio photo">←</button><strong>${labels[index]}</strong><button data-room="1" aria-label="Next studio photo">→</button></div>
      ${picker('room' + index, 'Preview a photo', 'image')}
    </div>
    <div><div class="slot dark">${media.tour ? `<video src="${media.tour}" controls playsinline></video>` : '<span>▷ &nbsp; Studio walkthrough<small>Video slot</small></span>'}</div>
      <p>From the entrance to the sets, see where the session takes place.</p>
      ${picker('tour', 'Preview a video', 'video')}
    </div></div>`;
}
function home() {
  return `<section class="hero">
    <h1><span>They<br> grow up.</span> <span>Photos<br> don’t.</span></h1>
    <img class="camera" src="wireframe/home-camera.png" alt="Canon camera surrounded by family photographs">
    <button id="shutter"><i></i>Press the shutter</button>
    <div class="caption"><p>Maternity, newborn and family photography in Hyderabad, by Shashi and Neelam Patel.</p>${action('See the photos', 'home/wall')}</div>
  </section>
  <section class="block bound" id="wall">
    <div class="heading"><h2>The wall</h2><input id="search" type="search" aria-label="Search photos" placeholder="Search twins, gown, guitar…"></div>
    <div class="chips" id="categories">${['All', ...new Set(wall.map((item) => item[1]))].map((name) => `<button data-category="${name}" aria-pressed="${name === activeCategory}">${name}</button>`).join('')}</div>
    <div id="gallery"></div>
  </section>
  <section class="block bound" id="about">
    <h2>About us</h2><p class="lead">We don’t just take pictures. We create memories that your family will cherish for generations.</p>
    <div class="people">
      <figure><img src="site/img/home_08.webp" alt="Neelam Patel in mirrored sunglasses" loading="lazy"><figcaption><h3>Neelam Patel</h3>Co-founder and creative lead. From a career in IT to a Telangana state photography award.</figcaption></figure>
      <figure><img src="site/img/home_11.webp" alt="Portrait of Shashi Patel" loading="lazy"><figcaption><h3>Shashi Patel</h3>Founder and lead photographer. A childhood Kodak reel camera, engineering at NIT Raipur and a life behind the lens.</figcaption></figure>
    </div>
    <blockquote>“${reviews[0][0]}”<cite>Jinith RS · Baby session</cite></blockquote>
  </section>
  <section class="sky"><div class="block bound" id="studio">
    ${heading('Our studio', 'Explore the Madinaguda studio. Try local media in these proposed photo and video slots.')}
    <div id="tour">${studio()}</div>
  </div></section>
  <section class="block bound pair" id="process">
    <div><h2>Our process</h2><p>From the first call to your final files.</p>${action('Explore services', 'services')}</div>
    <ol class="timeline">${processSteps.map(([title, body]) => `<li><h3>${title}</h3><p>${body}</p></li>`).join('')}</ol>
  </section>`;
}
function filterGallery() {
  const query = $('#search').value.toLowerCase().trim();
  selection = wall.filter(
    ([, cat, title]) =>
      (activeCategory === 'All' || cat === activeCategory) &&
      (title + ' ' + cat).toLowerCase().includes(query),
  );
  $('#gallery').innerHTML = selection.length
    ? selection
        .map(
          ([file, , title], index) =>
            `<button data-photo="${index}" class="photo" data-cursor="View">${image(file, title)}</button>`,
        )
        .join('')
    : '<button class="button line" id="reset-gallery">Clear filters</button>';
}
function showPhoto(index) {
  currentPhoto = (index + selection.length) % selection.length;
  const [file, group, title] = selection[currentPhoto];
  modal(
    title,
    `<div class="viewer">${image(file, title, 'l')}</div><div class="spread"><div class="row">
    <button data-step="-1" aria-label="Previous photograph">←</button>${group}<button data-step="1" aria-label="Next photograph">→</button></div>
    ${action('Ask for a shoot like this', 'contact/inquiry')}</div>`,
    true,
  );
}
function detail() {
  const [name, file, copy] = services[currentService];
  return `${file ? image(file, name, 'l') : `<div class="slot"><span>${name}<small>Portfolio photograph</small></span></div>`}
    <h3>${name}</h3><p>${copy}</p>${action('Explore packages', 'services/pricing')}
    <details><summary>How do I prepare?</summary><p>Tell us who is taking part, your setting and your preferred date. We’ll discuss styling, timing and what to bring.</p></details>
    <details><summary>Terms & delivery</summary><p>A 50% advance reserves your slot. Download the files within 30 days of delivery.</p><a href="#${policyTarget('terms')}">Terms & conditions</a></details>`;
}
function servicePage() {
  return `<div class="bound">
    <section class="block" id="catalogue"><h1>Services</h1>
    <div class="pair directory"><div class="rows">${services.map(([name], i) => `<button data-service="${i}" aria-pressed="${i === currentService}">${name}<span>↗</span></button>`).join('')}</div>
    <article id="detail">${detail()}</article></div></section>
    <section class="block" id="pricing">
      <div class="heading"><h2>Packages & pricing</h2><label>Session<select id="session">${options(services.map((s) => s[0]))}</select></label></div>
      <div class="packages">${packages.map(([name, info], i) => `<article><h3>${name}</h3><p>${info}</p><button class="button line" data-package="${i}">View pricing</button></article>`).join('')}</div>
    </section>
    <section class="block" id="comparison">${heading('Before & after', 'Drag the divider or use the arrow keys. Try the simulated colour grade or select a matching pair of photographs.')}
      <div class="compare ${media.raw ? 'custom' : ''}"><img src="${media.final || 'site/img/l/maternity_48.webp'}" alt="Final edit"><img src="${media.raw || 'site/img/l/maternity_48.webp'}" alt="Before editing">
        <span>Before</span><span>After</span><i aria-hidden="true"></i>
        <input type="range" min="0" max="100" value="50" aria-label="Before image percentage" id="divider">
      </div>
      <div class="spread"><button data-split="100">Show before</button><button data-split="50">Split view</button><button data-split="0">Show after</button></div>
      <div class="spread photo-pickers">${picker('raw', 'Choose before image', 'image')}${picker('final', 'Choose after image', 'image')}</div>
    </section>
    <section class="block" id="films">${heading('The film edit', 'Play the sample storyboard or choose matching clips from your device to compare them side by side.')}
      <div id="clips">${clipPanels()}</div>
      <div class="row transport"><button id="play" class="button solid">Play both</button><input type="range" id="scrub" min="0" max="1000" value="0" aria-label="Playback position"><output id="progress">0%</output></div>
    </section></div>`;
}
function clipPanels() {
  return `<div class="pair">${['before', 'after']
    .map(
      (slot, i) => `<div>
    <div class="film ${slot}">${media[slot] ? `<video src="${media[slot]}" muted playsinline preload="auto"></video>` : image('pre_27', 'Storyboard frame')}</div>
    <h3>${i ? 'After · final edit' : 'Before · raw take'}</h3><p>${media[slot] ? 'Local clip · muted' : 'Sample sequence · still frames'}</p>
    ${picker(slot, i ? 'Choose edited clip' : 'Choose raw clip', 'video')}</div>`,
    )
    .join('')}</div>`;
}
function stopFilm() {
  cancelAnimationFrame(filmFrame);
  filmPlaying = false;
  $$('.film video').forEach((video) => video.pause());
  if ($('#play')) $('#play').textContent = 'Play both';
}
function paintFilm(progress, seek = false) {
  filmProgress = progress;
  $('#progress').textContent = Math.round(progress * 100) + '%';
  $('#scrub').value = progress * 1000;
  const frames = ['pre_27', 'pre_14', 'pre_23', 'pre_13'];
  $$('.film img').forEach((img) => {
    const file = frames[Math.min(3, Math.floor(progress * 4))];
    if (img.dataset.frame !== file) {
      img.src = 'site/img/s/' + file + '.webp';
      img.dataset.frame = file;
    }
  });
  if (seek)
    $$('.film video').forEach((video) => {
      if (Number.isFinite(video.duration)) video.currentTime = progress * video.duration;
    });
}
async function playFilm() {
  if (filmPlaying) return stopFilm();
  const clips = $$('.film video');
  if (clips.some((video) => !Number.isFinite(video.duration) || video.error))
    return notify('Choose a playable video or wait for it to load.');
  const duration = clips.length ? Math.max(...clips.map((video) => video.duration)) : 8;
  filmPlaying = true;
  if (filmProgress >= 1) paintFilm(0, true);
  try {
    for (const video of clips) video.playbackRate = Math.max(0.25, video.duration / duration);
    await Promise.all(clips.map((video) => video.play()));
  } catch {
    stopFilm();
    return notify('Playback failed. Try a different clip.');
  }
  if (!filmPlaying) return;
  $('#play').textContent = 'Pause';
  const start = performance.now() - duration * 1000 * filmProgress;
  function tick(now) {
    const progress = Math.max(0, Math.min(1, (now - start) / (duration * 1000)));
    paintFilm(progress);
    if (progress >= 1) stopFilm();
    else filmFrame = requestAnimationFrame(tick);
  }
  filmFrame = requestAnimationFrame(tick);
}
function priceInquiry() {
  modal(
    'Request pricing',
    `<p>${services[currentService][0]} · ${packages[currentPackage][0]}</p>
    <form id="price-form">${contactFields()}<small>Sample details only. This previews the pricing request.</small><button class="button solid">View package details</button></form>`,
  );
}

function awardsPage() {
  return `<div class="bound">
    <section id="recognition" class="block">
      <h1>Awards & recognition</h1>
      <div class="pair directory">
        ${image('kids_43', 'Child in a white dress outdoors')}
        <div class="entries">
          <div><small>2026 · ThreeBestRated</small><h3>Top three photographers in Hyderabad</h3></div>
          <div><small>Neelam Patel</small><h3>Telangana State Photography Award</h3></div>
          <div><small>2022 · ThreeBestRated</small><h3>Hyderabad photography recognition</h3></div>
          ${external(site, 'Studio recognition')}
        </div>
      </div>
    </section></div>
    <section class="sky"><div class="block bound" id="reviews">
      <div class="spread"><h2>Client testimonials</h2><div class="row"><button data-review="-1" aria-label="Previous testimonial">←</button><span id="count"></span><button data-review="1" aria-label="Next testimonial">→</button></div></div>
      <blockquote id="review" aria-live="polite"></blockquote>${external(site + 'testimonials/', 'More client reviews')}
    </div></section>`;
}
function review() {
  const [quote, name, type] = reviews[reviewIndex];
  $('#review').innerHTML = `“${quote}”<cite>${name} · ${type}</cite>`;
  $('#count').textContent = reviewIndex + 1 + ' / ' + reviews.length;
}
function storeLink(item) {
  const target = item[3];
  const fallback =
    'https://www.amazon.in/s?k=' + encodeURIComponent(item[1].replace('–', '-')) + '&tag=shashibhus02a-21';
  const url = target?.startsWith('https:')
    ? target
    : target
      ? 'https://www.amazon.in/dp/' + target + '?tag=shashibhus02a-21'
      : fallback;
  return `<a href="${esc(url)}" data-cursor="↗" target="_blank" rel="sponsored noopener noreferrer">${target ? 'View on Amazon' : 'Search this model on Amazon'} ↗</a>`;
}
function gearPage() {
  return `<section class="bound block" id="kit"><h1>Gear & equipment</h1>
    <p class="intro" id="affiliate">A selection from the studio’s kit over the years. We may earn a commission through affiliate links. Where a direct listing is missing, search by model or visit the ${external(storeUrl, 'studio storefront')}.</p>
    <div class="chips">${['All', 'Camera', 'Lens'].map((name, i) => `<button aria-pressed="${!i}" data-gear="${name}">${['All gear', 'Cameras', 'Lenses'][i]}</button>`).join('')}</div>
    <div class="cards">${gear
      .map(
        (item) => `<article data-product="${item[0]}">
      <div class="product"><img loading="lazy" alt="${item[1]}" src="https://b1986682.assetcdn.net/2.0/1986682/wp-content/uploads/2026/08/${item[2]}?lossy=2&amp;strip=1&amp;webp=1"></div>
      <small>${item[0]}</small><h3>${item[1]}</h3>${storeLink(item)}
    </article>`,
      )
      .join('')}</div>
    <p>${external(site + 'gear/', 'Original gear list')}</p></section>`;
}
function cover(post) {
  return post.url ? `<img src="${esc(post.url)}" alt="">` : image(post.image, '');
}
function blogPage() {
  return `<section class="block bound" id="posts"><h1>Studio blog</h1>
    <p class="intro">Notes from the shoot, told by the studio.</p>
    <div class="cards">${posts.map((post, i) => `<article><a href="#blog/story-${i}" data-cursor="Read">${cover(post)}<small>${esc(post.category)}${post.sample ? ' · Sample story' : ''}</small><h3>${esc(post.title)}</h3></a></article>`).join('')}</div>
    ${external(site + 'blog/', 'Read the current studio blog')}</section>`;
}
function articlePage(post) {
  return `<article class="block bound article"><a href="#blog">← All stories</a><h1>${esc(post.title)}</h1>
    <small>${esc(post.category)} · Shashiclicks${post.sample ? ' · Sample story' : ''}</small>
    ${cover(post)}<div class="prose">${esc(post.body)}</div>${action('Explore services', 'services')}</article>`;
}
function careersPage() {
  return `<section class="block bound"><h1>Work with us</h1>
    <div class="pair directory">
      <div id="roles"><h2>${flags.hiring ? 'Open positions' : 'Future openings'}</h2>
        <p>${flags.hiring ? 'Share your portfolio with our Hyderabad team.' : 'All packed right now, but please feel free to send your resume for future openings.'}</p>
        <div class="entries">${roles.map((role) => `<div>${role}</div>`).join('')}</div>
        <p>We’ll reach out if your experience matches a role.</p>
      </div>
      <form class="paper" id="application"><h3>${flags.hiring ? 'Post your portfolio' : 'Join the talent pool'}</h3>
        <small>Preview only. Use sample details and a test file. This tab holds the application until refreshed.</small>
        <label>Role<select name="role">${options(roles)}</select></label>
        ${contactFields()}
        ${inputField('Portfolio URL' + (flags.hiring ? '' : ' (optional)'), 'portfolio', 'url', flags.hiring ? 'required' : '')}
        <label>Résumé · PDF, DOC or DOCX, up to 5 MB<input required type="file" name="resume" accept=".pdf,.doc,.docx"></label>
        <label class="check"><input required type="checkbox">I agree to be contacted about relevant openings.</label>
        <button class="button solid">Submit application</button>
      </form>
    </div>
  </section>`;
}
function policyBody(key) {
  const [, path, title, description] = policies[key];
  return `<div class="policy"><h3>${title}</h3><p>${description}</p><small>Layout preview · approved copy goes here.</small>${external(site + path, 'Read the current document')}</div>`;
}
function legalSection() {
  return `<section class="block bound" id="legal"><h2>Legal documents</h2>
    ${
      flags.legal === 'inline'
        ? Object.entries(policies)
            .map(
              ([key, [title]]) =>
                `<details id="${key}"><summary>${title}</summary>${policyBody(key)}</details>`,
            )
            .join('')
        : `<div class="rows">${policyLinks()}</div>`
    }
  </section>`;
}
function legalPage(key) {
  return `<section class="article block bound"><a href="#contact/legal">← Contact & legal</a>
    <h1>${policies[key][0]}</h1>${policyBody(key)}
    <div class="row">${Object.entries(policies)
      .filter(([id]) => id !== key)
      .map(([id, [title]]) => `<a href="#legal/${id}">${title}</a>`)
      .join('')}</div></section>`;
}
function contactPage() {
  return `<div class="sky"><section id="inquiry" class="block bound pair">
    <div><h1>Contact us</h1><p class="intro">Tell us what you’re planning.</p>
      <p><a href="tel:+917032857077">+91 70328 57077</a><br><a href="mailto:contact@shashiclicks.com">contact@shashiclicks.com</a><br>Every day, 10:30 AM to 7 PM</p>
      <a class="button solid" href="https://wa.me/917032857077" target="_blank" rel="noopener">Open WhatsApp ↗</a>
    </div>
    <form class="paper" id="contact-form"><h3>Send an inquiry</h3><small>Preview only · use sample details.</small>
      ${contactFields()}<label>Session<select name="session">${options(services.map((s) => s[0]))}</select></label>
      <label>Message<textarea name="message" rows="4" required>${esc(notes)}</textarea></label>
      <button class="button solid">Send inquiry</button>
    </form>
    </section></div>
    <section class="block bound pair" id="visit"><div><h2>Visit the studio</h2>
      <p>3rd Floor, Hifly Capital, Plot 187<br>Vaishali Nagar Road, Madinaguda<br>Hyderabad 500049</p>
      ${external('https://www.google.com/maps/search/?api=1&query=Shashiclicks+Madinaguda+Hyderabad', 'Get directions')}</div>
      <div class="slot" id="map-slot"><button class="button line" id="load-map">Load Google Map</button></div>
    </section>${legalSection()}`;
}
function adminPage() {
  const tabs = { posts: 'Blog editor', applicants: 'Applicants', legal: 'Legal layout', gear: 'Gear links' };
  return `<section class="bound block"><h1>Admin preview</h1><p class="intro">Simulated workspace. Changes are visible only in this tab and reset on refresh. Use sample details.</p>
    <nav class="chips" aria-label="Admin tools">${Object.entries(tabs)
      .map(([id, label]) => `<a href="#admin/${id}" aria-current="${id === adminSection}">${label}</a>`)
      .join('')}</nav>
    <div id="workspace">${workspace()}</div></section>`;
}
function workspace() {
  if (adminSection === 'legal')
    return `<h2>Legal documents</h2>
    <p>Choose how visitors reach the four policies from Contact and the footer.</p>
    <div class="chips"><button data-mode="inline" aria-pressed="${flags.legal === 'inline'}">Inside Contact</button>
    <button data-mode="separate" aria-pressed="${flags.legal === 'separate'}">Separate pages</button></div>
    <div class="entries">${Object.entries(policies)
      .map(
        ([key, [label]]) =>
          `<div class="spread"><strong>${label}</strong><div class="row"><a href="#contact/${key}">Contact view</a><a href="#legal/${key}">Page view ↗</a></div></div>`,
      )
      .join('')}</div>
    ${action('Preview selected layout', 'contact/legal')}`;
  if (adminSection === 'gear')
    return `<h2>Affiliate destinations</h2><p>Confirm model matches and replace search links with direct product listings before launch.</p>
    <div class="entries">${gear.map((item) => `<div class="spread">${item[1]} ${storeLink(item)}</div>`).join('')}</div>`;
  if (adminSection === 'applicants')
    return `<div class="spread"><h2>Applicants</h2>${action('Preview careers', 'careers', 'line')}</div>
    <label class="check"><input id="hiring" type="checkbox" ${flags.hiring ? 'checked' : ''}>Accept applications for open roles</label>
    <label>Filter by role<select id="role-filter">${options(['All roles', ...roles])}</select></label>
    <div class="entries" id="applicant-list">${applicantList()}</div>`;
  return `<div class="pair"><form class="paper" id="publish"><h2>New story</h2>
    ${inputField('Story title', 'title') + inputField('Category', 'category')}
    <label>Cover photograph<input name="cover" type="file" accept="image/*" required></label>
    <label>How did the shoot go?<textarea name="body" rows="6" required placeholder="Tell the story behind the photographs…"></textarea></label>
    <label class="check"><input type="checkbox" required>I have permission to share this story and photograph.</label>
    <button class="button solid">Publish to preview</button></form>
    <div><h2>Blog stories</h2><div class="entries">${posts.map((post, i) => `<div><a href="#blog/story-${i}">${esc(post.title)} ↗</a></div>`).join('')}</div></div></div>`;
}
function applicantList(role = 'All roles') {
  return (
    candidates
      .filter((c) => role === 'All roles' || role === c.role)
      .map(
        (c) => `<div><h3>${esc(c.name)}</h3>
    <p>${esc(c.role)} · ${esc(c.phone)} · ${esc(c.email)}</p><div class="row">
    <a href="${c.url}" download="${esc(c.file)}">Résumé · ${esc(c.file)}</a>
    ${c.portfolio ? external(c.portfolio, 'Portfolio') : ''}
    <button class="button line" data-contact="${candidates.indexOf(c)}">Preview follow-up</button>
    </div></div>`,
      )
      .join('') ||
    '<p>No matching applications yet. Submit a test résumé from Careers to preview the review process.</p>'
  );
}

function render() {
  stopFilm();
  overlay.close();
  const [page, section] = location.hash.slice(1).split('/');
  route = Object.hasOwn(pages, page) || ['legal', 'admin'].includes(page) ? page : 'home';
  const views = {
    home,
    services: servicePage,
    awards: awardsPage,
    gear: gearPage,
    blog: blogPage,
    careers: careersPage,
    contact: contactPage,
    admin: adminPage,
  };
  if (route === 'admin')
    adminSection = ['posts', 'applicants', 'legal', 'gear'].includes(section) ? section : 'posts';
  navigation();
  let content;
  if (route === 'legal') content = legalPage(Object.hasOwn(policies, section) ? section : 'privacy');
  else if (route === 'blog' && /^story-\d+$/.test(section) && posts[section.slice(6)])
    content = articlePage(posts[section.slice(6)]);
  else content = views[route]();
  main.innerHTML = content;
  footer();
  document.title = main.querySelector('h1').innerText.replace(/\s+/g, ' ') + ' · Shashiclicks wireframe';
  if (route === 'home') filterGallery();
  if (route === 'awards') review();
  if (route === 'services') {
    $('#session').selectedIndex = currentService;
    paintFilm(0);
  }
  if (route === 'contact') {
    $('#contact-form select').selectedIndex = currentService;
    notes = '';
    if (Object.hasOwn(policies, section) && flags.legal === 'separate') {
      // Contact view remains available to the reviewer in either layout.
      const saved = flags.legal;
      flags.legal = 'inline';
      $('#legal').outerHTML = legalSection();
      flags.legal = saved;
    }
  }
  const target = route !== 'admin' && section && document.getElementById(section);
  if (target && target.tagName === 'DETAILS') target.open = true;
  window.scrollTo(0, 0);
  if (target) target.scrollIntoView();
  main.focus({ preventScroll: true });
  if (!reduced.matches)
    main.animate(
      [
        { opacity: 0.4, translate: '0 10px' },
        { opacity: 1, translate: '0 0' },
      ],
      { duration: 360, easing: 'ease-out' },
    );
}
function pressed(button) {
  button.parentElement
    .querySelectorAll('button')
    .forEach((el) => el.setAttribute('aria-pressed', el === button));
}
function setService(index) {
  currentService = index;
  $('#detail').innerHTML = detail();
  $('#session').selectedIndex = index;
  pressed($('[data-service="' + index + '"]'));
}
function split(value) {
  $('#divider').value = value;
  $('.compare').style.setProperty('--cut', value + '%');
}
document.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (link?.getAttribute('href')?.startsWith('#')) {
    event.preventDefault();
    if (link.classList.contains('skip')) {
      main.focus();
      return;
    }
    if (link.hasAttribute('data-top')) {
      window.scrollTo(0, 0);
      $('#header .brand').focus({ preventScroll: true });
      return;
    }
    if (link.closest('#overlay') && $('.viewer') && link.hash === '#contact/inquiry') {
      notes = 'I’d like a shoot like “' + selection[currentPhoto][2] + '”.';
      currentService =
        { Maternity: 0, Newborn: 1, Kids: 3, Family: 3, Siblings: 3, Couples: 7, Portraits: 5 }[
          selection[currentPhoto][1]
        ] ?? 0;
    }
    overlay.close();
    closeMenu();
    if (link.hash === location.hash) render();
    else location.hash = link.hash;
    return;
  }
  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;
  if (button.id === 'shutter') {
    const camera = $('.camera');
    if (!reduced.matches)
      camera.animate([{ scale: 1 }, { scale: 0.965, offset: 0.27 }, { scale: 1 }], { duration: 400 });
    selection = wall;
    showPhoto(Math.floor(Math.random() * wall.length));
  }
  if (data.category || button.id === 'reset-gallery') {
    activeCategory = data.category || 'All';
    if (!data.category) $('#search').value = '';
    pressed($('[data-category="' + activeCategory + '"]'));
    filterGallery();
  }
  if (data.photo) showPhoto(+data.photo);
  if (data.step) showPhoto(+data.step + currentPhoto);
  if (data.room) {
    media.room = ((media.room || 0) + Number(data.room) + 4) % 4;
    $('#tour').innerHTML = studio();
    $('[data-room="' + data.room + '"]').focus({ preventScroll: true });
  }
  if (data.service) {
    setService(+data.service);
    if ($('#surface').clientWidth <= 820) $('#detail').scrollIntoView();
  }
  if (data.package) {
    currentPackage = +data.package;
    priceInquiry();
  }
  if (data.split) split(data.split);
  if (button.id === 'play') playFilm();
  if (data.review) {
    reviewIndex = (reviewIndex + Number(data.review) + reviews.length) % reviews.length;
    review();
  }
  if (data.gear) {
    pressed(button);
    $$('[data-product]').forEach(
      (card) => (card.hidden = data.gear !== 'All' && card.dataset.product !== data.gear),
    );
  }
  if (button.id === 'load-map')
    $('#map-slot').innerHTML =
      '<iframe title="Shashiclicks in Madinaguda" src="https://maps.google.com/maps?q=Shashiclicks+Madinaguda+Hyderabad&output=embed"></iframe>';
  if (data.mode) {
    flags.legal = data.mode;
    pressed(button);
    footer();
    notify('Legal layout updated for this preview.');
  }
  if (data.contact) {
    const c = candidates[+data.contact];
    modal(
      'Follow-up preview',
      `<p>To · ${esc(c.name)} · ${esc(c.email)}</p><p>We’re looking for a ${esc(c.role.toLowerCase())} at Shashiclicks. Would you be available to discuss the role?</p><small>Draft only. No message is sent.</small>`,
    );
  }
});
document.addEventListener('input', (event) => {
  const input = event.target;
  input.setCustomValidity?.('');
  if (input.id === 'search') filterGallery();
  if (input.id === 'divider') split(input.value);
  if (input.id === 'scrub') {
    stopFilm();
    paintFilm(input.value / 1000, true);
  }
});
document.addEventListener('change', (event) => {
  const input = event.target;
  if (input.id === 'session') setService(input.selectedIndex);
  if (input.id === 'hiring') flags.hiring = input.checked;
  if (input.id === 'role-filter') $('#applicant-list').innerHTML = applicantList(input.value);
  const slot = input.dataset.media;
  if (!slot || !input.files.length) return;
  const file = input.files[0];
  if (!file.type.startsWith(input.accept.split('*')[0]))
    return notify('Please select a matching media file.');
  if (media[slot]) URL.revokeObjectURL(media[slot]);
  media[slot] = URL.createObjectURL(file);
  if (['raw', 'final'].includes(slot)) {
    $('.compare').classList.toggle('custom', Boolean(media.raw));
    const selector = slot === 'raw' ? '.compare img:nth-child(2)' : '.compare img:first-child';
    $(selector).src = media[slot];
  } else if (['before', 'after'].includes(slot)) {
    stopFilm();
    $('#clips').innerHTML = clipPanels();
    paintFilm(0);
  } else $('#tour').innerHTML = studio();
});
function invalid(input, message) {
  input.setCustomValidity(message);
  input.reportValidity();
}
document.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  const data = Object.fromEntries(new FormData(form));
  if (form.id === 'price-form') {
    modal(
      'Package preview',
      `<h3>${services[currentService][0]} · ${packages[currentPackage][0]}</h3>
      <p>${packages[currentPackage][1]}</p><p>Approved price and catalogue download go here. The studio currently shares its catalogue on request.</p>
      ${external(site + 'pricing/', 'Current pricing options')}<small>Preview only. No lead was sent.</small>`,
    );
  }
  if (form.id === 'publish') {
    if (!data.cover.type.startsWith('image/')) return invalid(form.elements.cover, 'Choose a photograph.');
    posts.push({
      title: data.title,
      category: data.category,
      url: URL.createObjectURL(data.cover),
      body: data.body,
    });
    location.hash = 'blog/story-' + (posts.length - 1);
  }
  if (form.id === 'application') {
    if (!/\.(pdf|docx?)$/i.test(data.resume.name) || data.resume.size > 5 * 1024 * 1024)
      return invalid(form.elements.resume, 'Choose a PDF, DOC or DOCX up to 5 MB.');
    if (data.portfolio && !/^https?:\/\//i.test(data.portfolio))
      return invalid(form.elements.portfolio, 'Use an https or http link.');
    candidates.push({ ...data, url: URL.createObjectURL(data.resume), file: data.resume.name });
    form.reset();
    modal(
      'Application preview',
      `<p>Your sample application is ready for the team’s review in this tab. No file was sent.</p>${action('Review as admin', 'admin/applicants')}`,
    );
  }
  if (form.id === 'contact-form') {
    form.reset();
    modal('Inquiry preview', '<p>This is where the studio will confirm receipt. No message was sent.</p>');
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !overlay.open && $('#menu')?.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    $('#menu').focus();
  }
  if (overlay.open && $('.viewer')) {
    if (event.key === 'ArrowRight') showPhoto(currentPhoto + 1);
    if (event.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
  }
});
document.addEventListener(
  'error',
  (event) => {
    if (event.target.matches?.('.product img')) {
      event.target.parentNode.textContent = 'Product photograph';
    }
  },
  true,
);
const cursor = $('#cursor');
const fine = matchMedia('(hover:hover) and (pointer:fine)');
function clearCursor() {
  cursor.classList.remove('active');
  document.body.classList.remove('tracking');
}
document.addEventListener(
  'pointermove',
  (event) => {
    if (!fine.matches || reduced.matches || overlay.open || event.pointerType === 'touch')
      return clearCursor();
    const target = event.target.closest('#surface :is(a,button,summary,[data-cursor])');
    if (!target) return clearCursor();
    cursor.style.left = event.clientX + 'px';
    cursor.style.top = event.clientY + 'px';
    cursor.textContent = target.dataset.cursor || '↗';
    cursor.classList.add('active');
    document.body.classList.add('tracking');
  },
  { passive: true },
);
document.documentElement.addEventListener('pointerleave', clearCursor);
addEventListener('scroll', clearCursor, { passive: true });
document.addEventListener('click', clearCursor);
reduced.addEventListener('change', clearCursor);
addEventListener('hashchange', render);
history.scrollRestoration = 'manual';
render();
