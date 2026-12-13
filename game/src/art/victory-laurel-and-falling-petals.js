// Victory laurel: branches flank the score clear of every digit and word.
export function victoryLaurel() {
  const leaves = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const t = i / 6;
      const x = 200 + side * (140 + 18 * Math.sin(t * 1.9));
      const y = 68 - 54 * t;
      const tilt = side * (38 - 46 * t);
      leaves.push(
        `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="12" ry="5.5" ` +
        `fill="${i % 2 ? '#2c7a4a' : '#1d5c3e'}" transform="rotate(${tilt.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`
      );
      if (i % 2 === 0) {
        leaves.push(`<circle cx="${(200 + side * (131 + 16 * Math.sin(t * 1.9))).toFixed(1)}" cy="${(64 - 52 * t).toFixed(1)}" r="3.4" fill="#e8a93d" stroke="#8a5a12"/>`);
      }
    }
    leaves.push(`<path d="M${200 + side * 138} 72 Q${200 + side * 160} 40 ${200 + side * 150} 8" fill="none" stroke="#8a5a12" stroke-width="3"/>`);
  }
  return `<svg class="laurel" viewBox="0 0 400 80" aria-hidden="true">${leaves.join('')}</svg>`;
}

// Falling petals hug the panel edges only.
export function fallingPetals() {
  const spots = [
    [8, 120, -24], [14, 210, 18], [6, 310, -12], [12, 400, 22],
    [788, 120, -18], [794, 215, 14], [786, 315, 20], [792, 405, -16]
  ];
  return spots.map(([x, y, r], i) =>
    `<span class="petalfall" style="left:${x}px;top:${y}px;transform:rotate(${r}deg);opacity:${i % 3 ? .55 : .85}"></span>`
  ).join('');
}
