// MVP card of the run: the ledger names what carried the garden.
// Ember Bloom dealt the most bloom damage; the three charms shown are
// the same Acorn, Brass Bee and Amber Eye worn on the cover frame,
// now drawn as a mini card and three medallions, not a plain sentence.
import { mvpCardMini, charmMedallions } from '../art/victory-garden-celebration.js';

export function mvpStrip() {
  return `<div class="mvpstrip">
    <span class="mvpcard">★ MVP ${mvpCardMini()}214 of 612 bloom damage</span>
    <span class="mvpcharms">CHARMS ${charmMedallions()} (3 of 160)</span>
  </div>`;
}
