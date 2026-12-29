// The drawings on the service pages and cards. Their colors come from
// styles.css, so each one has a light and a dark version.
const drawings = {
  water: (style) => `<svg class="${style}" viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
<defs>
<linearGradient id="pw-w" x2="0" y2="1"><stop stop-color="var(--p-water-1)"/><stop offset=".5" stop-color="var(--p-water-2)"/><stop offset="1" stop-color="var(--p-water-3)"/></linearGradient>
<linearGradient id="pw-d" x1=".2" x2=".8" y2="1"><stop stop-color="#fdf3e6"/><stop offset=".55" stop-color="#b9d9d6"/><stop offset="1" stop-color="#5d9ea0"/></linearGradient>
<radialGradient id="pw-g" cx=".5" cy=".5" r=".5"><stop stop-color="#fbd9bd" stop-opacity=".75"/><stop offset="1" stop-color="#fbd9bd" stop-opacity="0"/></radialGradient>
</defs>
<rect width="800" height="520" fill="url(#pw-w)"/>
<ellipse cx="400" cy="372" rx="420" ry="120" fill="url(#pw-g)"/>
<g fill="none" stroke="#eef6f3">
<ellipse cx="400" cy="378" rx="58" ry="15" stroke-width="5"/>
<ellipse cx="400" cy="378" rx="122" ry="32" stroke-width="4" opacity=".8"/>
<ellipse cx="400" cy="378" rx="200" ry="53" stroke-width="3.2" opacity=".58"/>
<ellipse cx="400" cy="378" rx="292" ry="77" stroke-width="2.5" opacity=".4"/>
<ellipse cx="400" cy="378" rx="398" ry="105" stroke-width="2" opacity=".25"/>
</g>
<path fill="#123f47" opacity=".16" d="M342 384a58 11 0 0 0 116 0 58 11 0 0 0-116 0Z"/>
<path fill="url(#pw-d)" d="M400 92c10 58 66 98 66 154a66 66 0 0 1-132 0c0-56 56-96 66-154Z"/>
<path fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85" d="M356 250a45 45 0 0 0 27 41"/>
</svg>`,
  'foot-bath': (style) => `<svg class="${style}" viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
<defs>
<linearGradient id="pf-r" x2="0" y2="1"><stop stop-color="var(--p-wall-1)"/><stop offset="1" stop-color="var(--p-wall-2)"/></linearGradient>
<linearGradient id="pf-b" x2="1"><stop stop-color="var(--p-bowl-1)"/><stop offset=".6" stop-color="var(--p-bowl-2)"/><stop offset="1" stop-color="var(--p-bowl-3)"/></linearGradient>
<linearGradient id="pf-v" x2="0" y2="1"><stop stop-color="#5d9ea0"/><stop offset="1" stop-color="#a9cfcb"/></linearGradient>
</defs>
<rect width="800" height="520" fill="url(#pf-r)"/>
<path fill="var(--p-table)" d="M0 398h800v122H0Z"/>
<ellipse cx="392" cy="452" rx="276" ry="26" fill="var(--p-table-shadow)" opacity=".32"/>
<path fill="url(#pf-b)" d="M116 250c6 128 88 202 270 202s264-74 270-202Z"/>
<path fill="var(--p-bowl-shade)" opacity=".45" d="M656 250c-6 128-88 202-270 202 120-14 196-80 206-202Z"/>
<ellipse cx="386" cy="250" rx="270" ry="62" fill="var(--p-rim)"/>
<ellipse cx="386" cy="254" rx="246" ry="50" fill="url(#pf-v)"/>
<g fill="none" stroke="#f2faf8" stroke-linecap="round"><ellipse cx="350" cy="258" rx="46" ry="9" stroke-width="3.5"/><ellipse cx="350" cy="258" rx="98" ry="20" stroke-width="2.8" opacity=".7"/><ellipse cx="350" cy="258" rx="158" ry="32" stroke-width="2.2" opacity=".45"/></g>
<g><path fill="#f7a58f" d="m604 430 22-46 44-8 26 34-12 34-52 8Z"/><path fill="#fbc9b8" d="m626 384 44-8-12 34-32 14Z"/><path fill="#de8470" d="m658 410 38 0-12 34-40 6Z"/><path fill="#f7a58f" d="m694 446 14-26 28 0 14 24-14 18-34 0Z"/><path fill="#fbc9b8" d="m708 420 28 0-10 18-20 4Z"/><path fill="#de8470" d="m726 438 24 6-14 18-20 0Z"/></g>
<g fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".62"><path d="M300 176c-22-26 22-44 0-74"/><path d="M386 160c-24-30 24-50 0-84"/><path d="M472 176c-22-26 22-44 0-74"/></g>
</svg>`,
  sensors: (style) => `<svg class="${style}" viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
<defs>
<linearGradient id="ps-k" x2="0" y2="1"><stop stop-color="var(--p-room-1)"/><stop offset="1" stop-color="var(--p-room-2)"/></linearGradient>
<linearGradient id="ps-m" x2="1"><stop stop-color="#f8faf9"/><stop offset=".35" stop-color="#dfe9e7"/><stop offset=".75" stop-color="#8fb0b0"/><stop offset="1" stop-color="#b9cfcd"/></linearGradient>
<linearGradient id="ps-e" x2="1"><stop stop-color="var(--p-dark-2)"/><stop offset="1" stop-color="var(--p-dark-1)"/></linearGradient>
</defs>
<rect width="800" height="520" fill="url(#ps-k)"/>
<path fill="var(--p-desk)" d="M0 430h800v90H0Z"/>
<g fill="none" stroke-linecap="round" stroke-width="9"><path stroke="var(--p-dark-1)" d="M318 408c-6 62-128 34-196 58-46 16-70 30-140 26"/><path stroke="var(--p-dark-1)" d="M492 408c8 62 118 30 188 56 44 16 80 30 140 24"/></g>
<g transform="rotate(-9 318 250)"><ellipse cx="322" cy="418" rx="50" ry="9" fill="var(--p-dark-1)" opacity=".15"/><rect x="280" y="112" width="76" height="230" rx="30" fill="url(#ps-m)"/><rect x="284" y="326" width="68" height="72" rx="14" fill="url(#ps-e)"/><rect x="304" y="394" width="28" height="20" rx="6" fill="var(--p-dark-1)"/><rect x="292" y="140" width="9" height="160" rx="4.5" fill="#fff" opacity=".8"/></g>
<g transform="rotate(9 492 250)"><ellipse cx="490" cy="418" rx="50" ry="9" fill="var(--p-dark-1)" opacity=".15"/><rect x="454" y="112" width="76" height="230" rx="30" fill="url(#ps-m)"/><rect x="458" y="326" width="68" height="72" rx="14" fill="url(#ps-e)"/><rect x="478" y="394" width="28" height="20" rx="6" fill="var(--p-dark-1)"/><rect x="466" y="140" width="9" height="160" rx="4.5" fill="#fff" opacity=".8"/></g>
</svg>`,
};

export const picture = (name, style = '') => drawings[name](style);
