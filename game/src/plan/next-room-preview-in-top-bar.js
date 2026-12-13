// Next-room preview in the top bar: hand and map are one plan, so the
// room your seeds will bloom in is named before you end the turn.
// Room 18 is an ELITE (every 9th room) and pays a charm; the bloom
// total is summed from the seed value printed on every card in hand
// (6 + 4 per energy cost), the same number Plan B promises.
export function nextRoomChip(state) {
  const next = state.room + 1;
  if (next > 51) return '';
  const kind = next === 51 ? '♛ BOSS' : next % 9 === 0 ? '★ ELITE' : '⚔ FIGHT';
  const blooms = state.hand.reduce((s, c) => s + 6 + c.cost * 4, 0);
  return `<span class="chip nextroom">NEXT <b>${next} ${kind}</b> · blooms <b>+${blooms}</b></span>`;
}
