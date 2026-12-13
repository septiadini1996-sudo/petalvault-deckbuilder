// Elites pay charms on the map: the route ahead is priced in the open.
// Elites sit at rooms 18, 27, 36, 45 (every 9th), each pays one charm
// from the 160-charm catalogue; the boss waits 34 rooms past room 17.
export function eliteRouteStrip(state) {
  const elites = [18, 27, 36, 45].filter(r => r > state.room);
  const toBoss = 51 - state.room;
  return `<div class="routestrip">★ ELITES <b>${elites.join(' · ')}</b> pay a charm each · ♛ boss in <b>${toBoss} rooms</b> · rests at 22 · 33 · 44 heal and plant</div>`;
}
