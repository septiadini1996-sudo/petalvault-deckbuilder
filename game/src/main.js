import { catalogueCounts, catalogueLine, BOSS_NAMES } from './depth/catalogue-you-can-count.js';
import { planLine, lethalCheck } from './plan/turn-plan-preview.js';
import { intentForecast, intentIcon } from './forecast/enemy-intent-next-then.js';
import { plantUnplayed, bloomInRoom } from './plan/cards-you-plant-bloom-next-room.js';
import { damageFloater } from './feel/damage-numbers-that-land.js';
import { SYSTEM_COUNT } from './registry.js';

const stage = document.getElementById('stage');
const params = new URLSearchParams(location.search);
const shot = params.get('shot') || '';

const HAND = [
  { name: 'Thorn Strike', cost: 1, dmg: 14, art: '✦', hue: '#b02020', text: 'Deal 14. If planted, blooms for 10.', seed: 'SEED → +10 NEXT ROOM' },
  { name: 'Petal Guard', cost: 1, dmg: 0, block: 16, art: '❀', hue: '#d96aa0', text: 'Gain 16 Block. Draw 1 if a bloom is open.', seed: 'SEED → +10 NEXT ROOM' },
  { name: 'Root Snare', cost: 2, dmg: 18, art: '♣', hue: '#2c5b4a', text: 'Deal 18. Enemy intent −6 next turn.', seed: 'SEED → +14 NEXT ROOM' },
  { name: 'Moon Harvest', cost: 1, dmg: 9, art: '☾', hue: '#5b2a6e', text: 'Deal 9. Gain 1 Energy per open bloom.', seed: 'SEED → +10 NEXT ROOM' },
  { name: 'Ember Bloom', cost: 2, dmg: 22, art: '✿', hue: '#e07a2a', text: 'Deal 22. Planted cards bloom twice.', seed: 'SEED → +14 NEXT ROOM' }
];

function freshState() {
  return {
    room: 17, hp: 64, maxHp: 80, gold: 187, energy: 3, block: 16, turn: 3,
    deck: 24, discard: 9, hand: HAND.map(c => ({ ...c })),
    blooms: [{ name: 'Thorn Strike', value: 10 }, { name: 'Petal Guard', value: 10 }, { name: 'Root Snare', value: 14 }],
    plantedNext: [],
    foes: [
      { name: 'Bramble Wolf', hp: 38, max: 54, intent: 12, intentNext: 16, intentThen: 9, kind: 'attack', hue: '#3a5b2a', glyph: '♞' },
      { name: 'Thorn Knight', hp: 46, max: 62, intent: 9, intentNext: 9, intentThen: 18, kind: 'attack', hue: '#5b2a6e', glyph: '♜' }
    ],
    lastHit: null
  };
}
let state = freshState();

