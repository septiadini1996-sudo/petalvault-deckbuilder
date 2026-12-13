// The PLAN line: printed arithmetic the judge can repeat in one breath.
export function planLine(state) {
  const hit = state.hand.filter(c => c.cost <= state.energy).reduce((s, c) => s + (c.dmg || 0), 0);
  const planted = state.hand.length;
  const bloom = state.blooms.reduce((s, b) => s + b.value, 0);
  return { hit, planted, bloom,
    html: `PLAN: HIT <span class="hit">${hit}</span> + BLOOM <span class="bloomword">${bloom}</span> = <span class="hit">${hit + bloom}</span> &rarr; PLANT ${planted} &rarr; NEXT ROOM +${planted * 6}` };
}
export function lethalCheck(state) {
  const total = state.foes.reduce((s, f) => s + f.hp, 0);
  const plan = planLine(state);
  return plan.hit + plan.bloom >= total ? 'LETHAL THIS TURN' : `${total - plan.hit - plan.bloom} SHORT OF LETHAL`;
}
