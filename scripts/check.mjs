// Checks the built site: every link leads somewhere, every page has what
// search engines and screen readers need, nothing loads from another site,
// and no health claim that cannot be backed up slips back in.
import { readdir, readFile, stat } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist', import.meta.url));
const problems = [];

const files = (await readdir(dist, { recursive: true })).filter((name) => name.endsWith('.html'));
const pages = new Map();
for (const name of files) pages.set(join(dist, name), await readFile(join(dist, name), 'utf8'));

const home = pages.get(join(dist, 'index.html')) ?? '';
const base = new URL(home.match(/rel="canonical" href="([^"]+)"/)?.[1] ?? 'https://example.invalid/');

// Words the site must not use about the services. Say what a service is and
// what it is like, not what it does for someone's health.
const claims = [
  /FDA[- ]approved/i,
  /\bdetoxif/i,
  /\btoxic\b/i,
  /\bheal(s|ing)\b/i,
  /\bcures?\b(?! or prevent)/i,
  /\bboosts?\b/i,
  /immune system/i,
  /\bproven\b(?! diagnostic)/i,
  /life[- ]changing/i,
  /[\u2013\u2014]/,
];

const exists = (path) => stat(path).then((s) => s.isFile(), () => false);
const titles = new Map();

for (const [file, page] of pages) {
  const name = relative(dist, file);
  const fail = (text) => problems.push(`${name}: ${text}`);

  const title = page.match(/<title>([^<]*)<\/title>/)?.[1];
  if (!title) fail('has no title');
  else if (titles.has(title)) fail(`has the same title as ${titles.get(title)}`);
  titles.set(title, name);

  const description = page.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  if (description.length < 20 || description.length > 175) fail(`has a description of ${description.length} characters`);
  if ((page.match(/<h1[ >]/g) ?? []).length !== 1) fail('needs exactly one main heading');
  for (const image of page.match(/<img [^>]*>/g) ?? []) if (!/ alt="/.test(image)) fail(`has a picture with no alt text: ${image}`);

  const ids = [...page.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  for (const id of ids) if (ids.indexOf(id) !== ids.lastIndexOf(id)) fail(`uses the id "${id}" twice`);

  for (const [, kind, link] of page.matchAll(/ (href|src|action)="([^"]*)"/g)) {
    if (/^(tel:|mailto:)/.test(link)) continue;
    if (/^https:/.test(link) && !link.startsWith(base.href)) {
      if (kind === 'src') fail(`loads something from another site: ${link}`);
      continue;
    }
    if (/^http:/.test(link)) {
      if (!link.startsWith(base.href)) fail(`has a link that is not secure: ${link}`);
      continue;
    }
    const [path, hash] = link.replace(base.href, base.pathname).split('#');
    let target = path.startsWith('/') ? join(dist, path.slice(base.pathname.length)) : resolve(dirname(file), path || '.');
    if (path === '' && link.startsWith('#')) target = file;
    else if (path === '' || path === './' || path.endsWith('/')) target = join(target, 'index.html');
    if (!(await exists(target))) fail(`has a link that leads nowhere: ${link}`);
    else if (hash && !pages.get(target)?.includes(` id="${hash}"`)) fail(`has a link to a missing part of a page: ${link}`);
  }

  // Titles of cited sources are left out: they are other people's words.
  const text = page
    .replace(/<section class="sources"[\s\S]*?<\/section>/, '')
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '')
    .replace(/<[^>]+>/g, ' ');
  for (const claim of claims) {
    const found = `${text} ${description}`.match(claim);
    if (found) fail(`says "${found[0]}"`);
  }
}

for (const image of ['images/share.jpg', 'images/icon-180.png', 'sitemap.xml']) if (!(await exists(join(dist, image)))) problems.push(`${image} is missing`);

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`Checked ${pages.size} pages: no problems.`);
