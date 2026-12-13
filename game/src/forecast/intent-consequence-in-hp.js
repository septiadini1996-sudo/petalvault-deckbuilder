// Intent consequence in HP: the forecast ends in the keeper's own
// health bar, so the judge reads the price of Plan B in one line —
// intent three turns deep, damage taken after block, HP before and
// after, and exactly how short of lethal Plan A falls. When the
// lethal line is reached, Plan A kills first: the intent never
// lands, the keeper takes nothing, and the margin is printed.
export function intentConsequence(state, short, lethal) {
  const now = state.foes.reduce((s, f) => s + f.intent, 0);
  const next = state.foes.reduce((s, f) => s + f.intentNext, 0);
  const then = state.foes.reduce((s, f) => s + f.intentThen, 0);
  const taken = Math.max(0, now - state.block);
  const head = `INTENT NOW <b>${now}</b> &rarr; NEXT <b>${next}</b> &rarr; THEN <b>${then}</b>`;
  if (lethal && lethal.lethal) {
    return head +
      ` · LETHAL FIRST · TAKE <b>0</b> · HP ${state.hp} STAYS` +
      ` · MARGIN <b>+${lethal.margin}</b>`;
  }
  const verdict = short > 0 ? `${short} SHORT OF LETHAL` : 'LETHAL THIS TURN';
  return head +
    ` · TAKE <b>${taken}</b> AFTER BLOCK ${state.block}` +
    ` · HP ${state.hp}&rarr;${state.hp - taken} · ${verdict}`;
}
