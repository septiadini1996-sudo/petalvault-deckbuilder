// The boss that looks evil: The Hungry Hedge, final boss of room 51,
// drawn as a character at last instead of a name in a heading. A hedge
// beast with a thorn crown, horns, glowing red eyes under a heavy brow,
// a fang-filled maw, clawed vine arms and dead petals in its branches.
// It looms behind the cover fight, glares from the map and menu strips,
// and lies defeated under a stamp in the ledger. Drawn, never pasted.
import { hungryHedge } from '../bosses/hungry-hedge.js';
import { bossAlive } from './figures-that-feel-alive.js';

function hedgeBody(defeated) {
  const eye = defeated
    ? `<path d="M92 92 l18 18 M110 92 l-18 18 M150 92 l18 18 M168 92 l-18 18"
         stroke="#ff5a4a" stroke-width="7" stroke-linecap="round"/>`
    : `<ellipse cx="101" cy="101" rx="17" ry="10" fill="#ff2a1a"/>
       <ellipse cx="159" cy="101" rx="17" ry="10" fill="#ff2a1a"/>
       <ellipse cx="101" cy="101" rx="6" ry="9" fill="#2a0505"/>
       <ellipse cx="159" cy="101" rx="6" ry="9" fill="#2a0505"/>
       <circle cx="96" cy="97" r="3" fill="#ffd9d0"/>
       <circle cx="154" cy="97" r="3" fill="#ffd9d0"/>`;
  return `
  <ellipse cx="130" cy="228" rx="104" ry="12" fill="rgba(0,0,0,.55)"/>
  <path d="M34 128 C8 112 2 84 14 58 C26 82 40 94 58 100Z" fill="#122b16"/>
  <path d="M226 128 C252 112 258 84 246 58 C234 82 220 94 202 100Z" fill="#122b16"/>
  <path d="M18 66 l-8-22 M242 66 l8-22" stroke="#0c1f10" stroke-width="7" stroke-linecap="round"/>
  <path d="M52 224 C38 176 42 128 62 96 L50 70 L76 88 L74 52 L98 78 L104 38
           L124 68 L140 34 L150 70 L176 44 L180 82 L206 62 L198 96
           C218 128 222 176 208 224 C164 238 96 238 52 224Z" fill="url(#hedge)"/>
  <path d="M62 96 L50 70 L76 88 L74 52 L98 78 L104 38 L124 68 L140 34 L150 70
           L176 44 L180 82 L206 62 L198 96" fill="none" stroke="#060f08"
        stroke-width="6" stroke-linejoin="round"/>
  <path d="M70 210 C78 168 84 140 96 122 M190 210 C182 168 176 140 164 122
           M104 222 C108 190 112 168 118 150 M156 222 C152 190 148 168 142 150"
        stroke="rgba(0,0,0,.45)" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M58 150 l-34 26 M202 150 l34 26" stroke="#17351a" stroke-width="17"
        stroke-linecap="round"/>
  <path d="M24 176 l-14 18 M30 182 l-4 22 M38 184 l8 20
           M236 176 l14 18 M230 182 l4 22 M222 184 l-8 20"
        stroke="#e8dcc0" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M72 84 L118 98 M188 84 L142 98" stroke="#060f08" stroke-width="13"
        stroke-linecap="round"/>
  ${eye}
  <path d="M84 138 C104 126 156 126 176 138 C172 172 152 190 130 190
           C108 190 88 172 84 138Z" fill="#1a0508"/>
  <path d="M90 140 l9 24 9-20 10 26 10-22 10 22 10-26 9 20 9-24
           l4 14 C150 166 110 166 86 154Z" fill="#fff3d6"/>
  <path d="M104 184 l8-16 8 14 10-18 10 18 8-14 8 16
           C140 192 120 192 104 184Z" fill="#e8dcc0"/>
  <path d="M116 176 q14 10 28 0 q-4 12-14 12 q-10 0-14-12Z" fill="#8a1d2e"/>
  <circle cx="66" cy="128" r="6" fill="#5b1030"/><circle cx="194" cy="128" r="6" fill="#5b1030"/>
  <path d="M60 122 q6-8 12 0 q-6 8-12 0 M188 122 q6-8 12 0 q-6 8-12 0" fill="#8a2a4a"/>
  <path d="M96 66 q34-18 68 0" stroke="#c9a24d" stroke-width="5" fill="none"/>
  <circle cx="130" cy="54" r="8" fill="#b02020" stroke="#ffd97a" stroke-width="2.5"/>
  <path d="M84 206 q46 14 92 0" stroke="rgba(255,90,74,.5)" stroke-width="4" fill="none"/>`;
}

export function bossSvg(defeated = false) {
  return `<svg viewBox="0 0 260 240" aria-label="${hungryHedge.name}, final boss">
  <defs><linearGradient id="hedge${defeated ? '-dead' : ''}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${defeated ? '#3a4a3a' : '#2e5b26'}"/>
    <stop offset=".55" stop-color="${defeated ? '#22301f' : '#17351a'}"/>
    <stop offset="1" stop-color="#0c1f10"/></linearGradient></defs>
  ${hedgeBody(defeated).replace('url(#hedge)', `url(#hedge${defeated ? '-dead' : ''})`)}
  ${defeated ? '' : bossAlive()}
  </svg>`;
}

// Cover: the boss looms behind the fight, eyes over the foes' heads,
// named in a chip so the judge knows whose garden this is.
export function bossLooming() {
  // The name chip is a sibling of the looming boss, not a child: inside
  // the filtered bossloom it could never rise above the foes, and its
  // text was clipped behind their heads.
  return `<div class="bossloom">${bossSvg()}</div>
    <div class="bosschip">♛ ${hungryHedge.name.toUpperCase()} · ROOM 51</div>`;
}

// Map and menu: one strip, portrait plus the numbers that matter —
// HP and the three-turn intent, read from the boss data itself.
export function bossStrip() {
  const [a, b, c] = hungryHedge.intent;
  return `<div class="bossstrip"><div class="bossface">${bossSvg()}</div>
    <div class="bosstext"><b>♛ FINAL BOSS · ${hungryHedge.name.toUpperCase()}</b>
    <span>HP <b>${hungryHedge.hp}</b> · INTENT <b>${a} → ${b} → ${c}</b> · room 51</span></div></div>`;
}

// Won: the same beast, eyes crossed out, under a DEFEATED stamp.
export function bossDefeated() {
  return `<div class="bossdead">${bossSvg(true)}<div class="deadstamp">DEFEATED</div></div>`;
}

// Cover foes borrow the boss's menace: red glow behind the eyes,
// claw scratches and a torn petal, so the whole enemy side reads evil.
export function foeMenace(wolf) {
  return `<g>
    <circle cx="66" cy="72" r="14" fill="rgba(255,42,26,.35)"/>
    <circle cx="100" cy="72" r="14" fill="rgba(255,42,26,.35)"/>
    <circle cx="66" cy="72" r="4.6" fill="#ff2a1a"/>
    <circle cx="100" cy="72" r="4.6" fill="#ff2a1a"/>
    <path d="M54 56 l20 8 M112 56 l-20 8" stroke="#060f08" stroke-width="7" stroke-linecap="round"/>
    <path d="${wolf ? 'M40 128 l22 14 M42 140 l20 10' : 'M118 124 l16 18 M126 118 l12 20'}"
      stroke="rgba(255,90,74,.75)" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M30 150 q10-10 20 0 q-10 10-20 0Z" fill="#5b1030"/>
    <path d="M34 146 l12 8" stroke="#2a0a18" stroke-width="2.4"/>
  </g>`;
}
