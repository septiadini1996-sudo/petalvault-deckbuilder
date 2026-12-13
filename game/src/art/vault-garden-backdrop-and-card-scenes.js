// Backdrop and card scenes: a vaulted glasshouse arch with hanging vines,
// fireflies and a flower bed, plus one painted mini-scene per hand card so
// every card face shows its own little world instead of a lone glyph.

export function backdropPainted() {
  const stars = Array.from({ length: 46 }, (_, i) => {
    const x = (i * 173) % 1024, y = (i * 67) % 300;
    return `<circle cx="${x}" cy="${y}" r="${i % 3 === 0 ? 2.2 : 1.2}" fill="#ffeec4" opacity="${.35 + (i % 5) * .12}"/>`;
  }).join('');
  const flies = Array.from({ length: 22 }, (_, i) => {
    const x = 60 + (i * 211) % 900, y = 210 + (i * 53) % 220;
    return `<circle cx="${x}" cy="${y}" r="3" fill="#ffe9a8" opacity=".8"/>
            <circle cx="${x}" cy="${y}" r="8" fill="rgba(255,220,140,.22)"/>`;
  }).join('');
  const flowers = Array.from({ length: 34 }, (_, i) => {
    const x = 24 + (i * 97) % 980, y = 492 + (i * 29) % 52;
    const c = ['#ff9ecb', '#ffd97a', '#c8a8ff', '#ff8a7a'][i % 4];
    return `<g transform="translate(${x} ${y})"><path d="M0 12 V0" stroke="#2e7a52" stroke-width="2.5"/>
      <circle cx="-4" cy="-3" r="4" fill="${c}"/><circle cx="4" cy="-3" r="4" fill="${c}"/>
      <circle cx="0" cy="-7" r="4" fill="${c}"/><circle cx="0" cy="-3" r="2.4" fill="#fff3d6"/></g>`;
  }).join('');
  const vine = (x, len, flip) => `<path d="M${x} 0 C ${x + flip * 26} ${len * .35}, ${x - flip * 20} ${len * .7}, ${x + flip * 8} ${len}"
      stroke="#2e7a52" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${[0.25, 0.5, 0.75].map(t => `<ellipse cx="${x + flip * (t < .5 ? 16 : -8)}" cy="${len * t}"
      rx="13" ry="6" fill="#35a06a" transform="rotate(${flip * 32} ${x} ${len * t})"/>`).join('')}
    <circle cx="${x + flip * 8}" cy="${len + 6}" r="7" fill="#ff9ecb"/>
    <circle cx="${x + flip * 8}" cy="${len + 6}" r="3" fill="#fff3d6"/>`;
  return `<svg class="backdrop" viewBox="0 0 1024 640" preserveAspectRatio="none" aria-hidden="true">
  ${stars}
  <path d="M60 640 C60 300 220 70 512 46 C804 70 964 300 964 640" fill="none"
        stroke="rgba(201,162,77,.55)" stroke-width="7"/>
  <path d="M112 640 C112 330 252 118 512 96 C772 118 912 330 912 640" fill="none"
        stroke="rgba(201,162,77,.30)" stroke-width="4"/>
  <path d="M512 46 V150 M300 84 C330 160 340 240 336 330 M724 84 C694 160 684 240 688 330"
        stroke="rgba(201,162,77,.28)" stroke-width="4" fill="none"/>
  ${vine(96, 210, 1)}${vine(190, 150, -1)}${vine(928, 210, -1)}${vine(834, 150, 1)}
  ${flies}${flowers}
  </svg>`;
}

const SCENES = {
  'Thorn Strike': `<path d="M20 44 C44 30 70 18 104 8 L92 34 C66 44 42 50 20 44Z" fill="#ffb35c"/>
    <path d="M28 46 l-8 10 M48 42 l-6 12 M70 34 l-4 12" stroke="#2e7a52" stroke-width="5" stroke-linecap="round"/>
    <circle cx="104" cy="10" r="7" fill="#fff3d6"/>`,
  'Petal Guard': `<g transform="translate(62 28)">${[0, 60, 120, 180, 240, 300].map(a =>
    `<ellipse cx="0" cy="-15" rx="10" ry="16" fill="#ff9ecb" transform="rotate(${a})"/>`).join('')}
    <circle r="9" fill="#ffd97a"/></g>
    <path d="M14 52 q48-16 96 0" stroke="#ffe9b0" stroke-width="4" fill="none"/>`,
  'Root Snare': `<path d="M10 54 C34 30 50 44 62 26 C74 8 92 22 114 6" stroke="#7ad9a8" stroke-width="7"
      fill="none" stroke-linecap="round"/>
    <path d="M34 42 q-14-4-18-18 M84 20 q14-8 24-4" stroke="#35a06a" stroke-width="5" fill="none"/>
    <circle cx="62" cy="26" r="7" fill="#ffd97a"/>`,
  'Moon Harvest': `<path d="M78 6 a24 24 0 1 0 14 40 a19 19 0 1 1-14-40Z" fill="#ffe9a8"/>
    <path d="M14 54 C34 40 52 44 66 34 M24 58 C44 48 62 50 78 42" stroke="#c8a8ff" stroke-width="5"
      fill="none" stroke-linecap="round"/>
    <circle cx="30" cy="16" r="3" fill="#fff"/><circle cx="104" cy="48" r="3" fill="#fff"/>`,
  'Ember Bloom': `<g transform="translate(62 30)">${[0, 72, 144, 216, 288].map(a =>
    `<path d="M0 4 C-11-8-7-22 0-28 C7-22 11-8 0 4Z" fill="#ff8a3d" transform="rotate(${a})"/>`).join('')}
    <circle r="8" fill="#ffd97a"/></g>
    <circle cx="24" cy="14" r="3" fill="#ffb35c"/><circle cx="102" cy="18" r="3" fill="#ffb35c"/>`
};

export function cardScene(name, hue) {
  return `<svg viewBox="0 0 124 60" width="100%" height="100%" aria-hidden="true">
  <defs><linearGradient id="cs-${name.replace(/\W/g, '')}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="${hue}"/><stop offset="1" stop-color="#1d0f31"/></linearGradient></defs>
  <rect width="124" height="60" fill="url(#cs-${name.replace(/\W/g, '')})"/>
  <circle cx="104" cy="10" r="16" fill="rgba(255,233,176,.35)"/>
  ${SCENES[name] || ''}
  </svg>`;
}
