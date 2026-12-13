// The lethal line, printed before any card is played: Plan A's
// honest total against the foes' remaining HP, with the exact play
// order of the strike cards that reach it. Every number is summed
// from the live state — if the line is not reached, the banner
// says how short it falls instead of claiming a kill.
const CIRCLED = ['①', '②', '③', '④', '⑤'];

export function lethalLine(state, plan) {
  const foeHp = state.foes.reduce((sum, foe) => sum + foe.hp, 0);
  const total = plan.total;
  const margin = total - foeHp;
  const lethal = margin >= 0 && foeHp > 0;
  const order = plan.strikeCards.map((name, i) => ({
    name,
    step: i + 1,
    badge: CIRCLED[i] || String(i + 1)
  }));
  const playOrder = order.map(step => step.badge).join('');
  const html = lethal
    ? `LETHAL LINE <b>${total}</b> &ge; <b>${foeHp}</b> — PLAY ${playOrder}` +
      ` + BLOOM <b>${plan.bloom}</b>`
    : `LETHAL LINE <b>${foeHp}</b> — PLAN A <b>${total}</b>` +
      ` · <b>${-margin}</b> SHORT`;
  return { foeHp, total, margin, lethal, order, html };
}

export function playOrderBadge(lethal, cardName) {
  const step = lethal.order.find(entry => entry.name === cardName);
  return step ? `<span class="playorder" title="Play ${step.badge}">${step.step}</span>` : '';
}
