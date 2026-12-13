// Damage numbers that land: big, hard-shadowed, readable at contact-sheet size.
export function damageFloater(amount, x, y) {
  return `<div class="dmg" style="left:${x}px;top:${y}px">-${amount}</div>`;
}
export function blockFloater(amount, x, y) {
  return `<div class="dmg" style="left:${x}px;top:${y}px;color:#b8ffe0;text-shadow:0 3px 0 #176b45">+${amount} 🛡</div>`;
}
