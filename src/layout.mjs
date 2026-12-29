import { createHash } from 'node:crypto';
import { site, menu } from './site.mjs';

/** Join a template literal, leaving out empty values and joining lists. */
export const html = (strings, ...values) =>
  strings.reduce((out, part, i) => {
    const value = values[i];
    const text = Array.isArray(value) ? value.join('') : value ?? '';
    return out + part + (text === false ? '' : text);
  }, '');

export const escape = (text) =>
  String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const icons = {
  colors: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',
  phone: '<path d="M6.6 3.5 9 3l2 4.6-2 1.6a12.5 12.5 0 0 0 5.8 5.8l1.6-2 4.6 2-.5 2.4a2.6 2.6 0 0 1-2.7 2.1A15.8 15.8 0 0 1 4.5 6.2a2.6 2.6 0 0 1 2.1-2.7Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7.5 8 6 8-6"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.3l3.5 2"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
};

export const icon = (name) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${icons[name]}</svg>`;

const mark = `<svg class="mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="24" fill="var(--mark)"/><path fill="#8fc0bd" d="m7 27 9-12 5 6 5-9 15 15Z"/><path fill="none" stroke="#fbd9bd" stroke-width="2.6" stroke-linecap="round" d="M10 31.5c3.5-2.4 7-2.4 10.5 0s7 2.4 10.5 0 5-2.2 7-1.6M15 38c3-2 6-2 9 0s6 2 9 0"/></svg>`;

export const callButton = (style = 'solid') =>
  html`<a class="button ${style}" href="${site.phoneLink}">${icon('phone')}Call ${site.phone}</a>`;

export const askButton = (root, style = 'outline', label = 'Request an appointment') =>
  html`<a class="button ${style}" href="${root}contact/#form">${icon('mail')}${label}</a>`;

/** The closing invitation at the foot of most pages. */
export const invitation = (root, title = 'Talk with Lori', text = 'Call with any question, or send a message and she will get back to you.') =>
  html`<section class="invite">
    <div class="wrap invite-row">
      <div>
        <h2>${title}</h2>
        <p>${text}</p>
      </div>
      <div class="buttons">${callButton('light')}${askButton(root, 'ghost')}</div>
    </div>
  </section>`;

/** The title area of every page but the home page. */
export const heading = (root, title, lead, trail) =>
  html`<header class="page-head">
    <div class="wrap">
      ${trail && html`<nav class="trail" aria-label="Breadcrumb"><a href="${root}${trail[0]}">${trail[1]}</a></nav>`}
      <h1>${title}</h1>
      <p class="lead">${lead}</p>
    </div>
  </header>`;

const links = (root, current) =>
  menu.map(
    ([path, label]) =>
      html`<li><a href="${root}${path}"${current === path ? ' aria-current="page"' : current.startsWith(path) ? ' class="here"' : ''}>${label}</a></li>`,
  );

// Runs before anything is drawn, so a visitor who picked light or dark colors
// never sees the other ones first. Without it, the page follows the device.
const early = `document.documentElement.classList.add('js');try{const t=localStorage.getItem('inside-tract-colors');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch{}`;
const earlyHash = createHash('sha256').update(early).digest('base64');

/** The choice between light, dark and the device's own setting. It needs the script, so it is hidden without it. */
const colorChoice = (name) =>
  html`<fieldset class="colors"><legend>Colors</legend><div>${[
    ['auto', 'Auto'],
    ['light', 'Light'],
    ['dark', 'Dark'],
  ].map(([value, label]) => html`<label><input type="radio" name="${name}" value="${value}"${value === 'auto' ? ' checked' : ''}><span>${label}</span></label>`)}</div><p>Auto follows your device.</p></fieldset>`;

const structuredData = (base) =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'HealthAndBeautyBusiness',
    name: site.name,
    alternateName: site.shortName,
    url: base,
    image: `${base}images/share.jpg`,
    telephone: '+1-801-479-5616',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.street,
      addressLocality: site.city,
      addressRegion: site.state,
      postalCode: site.zip,
      addressCountry: 'US',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '17:00',
      },
    ],
  }).replace(/</g, '\\u003c');

