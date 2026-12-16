// Slip kind 41 of 72 (Instruments): Oil Lamp.
// The true chart reads "flame tall"; the Eclipse Clerk's copy reads "flame low".
// Oil Lamp lowers the flame: reading light, dimmed by the Clerk.
export default {
  id: 40,
  name: "Oil Lamp",
  family: "Instruments",
  glyph: "lamp",
  hue: 80,
  before: "flame tall",
  after: "flame low",
  log: "oil lamp: flame tall → flame low",
};
