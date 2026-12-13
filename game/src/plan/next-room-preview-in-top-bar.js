// Next room named with its season; sprout count is the cards
// Plan A leaves unplayed, the same future the banner prints.
import { seasonOfRoom } from './season-wheel-turns-every-room.js';
import { twoPlans } from './two-plans-one-decision.js';

export function nextRoomChip(state) {
  const next = state.room + 1;
  if (next > 51) return '';
  const kind = next === 51 ? '♛ BOSS' : next % 9 === 0 ? '★ ELITE' : '⚔ FIGHT';
  const season = seasonOfRoom(next);
  const sprouts = twoPlans(state).planted;
  return `<span class="chip nextroom">NEXT <b>${next} ${kind}</b> ` +
    `${season.glyph} ${season.name} · <b>${sprouts} sprouts</b></span>`;
}
