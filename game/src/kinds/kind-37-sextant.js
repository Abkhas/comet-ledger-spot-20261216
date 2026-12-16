// Slip kind 38 of 72 (Instruments): Sextant.
// The true chart reads "arc open"; the Eclipse Clerk's copy reads "arc closed".
export default {
  id: 37,
  name: "Sextant",
  family: "Instruments",
  glyph: "cross",
  hue: 299,
  before: "arc open",
  after: "arc closed",
  log: "sextant: arc open → arc closed",
};
