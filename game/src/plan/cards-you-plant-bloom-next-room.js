// The binding mechanic: unplayed cards are planted, next room they bloom.
export function plantUnplayed(state) {
  const planted = state.hand.map(card => ({ name: card.name, value: 6 + card.cost * 4, room: state.room + 1 }));
  state.plantedNext.push(...planted);
  state.hand = [];
  return planted;
}
export function bloomInRoom(state) {
  const ready = state.plantedNext.filter(p => p.room === state.room);
  state.plantedNext = state.plantedNext.filter(p => p.room !== state.room);
  state.blooms = ready;
  return ready;
}
export function bloomTotal(state) {
  return state.blooms.reduce((s, b) => s + b.value, 0);
}
