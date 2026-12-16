// Slip kind 45 of 72 (Instruments): Dividers.
// The true chart reads "points wide"; the Eclipse Clerk's copy reads "points narrow".
// Dividers narrow their span: the measured distance shrinks.
export default {
  id: 44,
  name: "Dividers",
  family: "Instruments",
  glyph: "cross",
  hue: 268,
  before: "points wide",
  after: "points narrow",
  log: "dividers: points wide → points narrow",
};
