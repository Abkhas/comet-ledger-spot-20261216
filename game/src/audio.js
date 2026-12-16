// Tiny WebAudio blips: found chime, blot thud, wrong buzz. No assets.
let ctx = null;
export function blip(kind) {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    const t = ctx.currentTime;
    const [f0, f1, dur] = kind === 'found' ? [880, 1320, 0.16]
      : kind === 'lost' ? [220, 110, 0.3] : [180, 140, 0.14];
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.08, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.start(t); o.stop(t + dur);
  } catch { /* sound is optional */ }
}
