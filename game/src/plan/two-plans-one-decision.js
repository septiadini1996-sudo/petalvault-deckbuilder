// Two plans, one decision, never sharing a number: Plan A prices
// every subset the energy can pay for; the cards it leaves
// unplayed are exactly the seeds that grow. Plan B plants all.
import { bloomRoom, bloomValue, seasonGift, seasonOfRoom }
  from './season-wheel-turns-every-room.js';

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
  const remaining = state.hand.filter(c => !strike.cards.includes(c.name));
  const growRoom = bloomRoom(state.room);
  const growSeason = seasonOfRoom(growRoom);
  const planted = remaining.length;
  const nextBloom = remaining.reduce((s, c) => s + bloomValue(seedValue(c)), 0);
  const planB = state.hand.reduce((s, c) => s + bloomValue(seedValue(c)), 0);
  const foeHp = state.foes.reduce((s, f) => s + f.hp, 0);
  const total = strike.dmg + bloom;
  return {
    hit: strike.dmg, bloom, total, planted, nextBloom, foeHp,
    remaining, growRoom, growSeason,
    growGift: seasonGift(growRoom, planted),
    planB, planBGift: seasonGift(growRoom, state.hand.length),
    strikeCards: strike.cards, strikeCost: strike.cost,
    short: Math.max(0, foeHp - total),
    html: `PLAN A HIT <span class="hit">${strike.dmg}</span> + BLOOM ` +
      `<span class="bloomword">${bloom}</span> = <span class="hit">${total}</span>` +
      ` · PLAN B PLANT ALL ${state.hand.length} &rarr; BLOOM RM ${growRoom} ` +
      `<span class="bloomword">+${planB}</span> ${growSeason.glyph} ${growSeason.name}`
  };
}
