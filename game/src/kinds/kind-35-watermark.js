// Slip kind 36 of 72 (Ink): Watermark.
// The true chart reads "comet watermark"; the Eclipse Clerk's copy reads "moon watermark".
// Watermark closes the Ink family: comet in the paper, moon in the copy.
export default {
  id: 35,
  name: "Watermark",
  family: "Ink",
  glyph: "moon",
  hue: 205,
  before: "comet watermark",
  after: "moon watermark",
  log: "watermark: comet watermark → moon watermark",
};
