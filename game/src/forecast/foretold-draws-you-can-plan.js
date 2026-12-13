// Foretold draws you can plan: the top of the draw pile is written
// down, so the next three draws are a forecast, not a surprise.
// The cover banner prints them with cost and effect and what they
// open with in the next room; the map prints the same three names
// as the foretold opening hand, so both frames tell one story.
// Every number is read from the draw order data, never retyped.
export const DRAW_ORDER = [
  { name: 'Fern Veil', cost: 1, glyph: '⛨', value: 12, label: 'BLOCK' },
  { name: 'Rain Ledger', cost: 1, glyph: '↻', value: 2, label: 'DRAW' },
  { name: 'Ember Psalm', cost: 2, glyph: '⚔', value: 20, label: 'DAMAGE' }
];

const MARKS = ['①', '②', '③'];

export function foretoldDraws() {
  return DRAW_ORDER.slice(0, 3);
}

export function foretoldNames() {
  return foretoldDraws().map(card => card.name).join(' · ');
}

export function foretoldLine(state) {
  const draws = foretoldDraws();
  const printed = draws.map((card, index) => {
    const effect = card.label === 'DRAW'
      ? `+${card.value} draw`
      : `${card.glyph}${card.value}`;
    return `${MARKS[index]} ${card.name} ${effect}`;
  }).join(' · ');
  const block = draws.find(card => card.label === 'BLOCK');
  const hit = draws.find(card => card.label === 'DAMAGE');
  return `FORETOLD DRAWS ${printed} → room ${state.room + 1} opens ` +
    `${block.glyph}${block.value} + ${hit.glyph}${hit.value}`;
}

export function foretoldCount(rooms) {
  return rooms * foretoldDraws().length;
}
