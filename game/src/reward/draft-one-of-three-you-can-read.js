// Draft one of three you can read: after a room clears, the reward
// is a choice, not a drop. Three offers print cost, big number,
// effect and seed value; each one names the family it feeds and how
// many of that family already sit in the 24-card deck, summed from
// the family data below. The ledger pick is computed, not typed:
// family count plus printed value per energy, highest score wins,
// and skipping plants a seed instead of growing the deck.
export const DECK_FAMILIES = [
  { family: 'Ember', count: 6 },
  { family: 'Thorn', count: 5 },
  { family: 'Petal', count: 5 },
  { family: 'Moon', count: 4 },
  { family: 'Root', count: 4 }
];

export const DRAFT_OFFERS = [
  { name: 'Emberfall', cost: 3, value: 24, kind: 'DAMAGE', family: 'Ember',
    hue: '#e07a2a', glyph: '✿', text: 'Deal 24. Bloom ×2.' },
  { name: 'Petal Aegis', cost: 2, value: 22, kind: 'BLOCK', family: 'Petal',
    hue: '#d96aa0', glyph: '❀', text: 'Block 22. Draw 1.' },
  { name: 'Moon Tithe', cost: 1, value: 9, kind: 'DAMAGE', family: 'Moon',
    hue: '#5b2a6e', glyph: '☾', text: 'Deal 9. +1 Energy.' }
];

export function deckSize() {
  return DECK_FAMILIES.reduce((sum, row) => sum + row.count, 0);
}

export function familyCount(family) {
  const row = DECK_FAMILIES.find(entry => entry.family === family);
  return row ? row.count : 0;
}

export function draftScore(offer) {
  return familyCount(offer.family) + Math.round(offer.value / offer.cost);
}

export function ledgerPick() {
  return DRAFT_OFFERS.reduce((best, offer) =>
    draftScore(offer) > draftScore(best) ? offer : best);
}

export function draftStrip(state, foretold) {
  const pick = ledgerPick();
  const cards = DRAFT_OFFERS.map(offer => `
    <div class="draftcard${offer === pick ? ' pick' : ''}">
      <span class="draftcost">${offer.cost}</span>
      <h5>${offer.name}</h5>
      <div class="draftart" style="background:${offer.hue}">${offer.glyph}</div>
      <div class="draftbig">${offer.value}<small> ${offer.kind}</small></div>
      <p>${offer.text}</p>
      <div class="draftfeed">feeds ${offer.family.toUpperCase()} ×${familyCount(offer.family)} · score ${draftScore(offer)}</div>
      ${offer === pick ? '<div class="draftpick">★ LEDGER PICK</div>' : ''}
    </div>`).join('');
  return `<div class="draftstrip">
    <div class="drafthead"><span>ROOM ${state.room} REWARD · ADD 1 OF 3 TO YOUR DECK</span>
      <b>deck ${deckSize()} → ${deckSize() + 1}</b></div>
    <div class="draftrow">${cards}
      <div class="draftskip"><b>SKIP</b><span>plant a seed +14<br>deck stays ${deckSize()}</span></div>
    </div>
    <div class="draftfoot">★ ${pick.name} feeds ${pick.family.toUpperCase()} · opening foretold: ${foretold}</div>
  </div>`;
}
