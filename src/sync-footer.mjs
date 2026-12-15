import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

// Keep the Home footer available at first paint, including on static, script-free pages.
const footerBlock = /<footer class="contact"[^>]*>[\s\S]*?<\/footer>/;
const [footer] = readFileSync('site/index.html', 'utf8').match(footerBlock);
for (const dir of readdirSync('site', { withFileTypes: true })) {
  if (!dir.isDirectory() || !readdirSync(join('site', dir.name)).includes('index.html')) continue;
  const file = join('site', dir.name, 'index.html');
  const source = readFileSync(file, 'utf8');
  const shared = footer.replace(/href="#(?!top")/g, 'href="../#');
  if (!footerBlock.test(source)) throw new Error('Missing contact footer in ' + file);
  const output = source.replace(footerBlock, shared);
  if (source !== output) writeFileSync(file, output);
}
