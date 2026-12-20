import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// The inline summaries are the editorial source for the four print layouts.
const contact = readFileSync('site/contact/index.html','utf8');
const header = contact.slice(0, contact.indexOf('<main'))
  .replaceAll('../','../../')
  .replace('href="./" aria-current="page"', 'href="../" aria-current="true"')
  .replace('class="contact-page"', 'class="contact-page standalone"')
  .replace('<meta name="description"', '<meta name="robots" content="noindex">\n<meta name="description"');
const policies = Array.from(contact.matchAll(/<details id="(\w+)">\s*<summary><span>\d+<\/span>(.*?)<\/summary>\s*(<article class="policy-text">[\s\S]+?<\/article>)\s*<a class="separate" href="([a-z-]+)\/">/g));
if (policies.length !== 4) throw Error('Expected four linked policies in Contact');
for (const [,id,title,content,slug] of policies) {
  const other = policies.filter(item => item[1] !== id)
    .map(([, ,label, ,path]) => '<a href="../' + path + '/">' + label + '</a>').join('\n      ');
  const directory = 'site/contact/' + slug;
  mkdirSync(directory, { recursive:true });
  writeFileSync(directory + '/index.html', header.replace('Contact us |',title + ' |') + `<main id="main" tabindex="-1">
  <div class="document" id="top">
    <a href="../#${id}">← Contact &amp; legal</a>
    <h1>${title}</h1>
    <p class="eyebrow">Policy summary</p>
    ${content}
    <button class="plain-link print-document" hidden>Print summary</button>
    <nav aria-label="Other documents">
      ${other}
    </nav>
  </div>
</main>
<footer class="contact" id="contact"></footer>
</body>
</html>
`);
}
