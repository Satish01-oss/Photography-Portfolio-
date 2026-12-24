import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const path = 'site/gear/index.html';
const source = readFileSync(path, 'utf8');
const { links, lensPhotos } = JSON.parse(readFileSync('content/gear.json', 'utf8'));
const escape = value => value.replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);
const products = /data-gear-link="([a-z0-9-]+)" href="[^"]*"/g;
const expected = new Set([...source.matchAll(products)].map(([, key]) => key));
if (Object.keys(links).length !== expected.size || [...expected].some(key => !Object.hasOwn(links, key))) {
  throw new Error('Gear link IDs do not match the catalogue');
}

const focalLengths = [28, 50, 70];
if (lensPhotos !== null && (Object.keys(lensPhotos).length !== focalLengths.length ||
    !focalLengths.every(length => Object.hasOwn(lensPhotos, length)))) {
  throw new Error('The lens comparison requires all three focal lengths');
}

const photographs = lensPhotos === null
  ? `          <img src="../img/gear/marigold-framing-1920.webp"
            srcset="../img/gear/marigold-framing-1920.webp 1920w, ../img/gear/marigold-framing-3840.webp 3840w"
            sizes="(min-width: 1623px) 3650px, 225vw" width="1920" height="1180"
            alt="A couple standing together in a field of orange flowers" loading="lazy" decoding="async">`
  : focalLengths.map(length => {
    const { image, alt } = lensPhotos[length];
    if (!/^[\w-]+\.webp$/.test(image) || !existsSync(`site/img/l/${image}`) || !alt.trim()) {
      throw new Error(`Missing lens photo or description for ${length} mm`);
    }
    return `          <img data-focal-length="${length}" src="../img/l/${image}" alt="${escape(alt)}" loading="lazy" decoding="async">`;
  }).join('\n');
const note = lensPhotos === null ? 'Framing simulation using crops of one photograph.' : 'Three photographs taken from the same camera position.';
const lens = `<!-- lens:start -->
      <div class="lens-demo${lensPhotos === null ? '' : ' lens-photos'}">
        <div class="lens-screen">
${photographs}
          <span class="lens-guides" aria-hidden="true"></span>
        </div>
        <div class="lens-controls" role="radiogroup" aria-label="${lensPhotos === null ? 'Simulated focal length' : 'Focal length'}">
${focalLengths.map((length, index) =>
    `          <label><input type="radio" name="lens" value="${length}"${index === 0 ? ' checked' : ''}>${length} mm</label>`).join('\n')}
        </div>
        <p>${note}</p>
      </div>
      <!-- lens:end -->`;

const slot = /<!-- lens:start -->[\s\S]*?<!-- lens:end -->/;
if (!slot.test(source)) throw new Error('Missing lens comparison slot');
const output = source.replace(products, (match, key) => {
  const url = new URL(links[key]);
  if (url.protocol !== 'https:' || url.username || url.password || url.port ||
      !['www.amazon.in', 'amazon.in', 'amzn.to'].includes(url.hostname)) {
    throw new Error(`Expected an HTTPS Amazon India or Amazon short link for ${key}`);
  }
  return `data-gear-link="${key}" href="${escape(url.href)}"`;
}).replace(slot, () => lens);
if (output !== source) writeFileSync(path, output);
