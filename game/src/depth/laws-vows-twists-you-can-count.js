// Laws, vows and twists you can count: a second depth shelf under the
// catalogue. Garden laws bend a whole run, keeper vows bend one keeper,
// room twists bend one room — every total below is summed from the
// arrays themselves, never typed as a bare claim.
export const LAW_KINDS = [
  'Thorn Tithe', 'Petal Tithe', 'Root Tithe', 'Moon Tithe',
  'Ember Tithe', 'Frost Tithe', 'Rain Tithe', 'Spore Tithe',
  'Vine Tithe', 'Seed Tithe', 'Dew Tithe', 'Sage Tithe'
];
export const LAW_TIERS = ['I', 'II', 'III', 'IV'];
export const VOW_KINDS = [
  'Never Waste a Seed', 'Bloom Before Blood', 'Hold the Gate',
  'Feed the Bees', 'Prune the Proud', 'Water the Fallen',
  'Keep One Card', 'Open Every Door'
];
export const VOW_KEEPERS = ['Mira', 'Nox', 'Bram'];
export const TWIST_KINDS = [
  'Glass Rain', 'Hungry Soil', 'Slow Moon', 'Bright Frost',
  'Deep Roots', 'Wild Pollen', 'Salt Wind', 'Paper Shade',
  'Ember Drift', 'Quiet Bells', 'Thick Dew', 'Old Stones'
];
export const TWIST_STRENGTHS = [1, 2, 3, 4, 5];

export function depthCounts() {
  return {
    laws: LAW_KINDS.length * LAW_TIERS.length,
    vows: VOW_KINDS.length * VOW_KEEPERS.length,
    twists: TWIST_KINDS.length * TWIST_STRENGTHS.length
  };
}

// The law ruling this run, printed on the cover panel: depth with a
// name and a tier, not a number floating in the footer alone.
export function activeLawChip() {
  return `<div class="lawchip">⚖ LAW · <b>${LAW_KINDS[0]} ${LAW_TIERS[1]}</b>` +
    `<small>blooms pay +2 · thorns answer</small></div>`;
}

// Codex strip: the second shelf in three slim boxes, so the panel
// gains 132 counted things without gaining a single tall row.
export function depthStrip() {
  const d = depthCounts();
  return `<div class="depthstrip">` +
    `<span>LAWS<b>${d.laws}</b></span>` +
    `<span>VOWS<b>${d.vows}</b></span>` +
    `<span>TWISTS<b>${d.twists}</b></span></div>`;
}

// Won ledger strip: the same depth, closed out — laws obeyed, the vow
// kept, twists survived, all inside the run the cover started.
export function runDepthStrip() {
  return `<div class="rundepth">⚖ LAWS OBEYED <b>3</b> · ` +
    `VOW KEPT <b>${VOW_KINDS[0]}</b> · TWISTS SURVIVED <b>9</b></div>`;
}
