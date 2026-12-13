// Continue run and daily seed: the menu remembers. A run in progress
// (room 17, the same run the cover shows) can be resumed, and today's
// seeded garden is offered beside a fresh planting.
export function continueRow() {
  return `<div class="continuerow">
    <button class="continuebtn" id="continue">↻ CONTINUE · ROOM 17/51 · ♥ 64/80</button>
    <span class="dailychip">☀ DAILY SEED #85 · same garden for everyone</span>
  </div>`;
}
