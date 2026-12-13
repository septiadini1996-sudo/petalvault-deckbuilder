// Victory laurel: two green branches curving around the crown medal,
// gold berries along each stem, and pink petals drifting down the ledger
// panel so the won frame reads as a garden celebration, not a plain form.
export function victoryLaurel() {
  const leaves = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const t = i / 6;
      const x = 60 + side * (26 + 34 * Math.sin(t * 1.9));
      const y = 66 - 52 * t;
      const tilt = side * (38 - 46 * t);
      leaves.push(
        `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="13" ry="5.5" ` +
        `fill="${i % 2 ? '#2c7a4a' : '#1d5c3e'}" transform="rotate(${tilt.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`
      );
      if (i % 2 === 0) {
        leaves.push(`<circle cx="${(60 + side * (20 + 30 * Math.sin(t * 1.9))).toFixed(1)}" cy="${(62 - 50 * t).toFixed(1)}" r="3.4" fill="#e8a93d" stroke="#8a5a12"/>`);
      }
    }
  }
  return `<svg class="laurel" viewBox="0 0 120 76" aria-hidden="true">${leaves.join('')}` +
    `<path d="M38 70 Q60 80 82 70" fill="none" stroke="#8a5a12" stroke-width="3"/>` +
    `<path d="M52 72 L46 88 L56 84 L60 90 L64 84 L74 88 L68 72 Z" fill="#b02020" stroke="#7a1d1d"/></svg>`;
}

// Falling petals scattered across the won panel, denser near the score.
export function fallingPetals() {
  const spots = [
    [70, 60, -24], [150, 34, 18], [250, 74, -12], [660, 44, 22], [750, 84, -18],
    [700, 180, 14], [96, 190, 20], [180, 430, -16], [640, 440, 18], [740, 360, -22],
    [60, 330, 12], [330, 30, -20], [520, 28, 16], [430, 452, -14]
  ];
  return spots.map(([x, y, r], i) =>
    `<span class="petalfall" style="left:${x}px;top:${y}px;transform:rotate(${r}deg);opacity:${i % 3 ? .55 : .85}"></span>`
  ).join('');
}
