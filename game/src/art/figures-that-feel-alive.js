// Figures that feel alive: pose, gaze, breath and motion, drawn
// as clean colour shapes only. No painted texture, no grain, no
// speckle — life comes from anatomy and action, readable still.
// Stage 1 keeper pose: scarf tail flying, hair strands, hem flare.
// Stage 2 keeper face: eyes locked on the foe, determined mouth.
// Stage 3 lantern life: rays, sparks and petals orbiting the light.
// Stage 4 wolf: raised clawed paw, snarling fangs, spiked hackles.
// Stage 5 knight: thorn sword raised, cape sweep, visor glare.
// Stage 6 boss: vine arms reaching in, glowing eyes, falling leaves.
// Stage 7 portraits: each keeper a different living expression.
// Stage 8 ground: contact shadow, kicked petals, motion arcs.

export function keeperAlive() {
  return `<g>
    <path d="M96 92 C118 84 134 88 148 78 C138 96 120 104 100 102Z" fill="#b02020"/>
    <path d="M100 100 C120 98 134 104 146 96 C136 110 118 112 102 108Z" fill="#8a1420"/>
    <path d="M54 60 C44 78 42 100 48 122 M112 60 C122 78 124 100 118 122"
      stroke="#2e1608" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M38 216 C54 206 70 214 83 208 C96 214 112 206 128 216
      C104 228 60 228 38 216Z" fill="#0b4a38"/>
    <circle cx="75" cy="62" r="1.6" fill="#fff"/><circle cx="95" cy="62" r="1.6" fill="#fff"/>
    <path d="M65 52 l14 3 M101 52 l-14 3" stroke="#4a2a14" stroke-width="3"
      stroke-linecap="round"/>
    <path d="M77 79 q6-3 12 0" stroke="#8a352a" stroke-width="3.2" fill="none"
      stroke-linecap="round"/>
    <path d="M146 6 v14 M122 18 l9 9 M170 18 l-9 9 M114 40 h14 M164 40 h-14"
      stroke="#ffd97a" stroke-width="3.4" stroke-linecap="round"/>
    <circle cx="120" cy="62" r="3" fill="#ffe9a8"/><circle cx="174" cy="58" r="2.6" fill="#ffe9a8"/>
    <circle cx="160" cy="84" r="2.4" fill="#ff9ecb"/><circle cx="116" cy="88" r="2.4" fill="#ff9ecb"/>
    <path d="M18 196 q10-8 20-2 q-8 10-20 2 M140 204 q11-7 20 0 q-9 9-20 0"
      fill="#d96aa0"/>
    <path d="M24 182 q14-12 30-12 M118 188 q16-2 28 8" stroke="rgba(255,220,150,.5)"
      stroke-width="3" fill="none" stroke-linecap="round"/>
  </g>`;
}

export function foeAlive(wolf) {
  if (wolf) {
    return `<g>
      <path d="M132 128 C148 118 156 102 152 86 L136 96 C140 110 136 122 126 130Z" fill="#17351a"/>
      <path d="M152 86 l4-14 M144 90 l0-15 M136 96 l-6-13" stroke="#fff3d6"
        stroke-width="4" stroke-linecap="round"/>
      <path d="M52 44 l-6-18 14 10 M66 38 l0-18 10 13 M100 38 l0-18 10 13
        M114 44 l6-18 6 16" fill="#0f2c14"/>
      <path d="M62 108 q21 12 42 0 l-6 14 q-15 7-30 0Z" fill="#3a0d14"/>
      <path d="M66 110 l5 13 6-12 M89 111 l6 12 5-13" fill="#fff3d6"/>
      <circle cx="66" cy="72" r="10" fill="rgba(255,60,60,.35)"/>
      <circle cx="100" cy="72" r="10" fill="rgba(255,60,60,.35)"/>
      <path d="M18 158 q14-10 28-8 M122 152 q14 0 24 10"
        stroke="rgba(180,255,170,.45)" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g>`;
  }
  return `<g>
    <path d="M40 92 C20 76 12 54 16 30 L2 22 C-4 52 8 84 30 104Z" fill="#2a1140"/>
    <path d="M16 30 L8 6 L0 28 L8 44Z" fill="#e8eef4"/>
    <path d="M8 6 L6 42" stroke="#9fb4c4" stroke-width="2.6"/>
    <path d="M-8 44 h32" stroke="#c9a24d" stroke-width="5" stroke-linecap="round"/>
    <path d="M30 96 C14 116 12 142 22 164 C30 140 36 118 42 104Z" fill="#3a1450"/>
    <path d="M54 70 h24 M88 70 h24" stroke="#ff5a4a" stroke-width="5" stroke-linecap="round"/>
    <path d="M83 16 C92 4 106 2 118 8 C106 12 96 20 90 32Z" fill="#b02020"/>
    <path d="M16 160 q16-8 30-4 M124 158 q14-2 24 8"
      stroke="rgba(226,196,255,.45)" stroke-width="3" fill="none" stroke-linecap="round"/>
  </g>`;
}

export function bossAlive() {
  return `<g>
    <path d="M10 190 C34 162 50 136 56 106 M250 190 C226 162 210 136 204 106"
      stroke="#1d3a1a" stroke-width="11" fill="none" stroke-linecap="round"/>
    <path d="M56 106 l-15-20 M56 106 l3-25 M204 106 l15-20 M204 106 l-3-25"
      stroke="#e8dcc0" stroke-width="5.4" stroke-linecap="round"/>
    <circle cx="101" cy="101" r="16" fill="rgba(255,50,40,.4)"/>
    <circle cx="159" cy="101" r="16" fill="rgba(255,50,40,.4)"/>
    <path d="M36 52 q11-9 22-3 q-9 11-22 3 M204 40 q11-9 22-3 q-9 11-22 3"
      fill="#7a4a9e"/>
  </g>`;
}

export function portraitAlive(kind) {
  const mouth = kind === 'nox'
    ? 'M53 68 q7-4 14 0'
    : kind === 'bram' ? 'M52 65 q8 7 16 0' : 'M54 66 q6 5 12 0';
  const brow = kind === 'nox'
    ? 'M46 49 l12 3 M74 49 l-12 3'
    : 'M46 50 q6-3 12 0 M62 50 q6-3 12 0';
  return `<g>
    <path d="${brow}" stroke="#2a1408" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="${mouth}" stroke="#8a352a" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <circle cx="54.6" cy="54.6" r="1" fill="#fff"/><circle cx="68.6" cy="54.6" r="1" fill="#fff"/>
    <path d="M34 84 C28 96 30 108 38 116 M86 84 C92 96 90 108 82 116"
      stroke="rgba(255,220,150,.55)" stroke-width="3" fill="none" stroke-linecap="round"/>
  </g>`;
}
