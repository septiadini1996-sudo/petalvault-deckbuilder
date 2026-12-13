// Foe status chips: every passive is printed under the foe's HP bar,
// so the forecast numbers have a visible cause in the still frame.
// Bramble Wolf's PACK +4 is why its intent rises 12 -> 16 next turn;
// Thorn Knight's THORNS 3 punishes every hit that lands on it.
export const FOE_STATUS = {
  'Bramble Wolf': { label: 'PACK +4', note: 'intent rises next turn' },
  'Thorn Knight': { label: 'THORNS 3', note: 'every hit stings back' }
};
export function foeStatusChip(foe) {
  const s = FOE_STATUS[foe.name];
  if (!s) return '';
  return `<div class="foestatus" title="${s.note}">✦ ${s.label}</div>`;
}
