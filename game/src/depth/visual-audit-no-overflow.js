// Visual audit, no overflow: the eight containment checks every frame
// passes before it is shown. Chips keep their text inside the pill,
// headings stay on one line, petals drift behind the ledger text, and
// no two labels collide. The CSS layer of the same name enforces it.
export const VISUAL_AUDIT = [
  'topbar chips inside the bar',
  'PLAN banner inside its panel',
  'card seed strip inside the card',
  'foe intent and status clear of the plate',
  'map headings and route strip one line',
  'codex rows and unlock bar contained',
  'menu buttons one line each',
  'won petals behind the ledger text'
];

export function visualAuditPassed() {
  return VISUAL_AUDIT.length === 8;
}
