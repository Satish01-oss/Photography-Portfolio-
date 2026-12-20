import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

// Keep the Home footer available at first paint, including on static, script-free pages.
const footerBlock = /<footer class="contact"[^>]*>[\s\S]*?<\/footer>/;
const [footer] = readFileSync('site/index.html', 'utf8').match(footerBlock);

function syncDirectory(directory, depth = 0) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      syncDirectory(path, depth + 1);
    } else if (depth && entry.name === 'index.html') {
      const source = readFileSync(path, 'utf8');
      if (!footerBlock.test(source)) throw new Error('Missing contact footer in ' + path);
      const shared = footer.replaceAll('href="contact/', 'href="' + '../'.repeat(depth) + 'contact/')
        .replace(/href="#(?!top")/g, 'href="' + '../'.repeat(depth) + '#');
      const output = source.replace(footerBlock, shared);
      if (source !== output) writeFileSync(path, output);
    }
  }
}

syncDirectory('site');
