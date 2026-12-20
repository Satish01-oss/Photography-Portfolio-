import { readFileSync, writeFileSync } from 'node:fs';

// Build the popup from the published article so it also works from a local file.
const indexPath = 'site/blog/index.html';
const journal = readFileSync(indexPath, 'utf8');
const article = readFileSync('site/blog/maternity-photoshoot-guide/index.html', 'utf8');
const slot = /<!-- guide:start -->[\s\S]*?<!-- guide:end -->/;
const intro = article.match(/<p class="reader-deck">[\s\S]*?<p class="reader-byline">.*?<\/p>/);
const body = article.match(/<div class="reader-copy">([\s\S]*?<p class="reader-source">.*?<\/p>)/);

if (!intro || !body || !slot.test(journal)) {
  throw new Error('Missing Journal popup or maternity guide content');
}

const sections = body[1].trim()
  .replaceAll('../../img/', '../img/')
  .replaceAll('<h2 ', '<h3 ')
  .replaceAll('</h2>', '</h3>');
// Keep the standalone fallback and new-tab behaviour aligned with the dialog.
if (/<a\b(?=[^>]*\bdata-read\b)[^>]*href="[^"]*#/.test(journal)) {
  throw new Error('Journal reader links must open at the beginning of the article');
}
const content = [intro[0], sections].join('\n      ');
const output = journal.replace(slot, () => '<!-- guide:start -->\n      ' + content + '\n      <!-- guide:end -->');
if (journal !== output) writeFileSync(indexPath, output);