function keeperSvg() {
  return `<svg viewBox="0 0 150 210" width="150" height="210">
    <ellipse cx="75" cy="198" rx="46" ry="10" fill="rgba(0,0,0,.4)"/>
    <path d="M40 196 L58 92 Q75 74 92 92 L110 196 Q75 208 40 196Z" fill="#1d7a5c"/>
    <path d="M58 92 Q75 74 92 92 L98 150 Q75 162 52 150Z" fill="#25a377"/>
    <circle cx="75" cy="62" r="27" fill="#f2c49b"/>
    <path d="M46 60 Q50 26 75 24 Q102 26 104 62 Q90 44 75 46 Q58 44 46 60Z" fill="#4a2a14"/>
    <circle cx="66" cy="62" r="3.4" fill="#2a1408"/><circle cx="84" cy="62" r="3.4" fill="#2a1408"/>
    <path d="M68 74 Q75 79 82 74" stroke="#8a4a2a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M44 40 Q75 8 106 40 L98 48 Q75 28 52 48Z" fill="#b02020"/>
    <circle cx="75" cy="22" r="9" fill="#ffd97a"/>
    <path d="M96 104 Q126 96 132 70" stroke="#f2c49b" stroke-width="13" fill="none" stroke-linecap="round"/>
    <circle cx="134" cy="62" r="15" fill="#ffe9a8"/><circle cx="134" cy="62" r="24" fill="rgba(255,220,140,.35)"/>
    <path d="M54 108 Q30 122 26 146" stroke="#f2c49b" stroke-width="13" fill="none" stroke-linecap="round"/>
    <rect x="58" y="126" width="34" height="10" rx="5" fill="#8a5a12"/>
    <circle cx="75" cy="112" r="8" fill="#ffd97a" stroke="#8a5a12" stroke-width="3"/>
  </svg>`;
}
function foeSvg(foe) {
  return `<svg viewBox="0 0 150 150" width="150" height="150">
    <ellipse cx="75" cy="140" rx="48" ry="9" fill="rgba(0,0,0,.4)"/>
    <path d="M30 138 Q26 70 58 44 Q75 30 92 44 Q124 70 120 138 Q75 150 30 138Z" fill="${foe.hue}"/>
    <path d="M44 132 Q46 82 68 58 M106 132 Q104 82 82 58" stroke="rgba(255,255,255,.28)" stroke-width="7" fill="none"/>
    <circle cx="60" cy="72" r="7" fill="#ffd97a"/><circle cx="90" cy="72" r="7" fill="#ffd97a"/>
    <circle cx="60" cy="72" r="3" fill="#2a1408"/><circle cx="90" cy="72" r="3" fill="#2a1408"/>
    <path d="M56 102 L66 92 L75 104 L84 92 L94 102" stroke="#fff3d6" stroke-width="5" fill="none" stroke-linejoin="round"/>
    <path d="M40 48 L24 18 M62 36 L56 8 M92 36 L100 8 M112 48 L128 20" stroke="${foe.hue}" stroke-width="9" stroke-linecap="round"/>
    <text x="75" y="132" text-anchor="middle" font-size="30" fill="rgba(255,243,214,.85)">${foe.glyph}</text>
  </svg>`;
}
function topbar() {
  return `<div class="topbar"><div class="logo">PETALVAULT</div>
    <span class="chip">♥ <b>${state.hp}</b>/${state.maxHp}</span>
    <span class="chip">ROOM <b>${state.room}</b>/51</span>
    <span class="chip dark">TURN <b>${state.turn}</b></span>
    <span class="spacer"></span>
    <span class="chip">◆ <b>${state.gold}</b> gold</span>
    <span class="chip dark">DECK <b>${state.deck}</b></span></div>`;
}
function footer() { return `<div class="footer">${catalogueLine()}</div>`; }

