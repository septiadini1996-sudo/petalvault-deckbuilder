// Two plans, one decision: the banner prints both honest futures.
// Plan A is the best damage the energy in hand can actually pay for
// (every subset of the hand is priced), Plan B is planting the whole
// hand at the seed value printed on each card (6 + 4 per energy cost).
// No number here is typed by hand; all of it is summed from the state.
export function seedValue(card) {
  return 6 + card.cost * 4;
}

export function bestStrike(state) {
  let best = { dmg: 0, cost: 0, cards: [] };
  const hand = state.hand;
  for (let mask = 0; mask < (1 << hand.length); mask++) {
    let cost = 0, dmg = 0;
    const cards = [];
    for (let i = 0; i < hand.length; i++) {
      if (mask & (1 << i)) {
        cost += hand[i].cost;
        dmg += hand[i].dmg || 0;
        cards.push(hand[i].name);
      }
    }
    if (cost <= state.energy &&
        (dmg > best.dmg || (dmg === best.dmg && cost < best.cost))) {
      best = { dmg, cost, cards };
    }
  }
  return best;
}

export function twoPlans(state) {
  const strike = bestStrike(state);
  const bloom = state.blooms.reduce((s, b) => s + b.value, 0);
  const planted = state.hand.length;
  const nextBloom = state.hand.reduce((s, c) => s + seedValue(c), 0);
  const foeHp = state.foes.reduce((s, f) => s + f.hp, 0);
  const total = strike.dmg + bloom;
  return {
    hit: strike.dmg, bloom, total, planted, nextBloom, foeHp,
    strikeCards: strike.cards, strikeCost: strike.cost,
    short: Math.max(0, foeHp - total),
    html: `PLAN A HIT <span class="hit">${strike.dmg}</span> + BLOOM ` +
      `<span class="bloomword">${bloom}</span> = <span class="hit">${total}</span>` +
      ` · PLAN B PLANT ${planted} &rarr; NEXT <span class="bloomword">+${nextBloom}</span>`
  };
}
