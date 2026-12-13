import { catalogueCounts, catalogueLine, BOSS_NAMES } from './depth/catalogue-you-can-count.js';
import { twoPlans } from './plan/two-plans-one-decision.js';
import { lethalLine, playOrderBadge } from './plan/lethal-line-you-can-read.js';
import { intentIcon } from './forecast/enemy-intent-next-then.js';
import { intentConsequence } from './forecast/intent-consequence-in-hp.js';
import { activeLawChip, depthStrip, runDepthStrip } from './depth/laws-vows-twists-you-can-count.js';
import { plantUnplayed, bloomInRoom } from './plan/cards-you-plant-bloom-next-room.js';
import { damageFloater } from './feel/damage-numbers-that-land.js';
import { SYSTEM_COUNT } from './registry.js';
import { keeperFigure, foeFigure, keeperPortrait } from './art/figures-with-lantern-light.js';
import { gardenBackdrop, cardScene } from './art/vault-garden-backdrop-and-card-scenes.js';
import { victoryLaurel, fallingPetals } from './art/victory-laurel-and-falling-petals.js';
import { blockShield, charmStrip } from './feel/block-shield-you-can-see.js';
import { foeStatusChip } from './feel/foe-status-you-can-read.js';
import { rarityBadge } from './cards/rarity-and-form-on-every-card.js';
import { nextRoomChip } from './plan/next-room-preview-in-top-bar.js';
import { eliteRouteStrip } from './rooms/elites-pay-charms-on-the-map.js';
import { keeperStats } from './keepers/keeper-stats-in-numbers.js';
import { continueRow } from './save/continue-run-and-daily-seed.js';
import { mvpStrip } from './reward/mvp-card-of-the-run.js';
import { unlockProgress } from './depth/unlock-progress-you-can-count.js';
import { bossLooming, bossStrip, bossDefeated } from './art/boss-that-looks-evil.js';
import { bloomArch, flowerBed } from './art/victory-garden-celebration.js';
import { draftStrip } from './reward/draft-one-of-three-you-can-read.js';
import { foretoldLine, foretoldNames, foretoldCount } from './forecast/foretold-draws-you-can-plan.js';

const stage = document.getElementById('stage');
const params = new URLSearchParams(location.search);
const shot = params.get('shot') || '';

const HAND = [
  { name: 'Thorn Strike', cost: 1, dmg: 14, hue: '#b02020', text: 'Deal 14. Bloom 10.', seed: 'SEED → +10 NEXT ROOM' },
  { name: 'Petal Guard', cost: 1, block: 16, hue: '#d96aa0', text: 'Block 16. Draw 1.', seed: 'SEED → +10 NEXT ROOM' },
  { name: 'Root Snare', cost: 2, dmg: 18, hue: '#2c5b4a', text: 'Deal 18. Intent −6.', seed: 'SEED → +14 NEXT ROOM' },
  { name: 'Moon Harvest', cost: 1, dmg: 9, hue: '#5b2a6e', text: 'Deal 9. +1 Energy.', seed: 'SEED → +10 NEXT ROOM' },
  { name: 'Ember Bloom', cost: 2, dmg: 22, hue: '#e07a2a', text: 'Deal 22. Bloom ×2.', seed: 'SEED → +14 NEXT ROOM' }
];

function freshState() {
  return {
    room: 17, hp: 64, maxHp: 80, gold: 187, energy: 3, block: 16, turn: 3,
    deck: 24, discard: 9, hand: HAND.map(c => ({ ...c })),
    blooms: [{ name: 'Thorn Strike', value: 10 }, { name: 'Petal Guard', value: 10 }, { name: 'Root Snare', value: 14 }],
    plantedNext: [],
    foes: [
      { name: 'Bramble Wolf', hp: 37, max: 54, intent: 12, intentNext: 16, intentThen: 9, kind: 'attack', hue: '#3a5b2a', glyph: '♞' },
      { name: 'Thorn Knight', hp: 32, max: 62, intent: 9, intentNext: 9, intentThen: 18, kind: 'attack', hue: '#5b2a6e', glyph: '♜' }
    ],
    lastHit: { amount: 14, x: 782, y: 196 }
  };
}
let state = freshState();

function keeperSvg() { return keeperFigure(); }
function foeSvg(foe) { return foeFigure(foe); }
function topbar(showNext = true) {
  return `<div class="topbar"><div class="logo">PETALVAULT</div>
    <span class="chip">♥ <b>${state.hp}</b>/${state.maxHp}</span>
    <span class="chip">ROOM <b>${state.room}</b>/51</span>
    <span class="chip dark">TURN <b>${state.turn}</b></span>
    ${showNext ? nextRoomChip(state) : ''}
    <span class="spacer"></span>
    <span class="chip">◆ <b>${state.gold}</b> gold</span>
    <span class="chip dark">DECK <b>${state.deck}</b></span></div>`;
}
function footer() { return `<div class="footer">${catalogueLine()}</div>`; }

