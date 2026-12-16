// Slip kind 16 of 72 (Rings): Orbit Ring.
// The true chart reads "ring tilted up"; the Eclipse Clerk's copy reads "ring tilted down".
// Orbit Ring flips its tilt: up in the ledger, down in the copy.
export default {
  id: 15,
  name: "Orbit Ring",
  family: "Rings",
  glyph: "ring",
  hue: 345,
  before: "ring tilted up",
  after: "ring tilted down",
  log: "orbit ring: ring tilted up → ring tilted down",
};
