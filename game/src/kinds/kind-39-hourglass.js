// Slip kind 40 of 72 (Instruments): Hourglass.
// The true chart reads "sand up"; the Eclipse Clerk's copy reads "sand down".
// Hourglass flips the sand: an hour gained or lost in the copy.
export default {
  id: 39,
  name: "Hourglass",
  family: "Instruments",
  glyph: "diamond",
  hue: 33,
  before: "sand up",
  after: "sand down",
  log: "hourglass: sand up → sand down",
};