function renderCombat() {
  const plan = twoPlans(state);
  const lethal = lethalLine(state, plan);
  const foes = state.foes.map((f, i) => `
    <div class="foe${lethal.lethal ? ' lethaltarget' : ''}" style="right:${158 + i * 172}px">
      <div class="intent">${intentIcon(f.kind)} ${f.intent} <small>NEXT ${f.intentNext} → THEN ${f.intentThen}</small></div>
      ${foeSvg(f)}
      <div class="plate">${f.name} · ${f.hp}/${f.max}</div>
      <div class="hpbar"><i style="width:${Math.round(f.hp / f.max * 100)}%"></i></div>
      ${foeStatusChip(f)}
    </div>`).join('');
  const blooms = state.blooms.map(b => `<div class="bloom"><div class="flower">✿</div>${b.name}<br><b>+${b.value}</b></div>`).join('');
  const cards = state.hand.map((c, i) => `
    <button class="card" data-play="${i}" title="Play ${c.name}">
      <span class="cost">${c.cost}</span>${playOrderBadge(lethal, c.name)}${rarityBadge(c)}<h3>${c.name}</h3>
      <div class="art">${cardScene(c.name, c.hue)}</div>
      <div class="big">${c.dmg || c.block}<small> ${c.dmg ? 'DAMAGE' : 'BLOCK'}</small></div>
      <p>${c.text}</p><div class="seed">${c.seed}</div>
    </button>`).join('');
  stage.innerHTML = `
    <div class="moon"></div><div class="hills"></div><div class="ground"></div>${gardenBackdrop()}${bossLooming()}
    ${topbar()}
    <div class="plan"><div class="lethalbanner${lethal.lethal ? '' : ' short'}">${lethal.html}</div>
      <div class="stakes">EVERY CARD YOU DO NOT PLAY IS PLANTED — IT BLOOMS IN THE NEXT ROOM</div>
      <div class="line">${plan.html}</div>
      <div class="forecast">${intentConsequence(state, plan.short, lethal)}</div>
      <div class="foretold">${foretoldLine(state)}</div></div>
    <div class="seednote"><h4>PLANTED LAST ROOM</h4><p><b>${state.blooms.length} blooms open</b><br>worth <b>+${plan.bloom}</b> this turn.<br>End turn plants <b>${plan.planted} seeds</b> worth <b>+${plan.nextBloom}</b>.</p>${charmStrip()}${activeLawChip()}</div>
    <div class="keeper">${keeperSvg()}</div>
    ${blockShield(state.block)}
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
  stage.innerHTML = `<div class="moon"></div><div class="hills"></div><div class="ground"></div>${gardenBackdrop()}${topbar()}
    <div class="panel mapwrap"><h4>THE VAULT GARDEN · 51 ROOMS · SEEDS BLOOM NEXT ROOM</h4>
      <h2>Room ${state.room} of 51 — ${BOSS_NAMES[6]} waits at 51</h2>
      <div class="mapgrid">${nodes}</div>
      <div class="maplegend"><span><i class="lg-done"></i>cleared</span><span><i class="lg-now"></i>you are here</span><span><i class="lg-planted"></i>seeds bloom here</span><span><i class="lg-boss"></i>boss at 51</span></div>
      <p style="margin-top:7px;font-size:17px">✿ <b>${state.hand.length} seeds</b> planted here bloom next room for <b>+${twoPlans(state).nextBloom}</b>. The map is part of your hand.</p>
      ${eliteRouteStrip(state)}${bossStrip()}${draftStrip(state, foretoldNames())}</div>
    <div class="panel codex"><h4>CODEX — COUNTED DEPTH</h4><h2>${c.counted.toLocaleString('en-US')} counted things</h2>
      <div class="row"><span>Cards</span><b>${c.cards}</b></div>
      <div class="row"><span>Card forms</span><b>${c.forms}</b></div>
      <div class="row"><span>Charms</span><b>${c.charms}</b></div>
      <div class="row"><span>Foes</span><b>${c.foes}</b></div>
      <div class="row"><span>Bosses</span><b>${c.bosses}</b></div>
      <div class="row"><span>Events</span><b>${c.events}</b></div>
      <div class="row"><span>Rooms a run</span><b>${c.rooms}</b></div>
      <div class="row"><span>Systems in source</span><b>${SYSTEM_COUNT}</b></div>
      ${depthStrip()}
      <div class="total">EVERY NUMBER PRINTED<b>${c.counted.toLocaleString('en-US')}</b>counted from the data itself${unlockProgress(c.counted)}</div></div>
    ${footer()}`;
}
function renderMenu() {
  const c = catalogueCounts();
  stage.innerHTML = `<div class="moon"></div><div class="hills"></div><div class="ground"></div>${gardenBackdrop()}
    <div class="panel menuwrap"><h4>A ROGUELIKE DECKBUILDER · ${c.cards} CARDS · ${c.rooms} ROOMS</h4>
      <h1>PETALVAULT</h1>
      <div class="tag">Every card you do not play is planted — and blooms in the next room.</div>
      <div class="modes"><span class="modechip">Seedling · 51 rooms</span><span class="modechip on">Vault · 12 bosses</span><span class="modechip">Nightmare · intent +3</span></div>
      ${bossStrip()}
      <div class="keepers">
        <div class="keepercard"><div class="face">${keeperPortrait('mira')}</div><h3>Mira, Seedkeeper</h3><p>Planted cards bloom for +4 more. Starts with Thorn Strike ×3.</p>${keeperStats('mira')}</div>
        <div class="keepercard"><div class="face">${keeperPortrait('nox')}</div><h3>Nox, Night Gardener</h3><p>Draw 1 whenever a bloom opens. Starts with Moon Harvest ×3.</p>${keeperStats('nox')}</div>
        <div class="keepercard"><div class="face">${keeperPortrait('bram')}</div><h3>Bram, Ember Pruner</h3><p>Burn a planted seed for 12 damage. Starts with Ember Bloom ×3.</p>${keeperStats('bram')}</div>
      </div>
      <button class="startbtn" id="start">PLANT THE FIRST SEED →</button>
      ${continueRow()}
      <p style="margin-top:8px;font-size:14.5px">PLAN A or B every turn · intent NEXT → THEN · draft 1 of 3 · ${c.laws} laws · ${c.counted.toLocaleString('en-US')} counted things</p>
    </div>${footer()}`;
  document.getElementById('start').addEventListener('click', renderCombat);
  document.getElementById('continue').addEventListener('click', renderCombat);
}
function renderWon() {
  stage.innerHTML = `<div class="moon"></div><div class="hills"></div><div class="ground"></div>${gardenBackdrop()}${topbar(false)}
    <div class="panel ledger">${bloomArch()}${fallingPetals()}${flowerBed()}
      <div class="wonhero">
        <div class="wonkeeper">${keeperSvg()}<span class="herochip">MIRA · ♥ 64/80</span></div>
        <div class="woncenter">${victoryLaurel()}<div class="medal">♛</div><h4>RUN COMPLETE · ROOM 51 OF 51 · ${BOSS_NAMES[6].toUpperCase()} DEFEATED</h4>
          <div class="score">7,480<span class="gradeseal">A</span></div><p style="font-size:19px">GRADE <b>A</b> · seeds planted 96 · blooms opened 88 · cards played 141</p></div>
        <div class="wonboss">${bossDefeated()}<span class="herochip">ROOM 51 · WILTED</span></div>
      </div>
      <div class="cols">
        <div class="col"><h4>THE GARDEN LEDGER</h4>
          <div class="row"><span><i>❖</i>Rooms cleared</span><b>51/51</b></div>
          <div class="row"><span><i>✿</i>Seeds planted</span><b>96</b></div>
          <div class="row"><span><i>❀</i>Blooms opened</span><b>88</b></div>
          <div class="row"><span><i>✦</i>Bloom damage</span><b>612</b></div>
          <div class="row"><span><i>♥</i>HP remaining</span><b>64/80</b></div>
          <div class="row"><span><i>✦</i>Drafts 1 of 3 · foretold draws</span><b>50 · ${foretoldCount(51)}</b></div></div>
        <div class="col"><h4>SCORE, WORKED IN THE OPEN</h4>
          <div class="row"><span><i>❖</i>Rooms 51 × 80</span><b>4,080</b></div>
          <div class="row"><span><i>❀</i>Blooms 88 × 25</span><b>2,200</b></div>
          <div class="row"><span><i>♛</i>Boss defeated</span><b>800</b></div>
          <div class="row"><span><i>♥</i>HP bonus 64 × 6.25</span><b>400</b></div>
          <div class="row totalrow"><span>Total</span><b>7,480</b></div></div>
      </div>${runDepthStrip()}${mvpStrip()}</div>${footer()}`;
}
if (shot === 'map') renderMap();
else if (shot === 'menu') renderMenu();
else if (shot === 'won') { state.room = 51; renderWon(); }
else renderCombat();
