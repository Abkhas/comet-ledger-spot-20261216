// Slip kind 48 of 72 (Instruments): Chart Weight.
// The true chart reads "weight on chart"; the Eclipse Clerk's copy reads "weight missing".
// Chart Weight closes Instruments: the weight lifts off the chart.
export default {
  id: 47,
  name: "Chart Weight",
  family: "Instruments",
  glyph: "diamond",
  hue: 49,
  before: "weight on chart",
  after: "weight missing",
  log: "chart weight: weight on chart → weight missing",
};