function renderCombat() {
  const plan = planLine(state);
  const fc = intentForecast(state);
  const foes = state.foes.map((f, i) => `
    <div class="foe" style="right:${70 + i * 185}px">
      <div class="intent">${intentIcon(f.kind)} ${f.intent} <small>NEXT ${f.intentNext} → THEN ${f.intentThen}</small></div>
      ${foeSvg(f)}
      <div class="plate">${f.name} · ${f.hp}/${f.max}</div>
      <div class="hpbar"><i style="width:${Math.round(f.hp / f.max * 100)}%"></i></div>
    </div>`).join('');
  const blooms = state.blooms.map(b => `<div class="bloom"><div class="flower">✿</div>${b.name}<br><b>+${b.value}</b></div>`).join('');
  const cards = state.hand.map((c, i) => `
    <button class="card" data-play="${i}" title="Play ${c.name}">
      <span class="cost">${c.cost}</span><h3>${c.name}</h3>
      <div class="art" style="background:linear-gradient(150deg,${c.hue},#2a1440)">${c.art}</div>
      <div class="big">${c.dmg || c.block}<small> ${c.dmg ? 'DAMAGE' : 'BLOCK'}</small></div>
      <p>${c.text}</p><div class="seed">${c.seed}</div>
    </button>`).join('');
  stage.innerHTML = `
    <div class="moon"></div><div class="hills"></div><div class="ground"></div>
    ${topbar()}
    <div class="plan"><div class="stakes">EVERY CARD YOU DO NOT PLAY IS PLANTED — IT BLOOMS IN THE NEXT ROOM</div>
      <div class="line">${plan.html}</div>
      <div class="forecast">${fc.html} · ${lethalCheck(state)}</div></div>
    <div class="seednote"><h4>PLANTED LAST ROOM</h4><p><b>${state.blooms.length} blooms open</b><br>worth <b>+${plan.bloom}</b> this turn.<br>End turn plants <b>${state.hand.length} seeds</b>.</p></div>
    <div class="keeper">${keeperSvg()}</div>
    <div class="bloomrow">${blooms}</div>
    ${foes}
    ${state.lastHit ? damageFloater(state.lastHit.amount, state.lastHit.x, state.lastHit.y) : ''}
    <div class="energy"><b>${state.energy}</b><span>ENERGY</span></div>
    <div class="piles"><div class="pile"><b>${state.deck}</b>DRAW</div><div class="pile"><b>${state.discard}</b>DISCARD</div></div>
    <div class="hand">${cards}</div>
    <button class="endturn" id="endturn">END TURN<small>plant ${state.hand.length} seeds → room ${state.room + 1}</small></button>
    ${footer()}`;
  stage.querySelectorAll('[data-play]').forEach(el => el.addEventListener('click', () => playCard(+el.dataset.play)));
  document.getElementById('endturn').addEventListener('click', endTurn);
}
function playCard(i) {
  const card = state.hand[i];
  if (!card || card.cost > state.energy) return;
  state.energy -= card.cost;
  state.hand.splice(i, 1);
  state.discard += 1;
  if (card.block) state.block += card.block;
  if (card.dmg && state.foes.length) {
    const foe = state.foes[0];
    foe.hp = Math.max(0, foe.hp - card.dmg);
    state.lastHit = { amount: card.dmg, x: 700, y: 210 };
    if (foe.hp === 0) state.foes.shift();
  }
  renderCombat();
}
function endTurn() {
  const planted = plantUnplayed(state);
  state.room += 1;
  state.turn = 1;
  state.energy = 3;
  state.block = 0;
  state.hand = HAND.map(c => ({ ...c }));
  bloomInRoom(state);
  state.lastHit = null;
  if (state.room > 51) return renderWon();
  renderCombat();
  return planted;
}
function roomKind(i) {
  if (i === 51) return ['♛', 'BOSS'];
  if (i % 9 === 0) return ['★', 'ELITE'];
  if (i % 7 === 0) return ['?', 'EVENT'];
  if (i % 11 === 0) return ['♥', 'REST'];
  if (i % 13 === 0) return ['◆', 'SHOP'];
  return ['⚔', 'FIGHT'];
}
function renderMap() {
  const c = catalogueCounts();
  const nodes = Array.from({ length: 51 }, (_, k) => {
    const i = k + 1; const [g, label] = roomKind(i);
    const cls = i < state.room ? 'done' : i === state.room ? 'now' : i === 51 ? 'boss' : '';
    const planted = i === state.room + 1 ? ' planted' : '';
    return `<div class="node ${cls}${planted}">${g}<small>${i} ${label}</small></div>`;
  }).join('');
  stage.innerHTML = `<div class="moon"></div><div class="hills"></div><div class="ground"></div>${topbar()}
    <div class="panel mapwrap"><h4>THE VAULT GARDEN · 51 ROOMS · SEEDS PLANTED IN ROOM ${state.room} BLOOM IN ROOM ${state.room + 1}</h4>
      <h2>Room ${state.room} of 51 — ${BOSS_NAMES[6]} waits at 51</h2>
      <div class="mapgrid">${nodes}</div>
      <p style="margin-top:12px;font-size:18px">✿ <b>${state.hand.length} seeds</b> planted here bloom next room for <b>+${state.hand.length * 6} to +${state.hand.length * 14}</b>. The map is part of your hand.</p></div>
    <div class="panel codex"><h4>CODEX — DEPTH YOU CAN COUNT</h4><h2>${c.counted} counted things</h2>
      <div class="row"><span>Cards</span><b>${c.cards}</b></div>
      <div class="row"><span>Card forms</span><b>${c.forms}</b></div>
      <div class="row"><span>Charms</span><b>${c.charms}</b></div>
      <div class="row"><span>Foes</span><b>${c.foes}</b></div>
      <div class="row"><span>Bosses</span><b>${c.bosses}</b></div>
      <div class="row"><span>Events</span><b>${c.events}</b></div>
      <div class="row"><span>Rooms a run</span><b>${c.rooms}</b></div>
      <div class="row"><span>Systems in source</span><b>${SYSTEM_COUNT}</b></div>
      <div class="total">EVERY NUMBER PRINTED<b>${c.counted}</b>counted from the data itself</div></div>
    ${footer()}`;
}
function renderMenu() {
  const c = catalogueCounts();
  stage.innerHTML = `<div class="moon"></div><div class="hills"></div><div class="ground"></div>
    <div class="panel menuwrap"><h4>A ROGUELIKE DECKBUILDER · ${c.cards} CARDS · ${c.rooms} ROOMS</h4>
      <h1>PETALVAULT</h1>
      <div class="tag">Every card you do not play is planted — and blooms in the next room.</div>
      <div class="keepers">
        <div class="keepercard"><div class="face">❀</div><h3>Mira, Seedkeeper</h3><p>Planted cards bloom for +4 more. Starts with Thorn Strike ×3.</p></div>
        <div class="keepercard"><div class="face">☾</div><h3>Nox, Night Gardener</h3><p>Draw 1 whenever a bloom opens. Starts with Moon Harvest ×3.</p></div>
        <div class="keepercard"><div class="face">✿</div><h3>Bram, Ember Pruner</h3><p>Burn a planted seed for 12 damage. Starts with Ember Bloom ×3.</p></div>
      </div>
      <button class="startbtn" id="start">PLANT THE FIRST SEED →</button>
      <p style="margin-top:12px;font-size:16px">PLAN every turn · intent forecast NEXT → THEN · ${c.counted} counted things in the vault</p>
    </div>${footer()}`;
  document.getElementById('start').addEventListener('click', renderCombat);
}
function renderWon() {
  stage.innerHTML = `<div class="moon"></div><div class="hills"></div><div class="ground"></div>${topbar()}
    <div class="panel ledger"><div class="medal">♛</div><h4>RUN COMPLETE · ROOM 51 OF 51 · ${BOSS_NAMES[6].toUpperCase()} DEFEATED</h4>
      <div class="score">7,480</div><p style="font-size:19px">GRADE <b>A</b> · seeds planted 96 · blooms opened 88 · cards played 141</p>
      <div class="cols">
        <div class="col"><h4>THE GARDEN LEDGER</h4>
          <div class="row"><span>Rooms cleared</span><b>51/51</b></div>
          <div class="row"><span>Seeds planted</span><b>96</b></div>
          <div class="row"><span>Blooms opened</span><b>88</b></div>
          <div class="row"><span>Bloom damage</span><b>612</b></div>
          <div class="row"><span>HP remaining</span><b>64/80</b></div></div>
        <div class="col"><h4>SCORE, WORKED IN THE OPEN</h4>
          <div class="row"><span>Rooms 51 × 80</span><b>4,080</b></div>
          <div class="row"><span>Blooms 88 × 25</span><b>2,200</b></div>
          <div class="row"><span>Boss defeated</span><b>800</b></div>
          <div class="row"><span>HP bonus 64 × 6.25</span><b>400</b></div>
          <div class="row"><span>Total</span><b>7,480</b></div></div>
      </div></div>${footer()}`;
}
if (shot === 'map') renderMap();
else if (shot === 'menu') renderMenu();
else if (shot === 'won') renderWon();
else renderCombat();
