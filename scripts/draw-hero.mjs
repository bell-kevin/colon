// Draws the mountains and still water at the top of the pages, once at first
// light for the light theme and once under the moon for the dark theme.
// Run `npm run draw` after changing it; the pictures are kept in public/images/.
import { writeFileSync } from 'node:fs';

const W = 2000;
const H = 1000;
const SHORE = 640;

// The same seed always gives the same mountains, by day and by night.
const SEED = 84403;
let seed = SEED;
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

/** The side of each named peak that faces away from the light: from the peak to the foot beside it. */
const shade = ({ line }, peaks) =>
  peaks
    .map(([from, to]) => {
      const way = Math.sign(to - from);
      const top = line.reduce((best, p) => (p[0] >= from - 30 && p[0] <= from + 30 && p[1] < best[1] ? p : best), [0, H]);
      const slope = line.filter((p) => (p[0] - top[0]) * way >= 0 && (to - p[0]) * way >= 0);
      if (way < 0) slope.reverse();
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
      const foothill = [0.3, 0.55, 0.8].map((t, i) => [vx + way * ((i % 2 ? -8 : 14) - 30 * t), vy + (SHORE - vy) * t]);
      return `M${points([...slope, ...foothill, [vx - way * 40, SHORE], ...spine])}Z`;
    })
    .join('');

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
const glints = (center) => {
  let d = '';
  for (let i = 0; i < 90; i += 1) {
    const t = random() ** 1.6;
    const y = SHORE + 6 + t * 330;
    const length = (30 + random() * 150) * (0.5 + t * 1.5);
    const x = center + (random() - 0.5) * 900 * (0.4 + t) - length / 2;
    const h = 0.7 + t * 2.4;
    d += `M${f(x)} ${f(y)}q${f(length / 2)} ${f(-h)} ${f(length)} 0q${f(-length / 2)} ${f(h)} ${f(-length)} 0Z`;
  }
  return d;
};

const rings = [26, 62, 112, 176, 256, 352]
  .map((r, i) => `<ellipse cx="1390" cy="842" rx="${r}" ry="${f(r * 0.17)}" stroke-width="${f(3 - i * 0.36)}" opacity="${f(0.9 - i * 0.14)}"/>`)
  .join('');

const themes = {
  hero: {
    sky: ['#dcebe9', '#f4efe4', '#fbd9bd'],
    glow: ['#fff6e6', '#ffe7c9', '#fbd9bd'],
    light: [600, 500, 430],
    far: ['#a9c5c6', '#e6d9cb'],
    main: ['#5f979b', '#8db4b2', '#d3d6c9'],
    shade: '#1f5d66',
    foot: ['#2f6f76', '#4b878a'],
    trees: '#123f47',
    water: ['#f3d3ba', '#9fbfbd', '#2c6a72', '#0d3b44'],
    glints: ['#fff3e2', 560],
    rings: '#e9f3f0',
    shaded: [[520, 640], [830, 920], [1080, 1150], [1230, 1330], [1400, 1530], [1640, 1790]],
  },
  'hero-night': {
    sky: ['#071720', '#12303c', '#3a5a63'],
    glow: ['#e8f1ea', '#a9c4c4', '#3a5a63'],
    light: [1690, 170, 330],
    far: ['#2c4b56', '#43616a'],
    main: ['#3b626c', '#365a64', '#3d5d66'],
    shade: '#0c2831',
    foot: ['#15363f', '#1b424b'],
    trees: '#071a20',
    water: ['#48676f', '#2b4c56', '#143640', '#0f323b'],
    glints: ['#dcebe6', 1650],
    rings: '#b9d6d3',
    shaded: [[520, 330], [830, 650], [1080, 930], [1230, 1150], [1400, 1335], [1640, 1535]],
    moon: 34,
  },
};

const stops = (colors, places) =>
  colors.map((color, i) => `<stop${places[i] ? ` offset="${places[i]}"` : ''} stop-color="${color}"/>`).join('');

/** Stars, few and faint behind the words on the left, more on the right. */
const stars = () => {
  let out = '';
  for (let i = 0; i < 120; i += 1) {
    const x = random() * W;
    const y = 10 + random() ** 1.4 * 330;
    const size = 0.7 + random() ** 3 * 1.5;
    const strength = (0.25 + random() * 0.6) * (1 - y / 460);
    if (x < 1180 && random() < 0.6) continue;
    out += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(size)}" opacity="${f(x < 1180 ? strength * 0.6 : strength)}"/>`;
  }
  return `<g fill="#eaf3f1">${out}</g>`;
};

