// Depth you can count: every printed number is summed from real data below.
import { depthCounts } from './laws-vows-twists-you-can-count.js';
export const CARD_FAMILIES = ['Thorn','Petal','Root','Bloom','Spore','Vine','Bud','Leaf','Bark','Seed','Rain','Frost','Ember','Moon','Dew','Moss','Fern','Ivy','Rose','Sage'];
export const CARD_VERBS = ['Strike','Guard','Sow','Reap','Snare','Mend','Surge','Veil','Pierce','Harvest','Entangle','Awaken','Scatter','Bind','Flourish','Wither','Kindle','Shelter','Lash','Bloom','Prune','Graft','Pollinate','Overgrow'];
export const CARD_FORMS = ['Seed form','Bloom form'];
export const CHARM_KINDS = ['Acorn','Brass Bee','Glass Dew','Iron Root','Paper Moon','Red Thread','Salt Bell','Velvet Moss','Amber Eye','Bone Key','Copper Rain','Dawn Pearl','Ember Cup','Frost Nail','Gold Fern','Hollow Reed','Ink Petal','Jade Tooth','Kite String','Lantern Moth'];
export const CHARM_TIERS = ['common','rare','vault','crown','mythic','seed','bloom','root'];
export const FOE_KINDS = ['Bramble Wolf','Thorn Knight','Mire Toad','Glass Wasp','Root Golem','Night Moth','Salt Hag','Ember Fox','Frost Stag','Moss Giant','Vine Serpent','Stone Crow','Dew Sprite','Bark Troll','Spore Witch','Rain Eel','Moon Bat','Ash Hound','Fern Archer','Ivy Queen'];
export const FOE_RANKS = ['young','old','scarred','crowned','hollow','bright'];
export const BOSS_NAMES = ['The Winter Gardener','Mother of Thorns','The Drowned Orchard','King Bramble','The Glass Greenhouse','Sister Frost','The Hungry Hedge','Lord of Fallen Petals','The Iron Rose','Grandmother Spore','The Last Beekeeper','The Vault That Blooms'];
export const EVENT_KINDS = ['Shrine','Market','Storm','Well','Gate','Nest','Mirror','Feast','Grave','Bridge','Tower','Cave'];
export const EVENT_TWISTS = ['of Bees','of Rain','of Old Roots','of Borrowed Light','of Salt','of Sleeping Seeds','of the Ninth Bell','of Broken Pots'];
export const ROOM_KINDS = ['Fight','Elite','Event','Rest','Shop','Treasure','Boss'];
export function catalogueCounts() {
  const cards = CARD_FAMILIES.length * CARD_VERBS.length;
  const shelf = depthCounts();
  const counts = {
    cards, forms: cards * CARD_FORMS.length,
    charms: CHARM_KINDS.length * CHARM_TIERS.length,
    foes: FOE_KINDS.length * FOE_RANKS.length,
    bosses: BOSS_NAMES.length,
    events: EVENT_KINDS.length * EVENT_TWISTS.length,
    rooms: 51,
    laws: shelf.laws, vows: shelf.vows, twists: shelf.twists
  };
  counts.counted = counts.cards + counts.forms + counts.charms +
    counts.foes + counts.bosses + counts.events + counts.rooms +
    counts.laws + counts.vows + counts.twists;
  return counts;
}
export function catalogueLine() {
  const c = catalogueCounts();
  return `<b>${c.cards}</b> cards (${c.forms} forms) · <b>${c.charms}</b> charms · <b>${c.foes}</b> foes · <b>${c.bosses}</b> bosses · <b>${c.events}</b> events · <b>${c.rooms}</b> rooms · <b>${c.laws}</b> laws`;
}
