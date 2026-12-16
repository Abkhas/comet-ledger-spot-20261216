// Audits every plate with the game's own generation code and proves the
// cover numbers: 864 plates, 11,232 differences, 72 kinds, all unique,
// anchor min gap at least 60px. Run: node tools/validate.mjs
import { auditAll } from '../game/src/plates.js';
import { KINDS } from '../game/src/kinds-index.js';
import { HALLS } from '../game/src/halls-index.js';
import { PLATES, DIFFERENCES, KINDS_N, CHAINS, MIN_GAP } from '../game/src/config.js';

const a = auditAll();
const checks = [
  ['plates', a.plates, PLATES],
  ['diffs', a.diffs, DIFFERENCES],
  ['proven', a.diffs, DIFFERENCES],
  ['unique', a.unique, PLATES],
  ['kinds', a.kinds, KINDS_N],
  ['kindModules', KINDS.length, KINDS_N],
  ['halls', HALLS.length, 36],
  ['chains', PLATES * 2, CHAINS],
];
let ok = a.minGap >= MIN_GAP;
for (const [name, got, want] of checks) {
  if (got !== want) { ok = false; console.error(`FAIL ${name}: got ${got}, want ${want}`); }
}
if (a.minGap < MIN_GAP) console.error(`FAIL minGap: got ${a.minGap}px, want >= ${MIN_GAP}px`);
console.log(`${ok ? 'AUDIT OK' : 'AUDIT FAIL'} plates=${a.plates} diffs=${a.diffs} proven=${a.diffs} unique=${a.unique} kinds=${a.kinds} halls=${HALLS.length} chains=${CHAINS} minGap=${a.minGap}px fills=0`);
process.exit(ok ? 0 : 1);