/**
 * Wrap a page's content in the shared head, header and footer.
 * `root` is the way back to the home page: relative, so the site works at any
 * address, except on the "not found" page, which can be shown at any depth.
 */
export const layout = (page, { root, base, content }) => {
  const url = base + page.path;
  const title = page.path === '' ? page.title : `${page.title} | ${site.name}`;
  return html`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self'; style-src 'self'; font-src 'self'; script-src 'self' 'sha256-${earlyHash}'; connect-src https://formspree.io; form-action https://formspree.io; base-uri 'none'">
<title>${escape(title)}</title>
<meta name="description" content="${escape(page.description)}">
${page.hidden ? '<meta name="robots" content="noindex">' : html`<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${escape(page.shareTitle ?? page.title)}">
<meta property="og:description" content="${escape(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${base}images/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Mountains at first light over still water, with the name and phone number of ${site.name}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0d3b44">
<meta name="color-scheme" content="light dark">
<script>${early}</script>
<link rel="icon" href="${root}images/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${root}images/icon-180.png">
<link rel="preload" href="${root}fonts/petrona.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${root}fonts/atkinson.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}styles.css">
${page.path === '' && html`<script type="application/ld+json">${structuredData(base)}</script>`}
</head>
<body${page.path === '' ? ' class="home"' : ''}>
<a class="skip" href="#content">Skip to the page</a>
<header class="top">
  <div class="wrap top-row">
    <a class="brand" href="${root || './'}"${page.path === '' ? ' aria-current="page"' : ''}>${mark}<span><strong>${site.shortName}</strong> <span class="brand-long">${site.name}</span></span></a>
    <nav class="wide-menu" aria-label="Main"><ul>${links(root, page.path)}</ul></nav>
    <a class="button solid top-call" href="${site.phoneLink}">${icon('phone')}${site.phone}</a>
    <details class="color-menu">
      <summary aria-label="Colors">${icon('colors')}</summary>
      ${colorChoice('colors')}
    </details>
    <details class="small-menu">
      <summary>Menu</summary>
      <div><nav aria-label="Main"><ul>${links(root, page.path)}</ul></nav>${colorChoice('menu-colors')}</div>
    </details>
  </div>
</header>
<main id="content" tabindex="-1">
${content}
</main>
<footer class="foot">
  <div class="wrap foot-grid">
    <div>
      <p class="foot-name">${site.name}</p>
      <p>${site.shortName}<br>${site.owner}, colon hydrotherapist</p>
    </div>
    <div>
      <h2>Visit</h2>
      <address>${site.street}<br>${site.city}, ${site.state} ${site.zip}</address>
      <p><a href="${site.directions}">Get directions</a></p>
    </div>
    <div>
      <h2>Hours</h2>
      <p>${site.hours.map(([day, time]) => `${day}: ${time}`).join('<br>')}</p>
      <p><a href="${site.phoneLink}">${site.phone}</a></p>
    </div>
    <div>
      <h2>Pages</h2>
      <ul>${menu.map(([path, label]) => html`<li><a href="${root}${path}">${label}</a></li>`)}<li><a href="${root}privacy/">Privacy</a></li></ul>
    </div>
  </div>
  <div class="wrap fine">
    <p>Nothing on this site is medical advice. Our services do not diagnose, treat, cure or prevent any disease, and they do not replace care from a doctor. In an emergency, call 911.</p>
  </div>
</footer>
<nav class="quick" aria-label="Call or write">
  <a href="${site.phoneLink}">${icon('phone')}Call</a>
  <a href="${root}contact/#form">${icon('mail')}Request a visit</a>
</nav>
<script src="${root}colors.js" defer></script>
${page.script && html`<script src="${root}${page.script}" defer></script>`}
</body>
</html>
`;
};
