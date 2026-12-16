// Slip kind 21 of 72 (Rings): Anchor Ring.
// The true chart reads "anchor down"; the Eclipse Clerk's copy reads "anchor raised".
// Anchor Ring raises the anchor: harbour state flips in the copy.
export default {
  id: 20,
  name: "Anchor Ring",
  family: "Rings",
  glyph: "cross",
  hue: 220,
  before: "anchor down",
  after: "anchor raised",
  log: "anchor ring: anchor down → anchor raised",
};
