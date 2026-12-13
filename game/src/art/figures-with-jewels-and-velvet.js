// Figures with jewels and velvet: the luxury layer over the painted
// silhouettes. Gold circlet gems, a velvet shoulder cape, a brooch at
// the scarf and lantern rays for the keeper; a jewelled collar and
// bell for the wolf, crown gems and a cape clasp for the knight —
// expensive at contact-sheet size, drawn, never pasted.
export function keeperLuxury() {
  return `<g>
    <path d="M58 92 C44 104 36 138 38 176 C46 150 54 122 64 104Z" fill="#5b1030"/>
    <path d="M108 92 C122 104 130 138 128 176 C120 150 112 122 102 104Z" fill="#5b1030"/>
    <path d="M58 92 C44 104 36 138 38 176 M108 92 C122 104 130 138 128 176"
      stroke="#ffd97a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M60 96 q23 12 46 0" stroke="#ffd97a" stroke-width="4" fill="none"/>
    <circle cx="83" cy="104" r="7" fill="#b02020" stroke="#ffd97a" stroke-width="2.5"/>
    <path d="M83 99 l3 5 -3 5 -3-5Z" fill="#ff9ecb"/>
    <circle cx="66" cy="38" r="3.4" fill="#ff9ecb" stroke="#ffd97a" stroke-width="1.6"/>
    <circle cx="83" cy="33" r="4" fill="#7ad9a8" stroke="#ffd97a" stroke-width="1.6"/>
    <circle cx="100" cy="38" r="3.4" fill="#9ecbff" stroke="#ffd97a" stroke-width="1.6"/>
    <path d="M146 6 v10 M124 14 l7 7 M168 14 l-7 7 M118 34 h10 M164 34 h10"
      stroke="rgba(255,217,122,.75)" stroke-width="3" stroke-linecap="round"/>
    <path d="M44 206 q39 12 78 0" stroke="#ffd97a" stroke-width="3" fill="none"/>
    <circle cx="56" cy="209" r="2.6" fill="#ff9ecb"/>
    <circle cx="83" cy="213" r="2.6" fill="#7ad9a8"/>
    <circle cx="110" cy="209" r="2.6" fill="#9ecbff"/>
  </g>`;
}

export function foeLuxury(wolf) {
  if (wolf) {
    return `<g>
      <path d="M52 116 q31 14 62 0 l-3 13 q-28 11-56 0Z" fill="#7a1d1d"/>
      <path d="M52 116 q31 14 62 0" stroke="#ffd97a" stroke-width="3.4" fill="none"/>
      <circle cx="83" cy="134" r="8" fill="#ffd97a" stroke="#8a5a12" stroke-width="2.5"/>
      <path d="M78 137 q5 4 10 0" stroke="#8a5a12" stroke-width="2.4" fill="none"/>
      <circle cx="62" cy="124" r="3" fill="#9ecbff"/>
      <circle cx="104" cy="124" r="3" fill="#ff9ecb"/>
      <path d="M44 66 l10 8 M122 66 l-10 8" stroke="rgba(255,243,214,.65)"
        stroke-width="3" stroke-linecap="round"/>
    </g>`;
  }
  return `<g>
    <circle cx="83" cy="30" r="5" fill="#b02020" stroke="#ffd97a" stroke-width="2"/>
    <circle cx="66" cy="40" r="3.6" fill="#7ad9a8" stroke="#ffd97a" stroke-width="1.6"/>
    <circle cx="100" cy="40" r="3.6" fill="#9ecbff" stroke="#ffd97a" stroke-width="1.6"/>
    <path d="M83 14 C92 4 104 2 112 8 C102 10 94 16 90 26Z" fill="#b02020"/>
    <path d="M40 104 C34 132 36 152 42 166 L58 158 C50 140 48 120 52 106Z" fill="#5b1030"/>
    <path d="M126 104 C132 132 130 152 124 166 L108 158 C116 140 118 120 114 106Z" fill="#5b1030"/>
    <circle cx="83" cy="118" r="7" fill="#7ad9a8" stroke="#ffd97a" stroke-width="2.5"/>
    <path d="M83 113 l3 5 -3 5 -3-5Z" fill="#eafff2"/>
  </g>`;
}

export function portraitLuxury() {
  return `<g>
    <circle cx="46" cy="30" r="3" fill="#ff9ecb" stroke="#ffd97a" stroke-width="1.4"/>
    <circle cx="60" cy="26" r="3.6" fill="#7ad9a8" stroke="#ffd97a" stroke-width="1.4"/>
    <circle cx="74" cy="30" r="3" fill="#9ecbff" stroke="#ffd97a" stroke-width="1.4"/>
    <path d="M38 82 q22 11 44 0" stroke="#ffd97a" stroke-width="3.4" fill="none"/>
    <circle cx="60" cy="90" r="5.5" fill="#b02020" stroke="#ffd97a" stroke-width="2"/>
  </g>`;
}
