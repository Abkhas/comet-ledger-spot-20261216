// Plate generation: 864 plates, 13 named slips each, anchors spaced
// at least MIN_GAP px apart, no two plates alike. Pure data — the
// validator imports this same module and audits every plate.
import { PLATES, PLATES_PER_HALL, DIFFS_PER_PLATE, KINDS_N } from './config.js';
import { rng, seedFor } from './rng.js';

// Anchor slots inside one chart panel (330x340 local px): a 5x4 lattice
// with 64px columns and 76px rows; seeded jitter is capped at 2px so the
// closest two anchors can never come nearer than 60px.
const COLS = [38, 102, 166, 230, 294];
const ROWS = [54, 130, 206, 282];
export const SLOTS = ROWS.flatMap((y) => COLS.map((x) => ({ x, y })));

export function plateData(plate) {
  const r = rng(seedFor(plate));
  const order = SLOTS.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const slips = order.slice(0, DIFFS_PER_PLATE).map((slot, i) => {
    const s = SLOTS[slot];
    return {
      slot,
      x: s.x + Math.round((r() * 2 - 1) * 2),
      y: s.y + Math.round((r() * 2 - 1) * 2),
      // 11 is coprime with 72, so the 13 kinds on a plate are all distinct
      // and every kind is used across the ledger.
      kind: (plate * 7 + i * 11) % KINDS_N,
      variant: Math.floor(r() * 3),
    };
  }).sort((a, b) => a.slot - b.slot);
  return {
    plate,
    hall: Math.floor(plate / PLATES_PER_HALL),
    slips,
    signature: slips.map((s) => `${s.slot}:${s.kind}:${s.variant}`).join('|'),
  };
}

export function auditAll() {
  const seen = new Set();
  const kindsUsed = new Set();
  let diffs = 0;
  let minGap = Infinity;
  for (let p = 0; p < PLATES; p++) {
    const d = plateData(p);
    seen.add(d.signature);
    diffs += d.slips.length;
    for (const s of d.slips) kindsUsed.add(s.kind);
    for (let i = 0; i < d.slips.length; i++) {
      for (let j = i + 1; j < d.slips.length; j++) {
        const dx = d.slips[i].x - d.slips[j].x;
        const dy = d.slips[i].y - d.slips[j].y;
        minGap = Math.min(minGap, Math.hypot(dx, dy));
      }
    }
  }
  return { plates: PLATES, diffs, unique: seen.size, kinds: kindsUsed.size, minGap: Math.floor(minGap) };
}
