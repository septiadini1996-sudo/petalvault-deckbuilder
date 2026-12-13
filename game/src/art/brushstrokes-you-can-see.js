// Brushstrokes you can see: painterly surface for every figure. A rough
// turbulence displacement breaks the vector edge, dry-brush speckle sits
// on cloth and fur, and short directional strokes follow each form, so
// the keeper and foes read as painted, not flat storybook shapes.
// Deepened pass: coarser displacement, denser speckle and stronger
// light/shadow strokes, so the paint sits thicker on every figure.

export function brushDefs(id) {
  return `<filter id="rough-${id}" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="4" seed="7" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="9.5"/>
    </filter>
    <pattern id="speck-${id}" width="22" height="19" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="5" r="1.7" fill="rgba(255,246,220,.44)"/>
      <circle cx="13" cy="10" r="1.3" fill="rgba(0,0,0,.40)"/>
      <circle cx="19" cy="4" r="1.5" fill="rgba(255,220,160,.36)"/>
      <circle cx="8" cy="15" r="1.1" fill="rgba(255,236,190,.34)"/>
      <path d="M2 16 q6-3 11 0" stroke="rgba(255,255,255,.30)" stroke-width="2" fill="none"/>
      <path d="M12 18 q5-2 9 1" stroke="rgba(0,0,0,.34)" stroke-width="1.9" fill="none"/>
      <path d="M3 9 q5-2 9 0" stroke="rgba(255,226,170,.28)" stroke-width="1.7" fill="none"/>
    </pattern>`;
}

export function keeperBrushwork() {
  const strokes = [];
  const rows = [
    [52, 150, 30], [48, 172, 38], [46, 194, 44], [70, 158, 26],
    [72, 182, 32], [70, 204, 38], [96, 152, 24], [98, 176, 30],
    [96, 200, 34], [58, 128, 20], [92, 126, 20], [60, 108, 16]
  ];
  for (const [x, y, w] of rows) {
    strokes.push(`<path d="M${x} ${y} q${w / 2} ${-5} ${w} 1" stroke="rgba(190,255,225,.42)" stroke-width="4" fill="none" stroke-linecap="round"/>`);
    strokes.push(`<path d="M${x + 3} ${y + 6} q${w / 2} ${-4} ${w - 6} 1" stroke="rgba(4,40,28,.46)" stroke-width="3.6" fill="none" stroke-linecap="round"/>`);
  }
  return `<g filter="url(#rough-keeper)">${strokes.join('')}
    <path d="M40 214 C48 162 54 122 63 99 L76 92 C70 132 66 176 66 220 C56 220 46 218 40 214Z" fill="rgba(255,236,190,.20)"/>
    <path d="M104 97 C114 122 121 164 126 212 C118 217 110 219 102 220 C104 176 103 134 98 104Z" fill="rgba(3,34,24,.34)"/>
    <path d="M58 148 h50 l-4 46 c-14 6-28 6-42 0Z" fill="rgba(246,234,210,.88)"/>
    <path d="M62 156 q21 8 42 0 M63 172 q20 7 40 0 M64 188 q19 6 38 0" stroke="rgba(146,96,40,.45)" stroke-width="2.4" fill="none"/>
    <path d="M83 154 v40" stroke="rgba(146,96,40,.35)" stroke-width="2.2"/>
    <circle cx="83" cy="172" r="9" fill="none" stroke="#b02020" stroke-width="2.6"/>
    <path d="M83 165 q5 6 0 13 q-6-7 0-13" fill="#d96aa0"/>
    <path d="M44 210 q10 7 22 5 l-2 9 h-24Z M102 215 q12 2 22-5 l4 14 h-24Z" fill="#4a2a14"/>
    <path d="M52 66 q-4 30 4 52 M114 66 q4 30-4 52 M60 44 q-3 34 3 62 M106 44 q3 34-3 62" stroke="rgba(255,205,150,.38)" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M66 88 q17 9 34 0 l-4 13 q-13 6-26 0Z" fill="#b02020"/>
    <path d="M70 96 q13 6 26 0" stroke="#ff9e8a" stroke-width="2.4" fill="none"/>
    <path d="M46 118 q18-8 34-2 M44 142 q20-8 38-2 M46 196 q22-7 42-1 M92 116 q16-5 28 2 M94 166 q15-5 27 1" stroke="rgba(255,240,200,.42)" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M48 130 q18-7 34-1 M50 184 q20-6 38 0 M96 140 q14-4 25 2" stroke="rgba(6,44,30,.4)" stroke-width="4.4" fill="none" stroke-linecap="round"/>
    <rect x="34" y="88" width="102" height="134" fill="url(#speck-keeper)" opacity=".88" clip-path="url(#clip-keeper)"/>
  </g>`;
}

