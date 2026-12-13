// Painted figures: layered gradient silhouettes with rim light, cloth folds,
// hair strands and a caged lantern, so the keeper and foes read as expensive
// storybook art at contact-sheet size instead of flat glyph blobs.
import { brushDefs, keeperBrushwork, foeBrushwork, portraitBrushwork } from './brushstrokes-you-can-see.js';
import { keeperLuxury, foeLuxury, portraitLuxury } from './figures-with-jewels-and-velvet.js';
import { foeMenace } from './boss-that-looks-evil.js';

export function keeperPainted() {
  return `<svg viewBox="0 0 170 230" width="170" height="230" aria-label="Mira the seedkeeper">
  <defs>
    <linearGradient id="dress" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2fae83"/><stop offset=".55" stop-color="#177a5c"/>
      <stop offset="1" stop-color="#0b4a38"/></linearGradient>
    <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffd9ae"/><stop offset="1" stop-color="#e8a97c"/></linearGradient>
    <radialGradient id="lamp" cx=".5" cy=".45" r=".65">
      <stop offset="0" stop-color="#fff6cf"/><stop offset=".55" stop-color="#ffd97a"/>
      <stop offset="1" stop-color="#e89b2e"/></radialGradient>
    <linearGradient id="hair" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#6b3a1a"/><stop offset="1" stop-color="#2e1608"/></linearGradient>
    ${brushDefs('keeper')}
    <clipPath id="clip-keeper"><path d="M38 216 C46 160 52 118 62 96 C72 84 94 84 104 96 C114 118 120 160 128 216 C104 226 60 226 38 216Z"/></clipPath>
  </defs>
  <ellipse cx="82" cy="218" rx="52" ry="10" fill="rgba(0,0,0,.45)"/>
  <ellipse cx="82" cy="214" rx="38" ry="7" fill="rgba(255,220,150,.18)"/>
  <path d="M38 216 C46 160 52 118 62 96 C72 84 94 84 104 96 C114 118 120 160 128 216
           C104 226 60 226 38 216Z" fill="url(#dress)"/>
  <path d="M62 96 C58 140 54 180 50 214 M83 92 L83 220 M104 96 C108 140 112 180 116 214"
        stroke="rgba(0,0,0,.28)" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M40 210 C64 220 102 220 126 210" stroke="#ffd97a" stroke-width="4" fill="none"/>
  ${keeperBrushwork()}
  <path d="M58 128 C72 138 94 138 108 128 L106 142 C92 150 74 150 60 142Z" fill="#7a4a12"/>
  <circle cx="83" cy="136" r="8" fill="url(#lamp)" stroke="#5b3410" stroke-width="2.5"/>
  <path d="M83 128 l3 5 6 1 -4 4 1 6 -6-3 -6 3 1-6 -4-4 6-1Z" fill="#fff3d6"/>
  <path d="M60 100 C44 112 34 132 32 152" stroke="url(#skin)" stroke-width="15"
        fill="none" stroke-linecap="round"/>
  <path d="M60 100 C44 112 34 132 32 152" stroke="#177a5c" stroke-width="17"
        fill="none" stroke-linecap="round" stroke-dasharray="0 26 60"/>
  <circle cx="31" cy="156" r="8" fill="url(#skin)"/>
  <path d="M106 100 C124 92 136 78 142 60" stroke="url(#skin)" stroke-width="15"
        fill="none" stroke-linecap="round"/>
  <path d="M106 100 C118 94 128 84 135 70" stroke="#177a5c" stroke-width="17"
        fill="none" stroke-linecap="round"/>
  <circle cx="144" cy="56" r="8" fill="url(#skin)"/>
  <circle cx="146" cy="34" r="30" fill="rgba(255,220,140,.30)"/>
  <path d="M144 48 L146 40" stroke="#5b3410" stroke-width="3"/>
  <path d="M132 40 h28 l-4 30 h-20Z" fill="url(#lamp)" stroke="#5b3410" stroke-width="3"/>
  <path d="M138 40 v30 M146 40 v30 M154 40 v30 M132 55 h27" stroke="#5b3410" stroke-width="2"/>
  <path d="M130 40 q16-12 32 0" fill="#8a5a12"/>
  <path d="M52 66 C46 34 62 18 83 18 C104 18 120 34 114 66 C112 92 118 108 124 122
           C108 116 104 100 104 84 L62 84 C62 100 58 116 42 122 C48 108 54 92 52 66Z"
        fill="url(#hair)"/>
  <ellipse cx="83" cy="62" rx="25" ry="29" fill="url(#skin)"/>
  <path d="M57 54 C60 32 106 32 109 54 C98 42 68 42 57 54Z" fill="url(#hair)"/>
  <path d="M58 50 C70 40 96 40 108 50" stroke="#8a5a2e" stroke-width="3" fill="none"/>
  <circle cx="73" cy="62" r="3.6" fill="#2a1408"/><circle cx="93" cy="62" r="3.6" fill="#2a1408"/>
  <circle cx="74.4" cy="60.6" r="1.2" fill="#fff"/><circle cx="94.4" cy="60.6" r="1.2" fill="#fff"/>
  <path d="M66 54 q7-4 13 0 M87 54 q7-4 13 0" stroke="#4a2a14" stroke-width="2.6"
        fill="none" stroke-linecap="round"/>
  <ellipse cx="64" cy="72" rx="6" ry="3.6" fill="rgba(240,120,130,.55)"/>
  <ellipse cx="102" cy="72" rx="6" ry="3.6" fill="rgba(240,120,130,.55)"/>
  <path d="M76 76 q7 6 14 0" stroke="#a04a3a" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M50 34 C66 12 100 12 116 34 L108 42 C94 28 72 28 58 42Z" fill="#b02020"/>
  <path d="M50 34 C66 12 100 12 116 34" stroke="#ff9e8a" stroke-width="3" fill="none"/>
  <circle cx="83" cy="16" r="8" fill="url(#lamp)" stroke="#8a5a12" stroke-width="2"/>
  <path d="M104 96 C114 130 120 175 124 210" stroke="rgba(255,230,170,.55)"
        stroke-width="4" fill="none" stroke-linecap="round"/>
  ${keeperLuxury()}
  </svg>`;
}

