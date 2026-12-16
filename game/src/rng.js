// Deterministic seeded RNG (mulberry32) so every plate regenerates
// identically in the browser and in tools/validate.mjs.
export function rng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const seedFor = (plate) => (0xC0FFEE + plate * 2654435761) >>> 0;
