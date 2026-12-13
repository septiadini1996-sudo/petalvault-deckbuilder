// Intent forecast NEXT then THEN: the enemy plan, three turns deep.
export function intentForecast(state) {
  const now = state.foes.reduce((s, f) => s + f.intent, 0);
  const next = state.foes.reduce((s, f) => s + f.intentNext, 0);
  const then = state.foes.reduce((s, f) => s + f.intentThen, 0);
  return { now, next, then,
    html: `INTENT NOW <b>${now}</b> &rarr; NEXT <b>${next}</b> &rarr; THEN <b>${then}</b> · YOU TAKE <b>${Math.max(0, now - state.block)}</b> AFTER BLOCK ${state.block}` };
}
export function intentIcon(kind) {
  return { attack: '⚔', defend: '🛡', grow: '🌱', curse: '☠' }[kind] || '⚔';
}
