// Draws the mountains and still water at the top of the home page.
// Run `npm run draw` after changing it; the picture it writes is kept in public/images/.
import { writeFileSync } from 'node:fs';

const W = 2000;
const H = 1000;
const SHORE = 640;

// The same seed always gives the same mountains.
let seed = 84403;
const random = () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

const f = (n) => Math.round(n * 10) / 10;
const points = (list) => list.map(([x, y]) => `${f(x)} ${f(y)}`).join('L');

/** Roughen a line of [x, y] points by moving the middle of every segment. */
const roughen = (line, amount, passes) => {
  let out = line;
  for (let pass = 0; pass < passes; pass += 1) {
    out = out.flatMap((point, i) => {
      const next = out[i + 1];
      if (!next) return [point];
      const middle = [
        (point[0] + next[0]) / 2 + (random() - 0.5) * (next[0] - point[0]) * 0.3,
        (point[1] + next[1]) / 2 + (random() - 0.5) * amount,
      ];
      return [point, middle];
    });
    amount *= 0.52;
  }
  return out;
};

const ridge = (peaks, amount, passes = 4) => {
  const line = roughen(peaks, amount, passes);
  return { line, path: `M0 ${SHORE}L${points(line)}L${W} ${SHORE}Z` };
};

/** The side of each named peak that faces away from the sun, which is low on the left. */
const shade = ({ line }, peaks) =>
  peaks
    .map(([from, to]) => {
      const top = line.reduce((best, p) => (p[0] >= from - 30 && p[0] <= from + 30 && p[1] < best[1] ? p : best), [0, H]);
      const slope = line.filter((p) => p[0] >= top[0] && p[0] <= to);
      const spine = [];
      const steps = 9;
      for (let s = steps; s > 0; s -= 1) {
        const t = s / steps;
        spine.push([
          top[0] + (to - from) * 0.34 * t + (s % 2 ? 1 : -0.7) * (to - from) * (0.05 + 0.07 * random()) * (0.35 + t),
          top[1] + (SHORE - top[1]) * t,
        ]);
      }
      const [vx, vy] = slope[slope.length - 1];
      const foothill = [0.3, 0.55, 0.8].map((t, i) => [vx + (i % 2 ? -8 : 14) - 30 * t, vy + (SHORE - vy) * t]);
      return `M${points([...slope, ...foothill, [vx - 40, SHORE], ...spine])}Z`;
    })
    .join('');

const far = ridge([[0, 512], [170, 486], [330, 506], [520, 452], [700, 488], [900, 420], [1090, 440], [1300, 386], [1500, 428], [1720, 380], [1880, 430], [2000, 408]], 34);
const main = ridge([[0, 572], [150, 548], [320, 562], [520, 520], [640, 540], [830, 470], [920, 480], [1080, 330], [1150, 352], [1230, 262], [1330, 330], [1400, 300], [1530, 408], [1640, 372], [1790, 470], [2000, 440]], 46);
const foot = ridge([[0, 556], [200, 584], [420, 556], [640, 600], [860, 574], [1080, 604], [1320, 566], [1540, 598], [1760, 548], [2000, 520]], 26);

/** Conifers along the shore: thick on both sides, thinning out toward the middle. */
const trees = () => {
  let d = `M0 ${SHORE}`;
  let x = -10;
  let grove = 1;
  while (x < W) {
    const edge = Math.min(1, Math.abs(x / W - 0.44) * 2.1);
    if (random() < 0.12) grove = 0.35 + random() * 0.85;
    const height = 7 + edge ** 1.8 * 74 * grove * (0.55 + random() * 0.6);
    const half = 2.6 + height * 0.15;
    const base = SHORE - 4 - edge * 6;
    const top = base - height;
    d += `L${f(x)} ${f(base)}L${f(x + half * 0.62)} ${f(base - height * 0.42)}L${f(x + half * 0.42)} ${f(base - height * 0.42)}`;
    d += `L${f(x + half)} ${f(top)}L${f(x + half * 1.58)} ${f(base - height * 0.42)}L${f(x + half * 1.38)} ${f(base - height * 0.42)}L${f(x + half * 2)} ${f(base)}`;
    x += half * (0.9 + random() * 1.5);
  }
  return `${d}L${W} ${SHORE}Z`;
};

