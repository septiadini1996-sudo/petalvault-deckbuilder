// Figures with depth: gradient bodies, rim light toward the lantern,
// cast ground shadows, faces and weapons that read at contact-sheet size.
const shade = (id, lit, mid, dark) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${lit}"/>` +
  `<stop offset=".55" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></linearGradient>`;
const shadow = (cx, cy, rx) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="11" fill="rgba(10,4,18,.5)"/>` +
  `<ellipse cx="${cx}" cy="${cy - 2}" rx="${rx * 0.6}" ry="7" fill="rgba(10,4,18,.45)"/>`;

export function keeperFigure() {
  return `<svg viewBox="0 0 200 260" role="img" aria-label="Mira the seedkeeper"><defs>` +
    shade('kcoat', '#3fae7d', '#1f7a55', '#0d4a32') + shade('kskin', '#ffe3c2', '#f4bd8d', '#cf8a52') +
    shade('khat', '#e05252', '#b02020', '#6e0f0f') +
    `<radialGradient id="kglow"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/>` +
    `<stop offset=".45" stop-color="#ffca55" stop-opacity=".45"/><stop offset="1" stop-color="#ffca55" stop-opacity="0"/></radialGradient></defs>` +
    shadow(98, 248, 62) + `<circle cx="158" cy="96" r="52" fill="url(#kglow)"/>` +
    `<path d="M118 74 q52 6 66 34 q-34 2-58-16z" fill="#8f1616"/>` +
    `<path d="M100 92 L52 238 q48 16 96 0 L116 92z" fill="url(#kcoat)" stroke="#07281b" stroke-width="4"/>` +
    `<path d="M84 120 L70 232 M104 118 L104 240 M124 122 L140 230" stroke="rgba(4,32,20,.55)" stroke-width="5" fill="none"/>` +
    `<path d="M62 150 q-6 44 2 82" stroke="#9fe8c4" stroke-width="5" fill="none" opacity=".8"/>` +
    `<path d="M82 128 h40 l8 78 q-28 10-56 0z" fill="#fff3d6" stroke="#8a5a12" stroke-width="3"/>` +
    `<rect x="90" y="168" width="26" height="22" rx="4" fill="#f6dfae" stroke="#8a5a12" stroke-width="2" stroke-dasharray="4 3"/>` +
    `<circle cx="103" cy="179" r="5" fill="#e05252"/><circle cx="94" cy="183" r="3.5" fill="#2e9e6b"/>` +
    `<rect x="72" y="118" width="62" height="12" rx="5" fill="#5b3410"/><rect x="96" y="119" width="15" height="10" rx="2" fill="#e8b93d" stroke="#8a5a12"/>` +
    `<path d="M72 82 q28 16 56 0 l-4 18 q-24 10-48 0z" fill="#c02727" stroke="#6e0f0f" stroke-width="3"/>` +
    `<circle cx="100" cy="94" r="7" fill="#ff5a5a" stroke="#ffd97a" stroke-width="3"/>` +
    `<path d="M122 108 q30-8 36-30" stroke="#14603f" stroke-width="15" fill="none" stroke-linecap="round"/>` +
    `<path d="M78 110 q-26 14-30 38" stroke="#0d4a32" stroke-width="15" fill="none" stroke-linecap="round"/><circle cx="47" cy="150" r="8" fill="url(#kskin)"/>` +
    `<rect x="142" y="62" width="32" height="44" rx="7" fill="#ffe9a8" stroke="#3a2408" stroke-width="4"/>` +
    `<path d="M158 74 q9 12 0 24 q-9-12 0-24z" fill="#ff9a2a"/><circle cx="158" cy="92" r="5" fill="#fff6d8"/>` +
    `<circle cx="100" cy="56" r="30" fill="url(#kskin)" stroke="#7a4a1e" stroke-width="3"/>` +
    `<path d="M72 52 q-4 34 8 52 M128 50 q6 32-4 50" stroke="#4a2a12" stroke-width="9" fill="none" stroke-linecap="round"/>` +
    `<path d="M84 52 l11 4 M116 52 l-11 4" stroke="#3a1e08" stroke-width="4" stroke-linecap="round"/>` +
    `<circle cx="90" cy="62" r="3.6" fill="#241108"/><circle cx="111" cy="62" r="3.6" fill="#241108"/>` +
    `<circle cx="91.5" cy="60.5" r="1.3" fill="#fff"/><circle cx="112.5" cy="60.5" r="1.3" fill="#fff"/>` +
    `<path d="M94 76 q7 4 14 0" stroke="#8f3b2a" stroke-width="3.5" fill="none" stroke-linecap="round"/>` +
    `<circle cx="80" cy="70" r="5" fill="#f49a7a" opacity=".65"/><circle cx="121" cy="70" r="5" fill="#f49a7a" opacity=".65"/>` +
    `<path d="M70 40 L86 2 h28 L130 40z" fill="url(#khat)" stroke="#4a0808" stroke-width="3.5"/>` +
    `<rect x="68" y="34" width="64" height="11" rx="5" fill="#e8b93d" stroke="#8a5a12" stroke-width="2"/>` +
    `<circle cx="100" cy="4" r="8" fill="#ffd97a" stroke="#c98a12" stroke-width="2.5"/>` +
    `<path d="M66 240 h30 l4 9 H62z M108 240 h30 l4 9 h-38z" fill="#4a2a12"/></svg>`;
}

function wolfFigure() {
  return `<svg viewBox="0 0 200 220" role="img" aria-label="Bramble Wolf"><defs>` +
    shade('wfur', '#5b8a3d', '#33551f', '#16290c') + shade('wbelly', '#a8c686', '#6f9a4e', '#3d5c26') + `</defs>` +
    shadow(100, 206, 66) +
    `<path d="M34 130 q-30 8-26 40 q22-4 34-26z" fill="#223d13"/><path d="M58 150 l-8 48 h20 l8-40z" fill="#223d13"/>` +
    `<path d="M36 148 q-6-64 52-80 q58-14 84 34 q14 30-6 52 q-60 22-130-6z" fill="url(#wfur)" stroke="#0c1c05" stroke-width="4"/>` +
    `<path d="M52 84 l-8-22 20 12 M84 70 l-4-24 18 16 M118 68 l4-24 14 20 M148 82 l14-18 6 24" fill="#16290c"/>` +
    `<path d="M56 140 q44 18 92 2 q-8 22-46 24 q-38 0-46-26z" fill="url(#wbelly)" opacity=".85"/>` +
    `<path d="M48 108 q30-16 62-12" stroke="#b7dd8f" stroke-width="5" fill="none" opacity=".7"/>` +
    `<path d="M150 132 q26 2 34-22" stroke="#33551f" stroke-width="17" fill="none" stroke-linecap="round"/>` +
    `<path d="M184 104 l10-14 M188 114 l14-8 M186 124 l15-1" stroke="#f3ead2" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M132 154 l4 46 h20 l-4-44z" fill="#2a4718"/><path d="M134 200 h26 M60 198 h24" stroke="#f3ead2" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M118 66 l-6-34 26 20 M158 60 l12-30 14 28" fill="#223d13" stroke="#0c1c05" stroke-width="3"/>` +
    `<circle cx="146" cy="86" r="38" fill="url(#wfur)" stroke="#0c1c05" stroke-width="4"/>` +
    `<path d="M116 74 l26 8 M176 72 l-24 10" stroke="#0c1c05" stroke-width="7" stroke-linecap="round"/>` +
    `<circle cx="132" cy="88" r="6" fill="#ff2a1a"/><circle cx="162" cy="88" r="6" fill="#ff2a1a"/>` +
    `<circle cx="132" cy="88" r="11" fill="none" stroke="#ff6a4a" stroke-width="2" opacity=".6"/>` +
    `<circle cx="162" cy="88" r="11" fill="none" stroke="#ff6a4a" stroke-width="2" opacity=".6"/>` +
    `<path d="M124 112 q22 14 46 0 l-4 16 q-19 8-38 0z" fill="#4a0d0d"/>` +
    `<path d="M132 114 l5 14 6-13 M156 114 l5 14 6-13 M140 128 l4-9 5 8" fill="#fff6d8"/>` +
    `<ellipse cx="147" cy="104" rx="9" ry="6" fill="#14100c"/>` +
    `<path d="M112 118 q34 18 68 2" stroke="#7a1d1d" stroke-width="9" fill="none"/>` +
    `<circle cx="146" cy="132" r="8" fill="#e8b93d" stroke="#8a5a12" stroke-width="2.5"/>` +
    `<circle cx="122" cy="124" r="4" fill="#ff5a5a"/><circle cx="170" cy="122" r="4" fill="#7ad0ff"/></svg>`;
}

