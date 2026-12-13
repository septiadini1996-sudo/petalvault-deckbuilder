// Rarity and form on every card: the 960-forms catalogue is visible
// in the hand itself. Seed form is I, bloom form is II and stronger;
// rarity gems run common -> rare -> vault, gold for the vault tier.
export const CARD_RARITY = {
  'Thorn Strike': { tier: 'COMMON', form: 'I', gem: '#7ad9a8' },
  'Petal Guard': { tier: 'COMMON', form: 'I', gem: '#7ad9a8' },
  'Root Snare': { tier: 'RARE', form: 'II', gem: '#6ab8ff' },
  'Moon Harvest': { tier: 'RARE', form: 'I', gem: '#6ab8ff' },
  'Ember Bloom': { tier: 'VAULT', form: 'II', gem: '#ffd97a' }
};
export function rarityBadge(card) {
  const r = CARD_RARITY[card.name];
  if (!r) return '';
  return `<span class="rarity" style="--gem:${r.gem}">◆ ${r.tier} · ${r.form}</span>`;
}
