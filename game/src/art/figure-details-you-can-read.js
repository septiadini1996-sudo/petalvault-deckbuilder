// Figure details you can read: costume and character, no paint.
// The brushstroke layer is gone — no turbulence displacement, no
// dry-brush speckle, no directional paint strokes on any figure.
// What stays is what the texture used to carry underneath it:
// the keeper's stitched apron, red scarf and brown shoes, the
// wolf's ear tufts, the knight's riveted plates, portrait hair.
// The warm lantern light and cool shadow the old layer painted
// over the figures are back too, as smooth colour shapes only —
// that light is why the figures felt different without it.

export function keeperDetails() {
  return `<g>
    <path d="M40 214 C48 162 54 122 63 99 L76 92 C70 132 66 176 66 220
      C56 220 46 218 40 214Z" fill="rgba(255,236,190,.20)"/>
    <path d="M104 97 C114 122 121 164 126 212 C118 217 110 219 102 220
      C104 176 103 134 98 104Z" fill="rgba(3,34,24,.34)"/>
    <path d="M58 148 h50 l-4 46 c-14 6-28 6-42 0Z" fill="#f6ead2"/>
    <path d="M62 156 q21 8 42 0 M63 172 q20 7 40 0 M64 188 q19 6 38 0"
      stroke="rgba(146,96,40,.45)" stroke-width="2.4" fill="none"/>
    <path d="M83 154 v40" stroke="rgba(146,96,40,.35)" stroke-width="2.2"/>
    <circle cx="83" cy="172" r="9" fill="none" stroke="#b02020" stroke-width="2.6"/>
    <path d="M83 165 q5 6 0 13 q-6-7 0-13" fill="#d96aa0"/>
    <path d="M44 210 q10 7 22 5 l-2 9 h-24Z M102 215 q12 2 22-5 l4 14 h-24Z"
      fill="#4a2a14"/>
    <path d="M52 66 q-4 30 4 52 M114 66 q4 30-4 52"
      stroke="rgba(255,205,150,.38)" stroke-width="2.6" fill="none"
      stroke-linecap="round"/>
    <path d="M66 88 q17 9 34 0 l-4 13 q-13 6-26 0Z" fill="#b02020"/>
    <path d="M70 96 q13 6 26 0" stroke="#ff9e8a" stroke-width="2.4" fill="none"/>
  </g>`;
}

export function foeDetails(wolf) {
  const light = wolf ? 'rgba(196,255,170,.20)' : 'rgba(226,196,255,.22)';
  const shade = wolf ? 'rgba(6,32,12,.34)' : 'rgba(18,6,34,.38)';
  const modelling = `
      <path d="M30 162 C32 118 46 86 63 70 L76 70 C62 96 56 130 58 168
        C46 167 36 165 30 162Z" fill="${light}"/>
      <path d="M136 162 C134 118 120 86 103 70 L92 70 C104 96 110 130 108 168
        C120 167 130 165 136 162Z" fill="${shade}"/>`;
  if (wolf) {
    return `<g>${modelling}
      <path d="M46 52 l-6-20 M58 46 l-2-18 M120 52 l6-20 M108 46 l2-18"
        stroke="#0f2c14" stroke-width="5" stroke-linecap="round"/>
      <path d="M52 82 q-8 14-4 28 M114 82 q8 14 4 28"
        stroke="rgba(220,255,200,.35)" stroke-width="3" fill="none"/>
      <path d="M70 118 q13 7 26 0" stroke="#0b1c0e" stroke-width="3.4" fill="none"/>
    </g>`;
  }
  return `<g>${modelling}
    <path d="M48 96 h70 M52 118 h62 M58 140 h50"
      stroke="rgba(255,233,176,.5)" stroke-width="3"/>
    <path d="M83 66 v96" stroke="rgba(12,4,24,.55)" stroke-width="4"/>
    <circle cx="62" cy="107" r="4" fill="#c9a24d"/>
    <circle cx="104" cy="107" r="4" fill="#c9a24d"/>
    <circle cx="62" cy="129" r="4" fill="#c9a24d"/>
    <circle cx="104" cy="129" r="4" fill="#c9a24d"/>
    <path d="M56 44 q27-14 54 0" stroke="#ffd97a" stroke-width="3.4" fill="none"/>
  </g>`;
}

export function portraitDetails() {
  return `<g>
    <ellipse cx="46" cy="66" rx="20" ry="34" fill="rgba(255,236,190,.18)"/>
    <ellipse cx="78" cy="66" rx="16" ry="34" fill="rgba(30,10,50,.20)"/>
    <path d="M40 40 q-4 26 2 44 M80 40 q4 26-2 44"
      stroke="rgba(255,205,150,.4)" stroke-width="2.6" fill="none"/>
  </g>`;
}