function knightFigure() {
  return `<svg viewBox="0 0 200 220" role="img" aria-label="Thorn Knight"><defs>` +
    shade('kplate', '#8a6ac0', '#5b2a6e', '#2c1238') + shade('ksteel', '#d8d2e8', '#9a92b8', '#5c5478') + `</defs>` +
    shadow(100, 206, 58) +
    `<path d="M64 70 q-40 60-30 132 l22-10 8 12 10-14 6 10 q-14-76 2-124z" fill="#4a0f2a" stroke="#24061a" stroke-width="3"/>` +
    `<path d="M76 148 l-6 50 h24 l6-44z M112 148 l8 50 h24 l-8-50z" fill="url(#ksteel)" stroke="#2c2438" stroke-width="3.5"/>` +
    `<path d="M64 198 h34 M114 198 h36" stroke="#2c2438" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M62 78 q38-18 76 0 l8 76 q-46 18-92 0z" fill="url(#kplate)" stroke="#1c0a28" stroke-width="4"/>` +
    `<path d="M70 84 q-6 36-2 66" stroke="#cdb2f0" stroke-width="6" fill="none" opacity=".8"/>` +
    `<path d="M62 96 h76 M60 128 h80" stroke="#e8b93d" stroke-width="3" opacity=".85"/>` +
    `<path d="M100 100 v34 M100 112 l-14-12 M100 112 l14-12 M100 124 l-12 10 M100 124 l12 10" stroke="#7ad08a" stroke-width="4" fill="none"/>` +
    `<circle cx="100" cy="84" r="8" fill="#1fae7d" stroke="#ffd97a" stroke-width="3"/>` +
    `<path d="M140 92 q30-16 34-44" stroke="#5b2a6e" stroke-width="16" fill="none" stroke-linecap="round"/>` +
    `<path d="M174 50 L196 6" stroke="#e8e2f4" stroke-width="8" stroke-linecap="round"/>` +
    `<path d="M196 6 l-4 18 M164 62 l18-8" stroke="#e8b93d" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M60 94 q-26 18-24 44" stroke="#3d1a4e" stroke-width="16" fill="none" stroke-linecap="round"/>` +
    `<path d="M14 108 h48 v44 q-24 22-48 0z" fill="url(#ksteel)" stroke="#2c2438" stroke-width="4"/>` +
    `<path d="M38 116 v44 M22 128 h32" stroke="#5b2a6e" stroke-width="5"/>` +
    `<circle cx="38" cy="128" r="6" fill="#ff5a5a" stroke="#ffd97a" stroke-width="2.5"/>` +
    `<path d="M100 8 q26 4 30 26 q-30-12-60 0 q4-22 30-26z" fill="#c02727"/>` +
    `<path d="M66 66 a34 38 0 0 1 68 0 l-4 22 h-60z" fill="url(#kplate)" stroke="#1c0a28" stroke-width="4"/>` +
    `<path d="M74 44 q-4 20 0 40" stroke="#cdb2f0" stroke-width="5" fill="none" opacity=".8"/>` +
    `<rect x="78" y="58" width="44" height="9" rx="4.5" fill="#1a0a08"/><rect x="82" y="60.5" width="36" height="4" rx="2" fill="#ff2a1a"/>` +
    `<path d="M100 70 v16 M84 84 h32" stroke="#1c0a28" stroke-width="4"/>` +
    `<circle cx="100" cy="34" r="7" fill="#ff5a5a" stroke="#ffd97a" stroke-width="3"/></svg>`;
}