export function foePainted(foe) {
  const wolf = foe.name.includes('Wolf');
  const body = wolf ? '#2e5b26' : '#4a2166';
  const dark = wolf ? '#17351a' : '#2a1140';
  const lite = wolf ? '#5b9e4a' : '#8a5ab8';
  const head = wolf
    ? `<path d="M48 62 L38 26 L64 44 M118 62 L128 26 L102 44" fill="${dark}"/>
       <ellipse cx="83" cy="74" rx="42" ry="36" fill="${body}"/>
       <path d="M58 96 C70 116 96 116 108 96 C100 126 66 126 58 96Z" fill="${dark}"/>
       <ellipse cx="83" cy="104" rx="13" ry="9" fill="#120a18"/>
       <path d="M58 112 l7 12 7-11 M94 112 l7 12 7-11" fill="#fff3d6"/>`
    : `<path d="M83 14 L94 44 L72 44Z" fill="#c9a24d"/>
       <path d="M40 58 C40 30 126 30 126 58 L120 104 C104 122 62 122 46 104Z" fill="${body}"/>
       <path d="M46 66 h74 M52 86 h62" stroke="${lite}" stroke-width="5"/>
       <path d="M83 44 v66" stroke="rgba(255,233,176,.6)" stroke-width="4"/>
       <path d="M58 104 l8 12 8-11 9 12 9-12 8 11 8-12" stroke="#fff3d6"
             stroke-width="5" fill="none" stroke-linejoin="round"/>`;
  return `<svg viewBox="0 0 166 176" width="166" height="176" aria-label="${foe.name}">
  <defs><linearGradient id="fb-${wolf ? 'w' : 'k'}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${lite}"/><stop offset=".5" stop-color="${body}"/>
    <stop offset="1" stop-color="${dark}"/></linearGradient>
    ${brushDefs('foe')}
    <clipPath id="clip-foe"><path d="M28 164 C30 116 44 84 62 68 L104 68 C122 84 136 116 138 164 C106 174 60 174 28 164Z"/></clipPath>
    </defs>
  <ellipse cx="83" cy="166" rx="56" ry="9" fill="rgba(0,0,0,.45)"/>
  <path d="M28 164 C30 116 44 84 62 68 L104 68 C122 84 136 116 138 164
           C106 174 60 174 28 164Z" fill="url(#fb-${wolf ? 'w' : 'k'})"/>
  <path d="M44 158 C50 124 58 100 68 84 M122 158 C116 124 108 100 98 84"
        stroke="rgba(0,0,0,.30)" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M36 96 l-16-20 M48 82 l-8-26 M130 96 l16-20 M118 82 l8-26"
        stroke="${dark}" stroke-width="8" stroke-linecap="round"/>
  <circle cx="20" cy="74" r="5" fill="#ff9ecb"/><circle cx="146" cy="74" r="5" fill="#ff9ecb"/>
  ${foeBrushwork(wolf)}
  ${head}
  <circle cx="66" cy="72" r="8" fill="#ffd97a"/><circle cx="100" cy="72" r="8" fill="#ffd97a"/>
  <circle cx="66" cy="72" r="3.4" fill="#2a1408"/><circle cx="100" cy="72" r="3.4" fill="#2a1408"/>
  <path d="M56 60 l18 6 M110 60 l-18 6" stroke="#120a18" stroke-width="5" stroke-linecap="round"/>
  <path d="M118 84 C128 112 134 140 136 160" stroke="rgba(255,230,170,.45)"
        stroke-width="4" fill="none" stroke-linecap="round"/>
  ${foeLuxury(wolf)}
  ${foeMenace(wolf)}
  </svg>`;
}

