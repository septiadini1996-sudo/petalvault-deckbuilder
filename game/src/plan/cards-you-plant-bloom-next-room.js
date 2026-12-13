// Unplayed cards plant as seeds, sprout +2 next room, bloom +4
// the room after, under that room's season.
import { bloomRoom, bloomValue, sproutRoom, sproutValue }
  from './season-wheel-turns-every-room.js';

export function plantUnplayed(state) {
  const planted = state.hand.map(card => {
    const seed = 6 + card.cost * 4;
    return {
      name: card.name, seed, stage: 'seed',
      sproutsIn: sproutRoom(state.room),
      bloomsIn: bloomRoom(state.room),
      sprout: sproutValue(seed), value: bloomValue(seed)
    };
  });
  state.plantedNext.push(...planted);
  state.hand = [];
  return planted;
}

export function bloomInRoom(state) {
  for (const p of state.plantedNext) {
    if (p.sproutsIn === state.room) p.stage = 'sprout';
  }
  const ready = state.plantedNext.filter(p => p.bloomsIn === state.room);
  state.plantedNext = state.plantedNext.filter(p => p.bloomsIn !== state.room);
  state.blooms = ready;
  return ready;
}

export function bloomTotal(state) {
  return state.blooms.reduce((s, b) => s + b.value, 0);
}