export function foeFigure(foe) {
  return foe && foe.name && foe.name.includes('Wolf') ? wolfFigure() : knightFigure();
}

const PORTRAITS = {
  mira: { coat: '#1f7a55', hat: '#b02020', skin: '#f4bd8d', hair: '#4a2a12', brow: 'M38 52 l10 4 M82 52 l-10 4', mouth: 'M50 76 q10 6 20 0' },
  nox: { coat: '#2c2a5e', hat: '#1c1a3e', skin: '#d8b8a0', hair: '#14101e', brow: 'M38 50 l10 2 M82 48 l-10 5', mouth: 'M50 78 q12-8 22-2' },
  bram: { coat: '#8a3a12', hat: '#5b3410', skin: '#c98a52', hair: '#2a1608', brow: 'M38 48 q6-4 11 0 M71 48 q6-4 11 0', mouth: 'M48 74 q12 12 24 0' }
};

export function keeperPortrait(who) {
  const p = PORTRAITS[who] || PORTRAITS.mira;
  return `<svg viewBox="0 0 120 120" role="img" aria-label="${who} portrait"><defs>` +
    shade('p' + who, '#ffffff', p.coat, '#12081c') + `</defs>` +
    `<circle cx="60" cy="60" r="56" fill="#2c1238"/><circle cx="60" cy="60" r="56" fill="none" stroke="#e8b93d" stroke-width="4"/>` +
    `<path d="M22 116 q8-34 38-36 q30 2 38 36z" fill="url(#p${who})"/>` +
    `<path d="M44 86 q16 10 32 0 l-3 12 q-13 7-26 0z" fill="#c02727"/>` +
    `<circle cx="60" cy="92" r="5" fill="#ff5a5a" stroke="#ffd97a" stroke-width="2.5"/>` +
    `<circle cx="60" cy="56" r="27" fill="${p.skin}" stroke="#7a4a1e" stroke-width="3"/>` +
    `<path d="M35 52 q-3 28 7 42 M85 50 q5 26-3 42" stroke="${p.hair}" stroke-width="8" fill="none" stroke-linecap="round"/>` +
    `<path d="${p.brow}" stroke="#3a1e08" stroke-width="3.5" fill="none" stroke-linecap="round"/>` +
    `<circle cx="50" cy="60" r="3.2" fill="#241108"/><circle cx="71" cy="60" r="3.2" fill="#241108"/>` +
    `<circle cx="51.4" cy="58.6" r="1.1" fill="#fff"/><circle cx="72.4" cy="58.6" r="1.1" fill="#fff"/>` +
    `<path d="${p.mouth}" stroke="#8f3b2a" stroke-width="3.5" fill="none" stroke-linecap="round"/>` +
    `<path d="M34 38 L46 8 h28 L86 38z" fill="${p.hat}" stroke="#12081c" stroke-width="3"/>` +
    `<rect x="32" y="33" width="56" height="9" rx="4" fill="#e8b93d"/>` +
    `<circle cx="60" cy="8" r="6.5" fill="#ffd97a" stroke="#c98a12" stroke-width="2"/></svg>`;
}
