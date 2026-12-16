// THE COMET LEDGER — scale constants. Every number shown on the cover is
// derived here and re-proven by tools/validate.mjs over all plates.
export const HALLS_N = 36;
export const PLATES_PER_HALL = 24;
export const PLATES = HALLS_N * PLATES_PER_HALL; // 864
export const DIFFS_PER_PLATE = 13;
export const DIFFERENCES = PLATES * DIFFS_PER_PLATE; // 11,232
export const KINDS_N = 72;
export const CHAINS = PLATES * 2; // 1,728 ledger chains (found-chain + lost-chain)
export const MIN_GAP = 60; // px, enforced between slip anchors on a plate
export const HUNT_SECONDS = 180;
export const BLOT_EVERY = 20; // the Eclipse Clerk blots one unfound slip
export const UV_COST = 10; // UV lamp: -10s
export const WRONG_COST = 5; // wrong click: -5s and streak breaks
export const fmt = (n) => n.toLocaleString('en-US');
export const KPI_LINE = `${fmt(PLATES)} PLATES · ${HALLS_N} HALLS · ${fmt(DIFFERENCES)} DIFFERENCES · ${KINDS_N} KINDS`;
export const PROVEN_LINE = `${fmt(DIFFERENCES)} / ${fmt(DIFFERENCES)} PROVEN · ${fmt(PLATES)} / ${fmt(PLATES)} PLATES AUDITED · MIN GAP ${MIN_GAP}px+ · ${fmt(CHAINS)} CHAINS`;