/** Thin bands of light lying on the water, closer together near the shore. */
const glints = () => {
  let d = '';
  for (let i = 0; i < 90; i += 1) {
    const t = random() ** 1.6;
    const y = SHORE + 6 + t * 330;
    const length = (30 + random() * 150) * (0.5 + t * 1.5);
    const x = 560 + (random() - 0.5) * 900 * (0.4 + t) - length / 2;
    const h = 0.7 + t * 2.4;
    d += `M${f(x)} ${f(y)}q${f(length / 2)} ${f(-h)} ${f(length)} 0q${f(-length / 2)} ${f(h)} ${f(-length)} 0Z`;
  }
  return d;
};

const rings = [26, 62, 112, 176, 256, 352]
  .map((r, i) => `<ellipse cx="1390" cy="842" rx="${r}" ry="${f(r * 0.17)}" stroke-width="${f(3 - i * 0.36)}" opacity="${f(0.9 - i * 0.14)}"/>`)
  .join('');

const land = `<path fill="url(#far)" d="${far.path}"/>
<path fill="url(#main)" d="${main.path}"/>
<path fill="url(#shade)" d="${shade(main, [[520, 640], [830, 920], [1080, 1150], [1230, 1330], [1400, 1530], [1640, 1790]])}"/>
<path fill="url(#foot)" d="${foot.path}"/>
<path fill="#123f47" d="${trees()}"/>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#dcebe9"/><stop offset=".45" stop-color="#f4efe4"/><stop offset="1" stop-color="#fbd9bd"/></linearGradient>
<radialGradient id="sun"><stop stop-color="#fff6e6"/><stop offset=".25" stop-color="#ffe7c9" stop-opacity=".85"/><stop offset="1" stop-color="#fbd9bd" stop-opacity="0"/></radialGradient>
<linearGradient id="far" x2="0" y2="1"><stop stop-color="#a9c5c6"/><stop offset="1" stop-color="#e6d9cb"/></linearGradient>
<linearGradient id="main" x2="0" y2="1"><stop stop-color="#5f979b"/><stop offset=".62" stop-color="#8db4b2"/><stop offset="1" stop-color="#d3d6c9"/></linearGradient>
<linearGradient id="shade" gradientUnits="userSpaceOnUse" y1="280" x2="0" y2="545"><stop stop-color="#1f5d66" stop-opacity=".62"/><stop offset="1" stop-color="#1f5d66" stop-opacity="0"/></linearGradient>
<linearGradient id="foot" x2="0" y2="1"><stop stop-color="#2f6f76"/><stop offset="1" stop-color="#4b878a"/></linearGradient>
<linearGradient id="water" x2="0" y2="1"><stop stop-color="#f3d3ba"/><stop offset=".22" stop-color="#9fbfbd"/><stop offset=".6" stop-color="#2c6a72"/><stop offset="1" stop-color="#0d3b44"/></linearGradient>
<linearGradient id="fade" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".62"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<mask id="m"><rect y="${SHORE}" width="${W}" height="${H - SHORE}" fill="url(#fade)"/></mask>
<g id="land">${land}</g>
</defs>
<rect width="${W}" height="${SHORE + 1}" fill="url(#sky)"/>
<circle cx="600" cy="500" r="430" fill="url(#sun)"/>
<use href="#land"/>
<rect y="${SHORE}" width="${W}" height="${H - SHORE}" fill="url(#water)"/>
<g mask="url(#m)"><use href="#land" transform="matrix(1 0 0 -.86 0 ${f(SHORE * 1.86)})"/></g>
<path fill="#fff3e2" opacity=".42" d="${glints()}"/>
<g fill="none" stroke="#e9f3f0">${rings}</g>
</svg>
`;

writeFileSync(new URL('../public/images/hero.svg', import.meta.url), svg);
console.log(`hero.svg: ${Math.round(svg.length / 1024)} KB`);