for (const [name, theme] of Object.entries(themes)) {
  seed = SEED;
  const far = ridge([[0, 512], [170, 486], [330, 506], [520, 452], [700, 488], [900, 420], [1090, 440], [1300, 386], [1500, 428], [1720, 380], [1880, 430], [2000, 408]], 34);
  const main = ridge([[0, 572], [150, 548], [320, 562], [520, 520], [640, 540], [830, 470], [920, 480], [1080, 330], [1150, 352], [1230, 262], [1330, 330], [1400, 300], [1530, 408], [1640, 372], [1790, 470], [2000, 440]], 46);
  const foot = ridge([[0, 556], [200, 584], [420, 556], [640, 600], [860, 574], [1080, 604], [1320, 566], [1540, 598], [1760, 548], [2000, 520]], 26);
  const land = `<path fill="url(#far)" d="${far.path}"/>
<path fill="url(#main)" d="${main.path}"/>
<path fill="url(#shade)" d="${shade(main, theme.shaded)}"/>
<path fill="url(#foot)" d="${foot.path}"/>
<path fill="${theme.trees}" d="${trees()}"/>`;
  const [lightX, lightY, lightSize] = theme.light;
  const light = `<path fill="${theme.glints[0]}" opacity=".42" d="${glints(theme.glints[1])}"/>`;
  const moon = theme.moon
    ? `${stars()}
<circle cx="${lightX}" cy="${lightY}" r="${theme.moon}" fill="#f3f3e6"/>
<g fill="#cfd8cf" opacity=".55"><circle cx="${lightX - 11}" cy="${lightY - 8}" r="7"/><circle cx="${lightX + 9}" cy="${lightY + 9}" r="9"/><circle cx="${lightX + 10}" cy="${lightY - 14}" r="4"/></g>`
    : '';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="sky" x2="0" y2="1">${stops(theme.sky, [0, '.45', 1])}</linearGradient>
<radialGradient id="glow"><stop stop-color="${theme.glow[0]}"${theme.moon ? ' stop-opacity=".5"' : ''}/><stop offset=".25" stop-color="${theme.glow[1]}" stop-opacity="${theme.moon ? '.24' : '.85'}"/><stop offset="1" stop-color="${theme.glow[2]}" stop-opacity="0"/></radialGradient>
<linearGradient id="far" x2="0" y2="1">${stops(theme.far, [0, 1])}</linearGradient>
<linearGradient id="main" x2="0" y2="1">${stops(theme.main, [0, '.62', 1])}</linearGradient>
<linearGradient id="shade" gradientUnits="userSpaceOnUse" y1="280" x2="0" y2="545"><stop stop-color="${theme.shade}" stop-opacity=".62"/><stop offset="1" stop-color="${theme.shade}" stop-opacity="0"/></linearGradient>
<linearGradient id="foot" x2="0" y2="1">${stops(theme.foot, [0, 1])}</linearGradient>
<linearGradient id="water" x2="0" y2="1">${stops(theme.water, [0, '.22', '.6', 1])}</linearGradient>
<linearGradient id="fade" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".62"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<mask id="m"><rect y="${SHORE}" width="${W}" height="${H - SHORE}" fill="url(#fade)"/></mask>
<g id="land">${land}</g>
</defs>
<rect width="${W}" height="${SHORE + 1}" fill="url(#sky)"/>
<circle cx="${lightX}" cy="${lightY}" r="${lightSize}" fill="url(#glow)"/>${moon}
<use href="#land"/>
<rect y="${SHORE}" width="${W}" height="${H - SHORE}" fill="url(#water)"/>
<g mask="url(#m)"><use href="#land" transform="matrix(1 0 0 -.86 0 ${f(SHORE * 1.86)})"/></g>
${light}
<g fill="none" stroke="${theme.rings}">${rings}</g>
</svg>
`;
  writeFileSync(new URL(`../public/images/${name}.svg`, import.meta.url), svg);
  console.log(`${name}.svg: ${Math.round(svg.length / 1024)} KB`);
}
