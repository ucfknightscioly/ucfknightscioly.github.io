// Fails the build if any internal link points to "#" alone or to a page/anchor that doesn't exist in dist/.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = 'dist';
const base = (process.env.BASE || '/').replace(/\/?$/, '/');
const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p);
  }
})(dist);

const ids = new Map();
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  ids.set(f, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

let bad = 0;
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)) {
    if (/^(https?:|mailto:)/.test(href)) continue;
    if (href === '#' || href === '') { console.error(`${relative(dist, f)}: empty link "${href}"`); bad++; continue; }
    let [path, hash] = href.split('#');
    let target = f;
    if (path) {
      if (!path.startsWith(base)) { console.error(`${relative(dist, f)}: link outside base "${href}"`); bad++; continue; }
      const rel = path.slice(base.length);
      const cands = [join(dist, rel), join(dist, rel, 'index.html'), join(dist, rel + '.html')];
      target = cands.find((c) => existsSync(c) && statSync(c).isFile());
      if (!target) { console.error(`${relative(dist, f)}: missing page "${href}"`); bad++; continue; }
    }
    if (hash && target.endsWith('.html') && !ids.get(target)?.has(hash)) {
      console.error(`${relative(dist, f)}: missing anchor "${href}"`); bad++;
    }
  }
}
console.log(bad ? `${bad} broken link(s)` : `Links OK across ${files.length} pages`);
process.exit(bad ? 1 : 0);
