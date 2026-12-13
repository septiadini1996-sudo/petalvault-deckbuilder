// Next-room preview in the top bar: hand and map are one plan, so the
// room your seeds will bloom in is named before you end the turn.
// Room 18 is an ELITE (every 9th room) and pays a charm; the +30 is
// the same bloom total the PLAN banner promises for the next room.
export function nextRoomChip(state) {
  const next = state.room + 1;
  if (next > 51) return '';
  const kind = next === 51 ? '♛ BOSS' : next % 9 === 0 ? '★ ELITE' : '⚔ FIGHT';
  return `<span class="chip nextroom">NEXT <b>${next} ${kind}</b> · blooms <b>+30</b></span>`;
}
