// Builds the whole site into dist/. Needs Node only, no packages.
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { layout } from '../src/layout.mjs';
import home from '../src/pages/home.mjs';
import services from '../src/pages/services.mjs';
import colonHydrotherapy from '../src/pages/colon-hydrotherapy.mjs';
import ionicFootBath from '../src/pages/ionic-foot-bath.mjs';
import asyraFeedback from '../src/pages/asyra-feedback.mjs';
import about from '../src/pages/about.mjs';
import beforeYouBook from '../src/pages/before-you-book.mjs';
import reviews from '../src/pages/reviews.mjs';
import contact from '../src/pages/contact.mjs';
import privacy from '../src/pages/privacy.mjs';
import notFound from '../src/pages/not-found.mjs';

const pages = [home, services, colonHydrotherapy, ionicFootBath, asyraFeedback, about, beforeYouBook, reviews, contact, privacy, notFound];

// The site's full address, for search engines and link previews. On GitHub it
// follows the repository's name, so a rename needs no change here.
const [owner, repo] = (process.env.GITHUB_REPOSITORY || 'bell-kevin/colon').split('/');
const base = process.env.SITE_URL || `https://${owner}.github.io/${repo}/`;

const here = fileURLToPath(new URL('..', import.meta.url));
const dist = join(here, 'dist');

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(join(here, 'public'), dist, { recursive: true });

// The dark colors are written once in styles.css, for visitors who pick them.
// Repeat them here for devices that are set to dark.
const styles = await readFile(join(here, 'src/styles.css'), 'utf8');
const dark = styles.match(/@media screen \{\s*:root\[data-theme="dark"\] (\{[^}]*\})\s*\}\n/);
if (!dark) throw new Error('styles.css has no dark colors');
const followDevice = `@media screen and (prefers-color-scheme: dark) {\n  :root:not([data-theme="light"]) ${dark[1]}\n}\n`;
await writeFile(join(dist, 'styles.css'), styles.replace(dark[0], (block) => block + followDevice));

await cp(join(here, 'src/colors.js'), join(dist, 'colors.js'));
await cp(join(here, 'src/form.js'), join(dist, 'form.js'));

for (const page of pages) {
  const file = page.path === '' || page.path.endsWith('/') ? `${page.path}index.html` : page.path;
  const root = page.hidden ? new URL(base).pathname : '../'.repeat(file.split('/').length - 1);
  const out = join(dist, file);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, layout(page, { root, base, content: page.content({ root }) }));
}

const listed = pages.filter((page) => !page.hidden).map((page) => `<url><loc>${base}${page.path}</loc></url>`);
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${listed.join('')}</urlset>\n`,
);
await writeFile(join(dist, '.nojekyll'), '');

console.log(`Built ${pages.length} pages into dist/ for ${base}`);
