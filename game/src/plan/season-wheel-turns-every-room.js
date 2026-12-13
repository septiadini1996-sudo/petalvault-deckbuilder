// The season wheel, PETALVAULT's own mechanic: a planted card
// grows seed, sprout (+2, next room), bloom (+4, room after), and
// the season over the bloom room decides the gift. The wheel
// turns every room, so when you plant is the decision: plant in
// spring, harvest gold in autumn; plant in summer, winter shields.
export const SEASONS = [
  { name: 'SPRING', glyph: '❀', gift: 'blooms draw 1', hue: '#3f9e5f' },
  { name: 'SUMMER', glyph: '☀', gift: 'blooms +1 energy', hue: '#e8a93d' },
  { name: 'AUTUMN', glyph: '❧', gift: 'blooms +4 gold each', hue: '#c25e2e' },
  { name: 'WINTER', glyph: '❄', gift: 'blooms +6 block each', hue: '#5b8fc9' }
];
export const GROWTH_PER_STAGE = 2;
export function seasonOfRoom(room) {
  return SEASONS[(room - 1) % SEASONS.length];
}
export function sproutRoom(plantedRoom) { return plantedRoom + 1; }
export function bloomRoom(plantedRoom) { return plantedRoom + 2; }
export function sproutValue(seed) { return seed + GROWTH_PER_STAGE; }
export function bloomValue(seed) { return seed + GROWTH_PER_STAGE * 2; }
export function seasonGift(room, count) {
  const season = seasonOfRoom(room);
  if (season.name === 'AUTUMN') return `+${count * 4} gold harvest`;
  if (season.name === 'WINTER') return `+${count * 6} block`;
  if (season.name === 'SUMMER') return `+${count} energy`;
  return `draw ${count}`;
}
export function seasonWheel(room) {
  const now = seasonOfRoom(room).name;
  return `<div class="seasonwheel">` + SEASONS.map(s =>
    `<span class="seasonchip${s.name === now ? ' on' : ''}" style="--season:${s.hue}">${s.glyph} ${s.name}<small>${s.gift}</small></span>`).join('') + `</div>`;
}
