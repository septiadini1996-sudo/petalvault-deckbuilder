// Victory garden celebration: the won frame stops reading as a form.
// A bloom arch crowns the panel, Mira stands in the hero band with her
// lantern raised, the score sits inside a laurel wreath, the defeated
// hedge wilts at full size on the right, and a flower bed grows along
// the ledger's foot — the garden she planted, finally open.
export function bloomArch() {
  const blooms = [];
  const hues = ['#e86aa8', '#f2a03d', '#b45fd0', '#e84a5f', '#ffd97a'];
  for (let i = 0; i < 17; i++) {
    const t = i / 16;
    const x = 30 + 740 * t;
    const y = 34 - 26 * Math.sin(t * Math.PI);
    const r = 9 + 5 * Math.sin(t * Math.PI);
    const petals = [];
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2 + i;
      petals.push(`<ellipse cx="${(x + r * .62 * Math.cos(a)).toFixed(1)}" cy="${(y + r * .62 * Math.sin(a)).toFixed(1)}" rx="${(r * .58).toFixed(1)}" ry="${(r * .34).toFixed(1)}" fill="${hues[i % 5]}" transform="rotate(${(a * 57.3).toFixed(0)} ${(x + r * .62 * Math.cos(a)).toFixed(1)} ${(y + r * .62 * Math.sin(a)).toFixed(1)})"/>`);
    }
    blooms.push(`<ellipse cx="${(x - r).toFixed(1)}" cy="${(y + 7).toFixed(1)}" rx="${(r * .9).toFixed(1)}" ry="${(r * .36).toFixed(1)}" fill="#1d5c3e" transform="rotate(-24 ${(x - r).toFixed(1)} ${(y + 7).toFixed(1)})"/>`);
    blooms.push(petals.join(''));
    blooms.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * .34).toFixed(1)}" fill="#fff3d6" stroke="#c9a24d"/>`);
  }
  return `<svg class="bloomarch" viewBox="0 0 800 52" aria-hidden="true">${blooms.join('')}</svg>`;
}

// Flower bed along the ledger foot: stems, leaves and open blooms in
// three rows, denser at the corners, so the panel grows out of a garden.
export function flowerBed() {
  const bed = [];
  const hues = ['#e86aa8', '#ffd97a', '#b45fd0', '#f2a03d', '#ff8fab'];
  for (let i = 0; i < 26; i++) {
    const x = 14 + i * 30 + (i % 3) * 5;
    const h = 20 + ((i * 37) % 17);
    const r = 6 + ((i * 13) % 4);
    bed.push(`<path d="M${x} 46 Q${x + 3} ${46 - h / 2} ${x} ${46 - h}" stroke="#1d5c3e" stroke-width="3" fill="none"/>`);
    bed.push(`<ellipse cx="${x - 6}" cy="${42 - h / 2}" rx="7" ry="3" fill="#2c7a4a" transform="rotate(-28 ${x - 6} ${42 - h / 2})"/>`);
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2 + i * .7;
      bed.push(`<circle cx="${(x + r * .66 * Math.cos(a)).toFixed(1)}" cy="${(46 - h + r * .66 * Math.sin(a)).toFixed(1)}" r="${(r * .52).toFixed(1)}" fill="${hues[i % 5]}"/>`);
    }
    bed.push(`<circle cx="${x}" cy="${46 - h}" r="${(r * .36).toFixed(1)}" fill="#fff3d6"/>`);
  }
  return `<svg class="flowerbed" viewBox="0 0 800 48" aria-hidden="true">${bed.join('')}</svg>`;
}

// MVP card as a card, not a sentence: mini Ember Bloom with its cost,
// form badge and the 214 of 612 it dealt, beside three charm medallions.
export function mvpCardMini() {
  return `<span class="mvpcardmini"><span class="minicost">2</span>` +
    `<span class="miniart">✿</span><b>Ember Bloom</b><i>form II</i></span>`;
}
export function charmMedallions() {
  const charms = [['●', 'Acorn', '#8a5a12'], ['✦', 'Brass Bee', '#c9a24d'], ['◉', 'Amber Eye', '#e07a2a']];
  return charms.map(([glyph, name, hue]) =>
    `<span class="charmmedal" style="--hue:${hue}"><b>${glyph}</b>${name}</span>`).join('');
}
