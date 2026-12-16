// Slip kind 42 of 72 (Instruments): Star Compass.
// The true chart reads "needle north"; the Eclipse Clerk's copy reads "needle east".
// Star Compass swings the needle east: north, mislaid.
export default {
  id: 41,
  name: "Star Compass",
  family: "Instruments",
  glyph: "star",
  hue: 127,
  before: "needle north",
  after: "needle east",
  log: "star compass: needle north → needle east",
};
