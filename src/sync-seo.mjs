import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const origin = 'https://shashiclicks.com/';
const studio = {
  '@type': 'Organization', name: 'Shashiclicks', url: origin,
  logo: new URL('img/shashiclicks-logo.webp', origin).href
};
const urls = [];
const decode = text => text.replace(/&(amp|lt|gt|quot|#39);/g, (_, name) =>
  ({amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'"})[name]);

function metadata(html, path, url) {
  const title = html.match(/<title>(.+?)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)">/)?.[1];
  if (!title || !description) throw Error('Missing title or description on ' + path);
  const story = /^\/blog\/[^/]+\/$/.test(path);
  const contact = path === '/contact/';
  const type = story ? 'BlogPosting' : contact ? 'ContactPage' :
    ['/services/', '/blog/', '/gear/', '/awards/'].includes(path) ? 'CollectionPage' : 'WebPage';
  const data = {
    '@context': 'https://schema.org', '@type': type, url, name: decode(title),
    description: decode(description), publisher: studio
  };
  if (story) {
    data.headline = data.name.replace(/ \| Shashiclicks$/, '');
    const byline = html.match(/<p class="reader-byline">([^<]+)<\/p>/)?.[1];
    if (byline) data.author = byline === studio.name ? studio : { '@type': 'Person', name: decode(byline) };
  }
  if (contact) {
    data.mainEntity = {
      ...studio, '@type': 'LocalBusiness',
      telephone: html.match(/href="tel:([^"]+)"/)?.[1],
      email: html.match(/href="mailto:([^"]+)"/)?.[1],
      address: html.match(/<address>(.*?)<\/address>/)?.[1].replace(/<br>\s*/g, ' ')
    };
  }
  // Use editorial covers only. Never select unrelated portraits from the navigation or footer.
  const cover = story || (path.startsWith('/services/') && path !== '/services/newborn/') || path === '/gear/'
    ? html.match(/<main\b[\s\S]*?<img\b[^>]*\ssrc="([^"]+\.webp)"/)?.[1] : null;
  const image = new URL(cover || studio.logo, url);
  if (image.origin !== new URL(origin).origin || !existsSync('site' + image.pathname)) {
    throw Error('Missing local sharing image on ' + path);
  }
  if (cover) data.image = image.href;
  return [
    '<!-- search:start -->',
    '<link rel="canonical" href="' + url + '">',
    '<meta property="og:type" content="' + (story ? 'article' : 'website') + '">',
    '<meta property="og:title" content="' + title + '">',
    '<meta property="og:description" content="' + description + '">',
    '<meta property="og:url" content="' + url + '">',
    '<meta property="og:image" content="' + image.href + '">',
    '<script type="application/ld+json">' + JSON.stringify(data).replaceAll('<', '\\u003c') + '</script>',
    '<!-- search:end -->', ''
  ].join('\n');
}

for (const file of readdirSync('site', { recursive: true }).sort()) {
  const relative = file.replaceAll('\\', '/');
  if (!/(^|\/)index\.html$/.test(relative)) continue;
  const path = '/' + relative.slice(0, -'index.html'.length);
  const url = new URL(path, origin).href;
  const source = readFileSync('site/' + file, 'utf8');
  // Child templates inherit parent heads, including the four noindex print pages.
  const html = source.replace(/<!-- search:start -->[\s\S]*?<!-- search:end -->\r?\n?/g, '');
  const indexable = !/<meta name="robots" content="[^"]*noindex/i.test(html);
  if (indexable) urls.push(url);
  if (path === '/') continue; // Home stays under separate design and content approval.
  const output = indexable ? html.replace('</head>', () => metadata(html, path, url) + '</head>') : html;
  if (output !== source) writeFileSync('site/' + file, output);
}
writeFileSync('site/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.sort().map(url => '  <url><loc>' + url + '</loc></url>'),
  '</urlset>', ''
].join('\n'));
