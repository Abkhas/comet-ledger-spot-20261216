// Slip kind 43 of 72 (Instruments): Plumb Line.
// The true chart reads "line true"; the Eclipse Clerk's copy reads "line swung".
// Plumb Line swings off true: vertical, betrayed.
export default {
  id: 42,
  name: "Plumb Line",
  family: "Instruments",
  glyph: "key",
  hue: 174,
  before: "line true",
  after: "line swung",
  log: "plumb line: line true → line swung",
};