export function keeperPortrait(kind) {
  const palettes = {
    mira: ['#177a5c', '#b02020', '#ffd9ae'],
    nox: ['#3a2166', '#8a5ab8', '#e8c8f0'],
    bram: ['#8a3a12', '#e07a2a', '#f2c49b']
  };
  const [cloth, accent, skin] = palettes[kind] || palettes.mira;
  return `<svg viewBox="0 0 120 120" width="104" height="104" aria-label="${kind} portrait">
  <defs>${brushDefs('portrait')}
    <clipPath id="clip-portrait"><path d="M22 116 C28 88 40 76 60 76 C80 76 92 88 98 116Z"/></clipPath></defs>
  <circle cx="60" cy="60" r="56" fill="#2a1440"/>
  <circle cx="60" cy="60" r="52" fill="none" stroke="#c9a24d" stroke-width="3"/>
  <path d="M22 116 C28 88 40 76 60 76 C80 76 92 88 98 116Z" fill="${cloth}"/>
  ${portraitBrushwork()}
  <path d="M34 84 C30 46 42 26 60 26 C78 26 90 46 86 84 C78 74 76 62 76 52 L44 52
           C44 62 42 74 34 84Z" fill="#2e1608"/>
  <ellipse cx="60" cy="56" rx="19" ry="22" fill="${skin}"/>
  <path d="M41 48 C46 32 74 32 79 48 C70 39 50 39 41 48Z" fill="#2e1608"/>
  <circle cx="53" cy="56" r="2.8" fill="#2a1408"/><circle cx="67" cy="56" r="2.8" fill="#2a1408"/>
  <path d="M54 66 q6 5 12 0" stroke="#a04a3a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M36 34 C48 16 72 16 84 34 L78 40 C68 29 52 29 42 40Z" fill="${accent}"/>
  <circle cx="60" cy="20" r="6" fill="#ffd97a" stroke="#8a5a12" stroke-width="2"/>
  <circle cx="60" cy="92" r="7" fill="#ffd97a" stroke="#8a5a12" stroke-width="2.5"/>
  ${portraitLuxury()}
  </svg>`;
}
