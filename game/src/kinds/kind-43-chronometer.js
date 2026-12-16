// Slip kind 44 of 72 (Instruments): Chronometer.
// The true chart reads "hands at XII"; the Eclipse Clerk's copy reads "hands at XI".
// Chronometer loses an hour: XII copied as XI.
export default {
  id: 43,
  name: "Chronometer",
  family: "Instruments",
  glyph: "numeral",
  hue: 221,
  before: "hands at XII",
  after: "hands at XI",
  log: "chronometer: hands at XII → hands at XI",
};
