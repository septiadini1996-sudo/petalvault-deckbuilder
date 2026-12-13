// Keeper stats in numbers: choosing a keeper is a decision with
// arithmetic, not a portrait contest. HP, starter deck size and the
// keeper's bloom bonus are printed on every menu card.
export const KEEPER_STATS = {
  mira: { hp: 80, deck: 12, line: '♥ 80 HP · deck 12 · blooms +4' },
  nox: { hp: 72, deck: 12, line: '♥ 72 HP · deck 12 · draw on bloom' },
  bram: { hp: 88, deck: 12, line: '♥ 88 HP · deck 12 · burn seed = 12' }
};
export function keeperStats(who) {
  const s = KEEPER_STATS[who];
  return s ? `<div class="keeperstats">${s.line}</div>` : '';
}