export function foeBrushwork(wolf) {
  const lite = wolf ? 'rgba(196,255,170,.34)' : 'rgba(226,196,255,.36)';
  const dark = wolf ? 'rgba(6,32,12,.42)' : 'rgba(18,6,34,.46)';
  const strokes = [];
  for (let r = 0; r < 6; r++) {
    const y = 92 + r * 13;
    const w = 58 + r * 7;
    strokes.push(`<path d="M${83 - w / 2} ${y} q${w / 2} ${-7} ${w} 0" stroke="${lite}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`);
    strokes.push(`<path d="M${86 - w / 2} ${y + 6} q${w / 2} ${-6} ${w - 8} 0" stroke="${dark}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`);
  }
  const detail = wolf
    ? `<path d="M46 52 l-6-20 M58 46 l-2-18 M120 52 l6-20 M108 46 l2-18" stroke="#0f2c14" stroke-width="5" stroke-linecap="round"/>
       <path d="M52 82 q-8 14-4 28 M114 82 q8 14 4 28" stroke="rgba(220,255,200,.35)" stroke-width="3" fill="none"/>
       <path d="M70 118 q13 7 26 0" stroke="#0b1c0e" stroke-width="3.4" fill="none"/>`
    : `<path d="M48 96 h70 M52 118 h62 M58 140 h50" stroke="rgba(255,233,176,.5)" stroke-width="3"/>
       <path d="M83 66 v96" stroke="rgba(12,4,24,.55)" stroke-width="4"/>
       <circle cx="62" cy="107" r="4" fill="#c9a24d"/><circle cx="104" cy="107" r="4" fill="#c9a24d"/>
       <circle cx="62" cy="129" r="4" fill="#c9a24d"/><circle cx="104" cy="129" r="4" fill="#c9a24d"/>
       <path d="M56 44 q27-14 54 0" stroke="#ffd97a" stroke-width="3.4" fill="none"/>`;
  return `<g filter="url(#rough-foe)">${strokes.join('')}${detail}
    <path d="M38 104 q24-9 46-3 M40 132 q26-8 50-2 M92 98 q20-6 36 1 M94 150 q18-5 32 1" stroke="rgba(255,236,200,.36)" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M42 118 q24-8 46-2 M96 124 q18-5 32 1" stroke="rgba(8,4,18,.44)" stroke-width="4.4" fill="none" stroke-linecap="round"/>
    <rect x="24" y="58" width="118" height="112" fill="url(#speck-foe)" opacity=".84" clip-path="url(#clip-foe)"/>
  </g>`;
}

export function portraitBrushwork() {
  return `<g filter="url(#rough-portrait)">
    <path d="M30 104 q30-16 60 0 M36 92 q24-12 48 0" stroke="rgba(255,240,210,.34)" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <path d="M40 40 q-4 26 2 44 M80 40 q4 26-2 44" stroke="rgba(255,205,150,.4)" stroke-width="2.6" fill="none"/>
    <rect x="20" y="66" width="80" height="52" fill="url(#speck-portrait)" opacity=".68" clip-path="url(#clip-portrait)"/>
  </g>`;
}
