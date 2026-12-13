// Unlock progress you can count: the codex total is a ladder, not a
// wall. The laws, vows and twists shelf is open; the next vault shelf
// (24 new vow forms) opens at 2,200, and the bar shows the distance.
export function unlockProgress(counted) {
  const goal = 2200;
  const pct = Math.min(100, Math.round(counted / goal * 100));
  return `<div class="unlock"><div class="unlockbar"><i style="width:${pct}%"></i></div>
    <small>${counted.toLocaleString('en-US')} / ${goal.toLocaleString('en-US')} — next shelf: 24 vow forms</small></div>`;
}
