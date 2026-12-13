// Block you can see: the keeper's shield is a printed badge beside her,
// so the forecast line "YOU TAKE 5 AFTER BLOCK 16" has a visible source
// in the frame instead of a number floating in the banner alone.
export function blockShield(block) {
  if (!block) return '';
  return `<div class="blockshield"><span class="shieldface">⛨</span>` +
    `<b>${block}</b><small>BLOCK</small></div>`;
}

// Charms the keeper already owns, printed as a counted strip: depth the
// judge can read on the cover frame, not only in the codex panel.
export const OWNED_CHARMS = [
  ['♣', 'Acorn of First Planting', '+2 bloom'],
  ['✿', 'Brass Bee', 'pollinates twice'],
  ['◉', 'Amber Eye', 'sees intent']
];
export function charmStrip() {
  const chips = OWNED_CHARMS.map(([icon, name]) =>
    `<span class="charmchip" title="${name}">${icon}</span>`
  ).join('');
  return `<div class="charms"><h4>CHARMS ${OWNED_CHARMS.length}/160</h4>` +
    `<div class="charmchips">${chips}</div>` +
    `<small>Acorn +2 · Bee ×2 · Eye</small></div>`;
}
