// The twin star charts: one seeded night scene drawn twice, with the
// 13 slip objects swapped on the copy. Palettes rotate by hall.
import { rng, seedFor } from './rng.js';
import { drawGlyph } from './glyphs.js';
import { KINDS } from './kinds-index.js';

export const PALETTES = [
  { sky: ['#101736', '#27356e'], dome: '#0b1026', accent: '#f2c14e', name: 'midnight gold' },
  { sky: ['#0d2b33', '#1d5a5e'], dome: '#08202a', accent: '#3ec6b8', name: 'harbour teal' },
  { sky: ['#2b1436', '#5a2a63'], dome: '#1c0d26', accent: '#e8a2c8', name: 'plum dusk' },
  { sky: ['#33200d', '#6e451d'], dome: '#241608', accent: '#ffb35c', name: 'amber watch' },
  { sky: ['#12260f', '#2e5a26'], dome: '#0a1a08', accent: '#a8e063', name: 'orchard green' },
  { sky: ['#33131c', '#63263a'], dome: '#220a12', accent: '#ff8a7a', name: 'ember rose' },
];

export function drawChart(ctx, x, y, w, h, data, side, palette, state) {
  const r = rng(seedFor(data.plate) ^ 0x5EED);
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, palette.sky[1]); g.addColorStop(1, palette.sky[0]);
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  // background stars (identical on both charts)
  for (let i = 0; i < 130; i++) {
    const sx = x + r() * w, sy = y + r() * h * 0.82, sr = r() * 1.7 + 0.4;
    ctx.fillStyle = `rgba(246,236,210,${0.35 + r() * 0.6})`;
    ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
  }
  // constellation lines
  ctx.strokeStyle = 'rgba(185,167,232,0.4)'; ctx.lineWidth = 1.2;
  for (let c = 0; c < 4; c++) {
    ctx.beginPath();
    let px = x + 30 + r() * (w - 60), py = y + 26 + r() * 110;
    ctx.moveTo(px, py);
    for (let i = 0; i < 4; i++) { px += (r() - 0.35) * 74; py += (r() - 0.4) * 46; ctx.lineTo(px, py); }
    ctx.stroke();
  }
  // the great comet, frame-filling diagonal
  const cx = x + w * 0.72, cy = y + h * 0.2;
  for (let i = 0; i < 5; i++) {
    ctx.strokeStyle = i % 2 ? 'rgba(62,198,184,0.55)' : 'rgba(185,167,232,0.6)';
    ctx.lineWidth = 5 - i * 0.8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 8, cy + i * 5 - 8);
    ctx.quadraticCurveTo(x + w * 0.34, cy + 34 + i * 9, x + 14, cy + 88 + i * 13);
    ctx.stroke();
  }
  const hg = ctx.createRadialGradient(cx, cy, 2, cx, cy, 30);
  hg.addColorStop(0, '#fff6da'); hg.addColorStop(0.45, palette.accent); hg.addColorStop(1, 'rgba(242,193,78,0)');
  ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(cx, cy, 30, 0, Math.PI * 2); ctx.fill();
  // observatory domes skyline
  ctx.fillStyle = palette.dome;
  ctx.fillRect(x, y + h - 46, w, 46);
  ctx.fillStyle = 'rgba(246,236,210,0.14)';
  ctx.fillRect(x, y + h - 48, w, 2);
  for (let i = 0; i < 4; i++) {
    const dx = x + 36 + i * (w / 4), dr = 30 + ((i * 13 + data.plate) % 14);
    ctx.beginPath(); ctx.arc(dx, y + h - 42, dr, Math.PI, 0); ctx.fill();
    ctx.strokeStyle = palette.accent; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(dx, y + h - 42, dr, Math.PI, 0); ctx.stroke(); ctx.globalAlpha = 1;
    ctx.fillStyle = palette.dome;
    ctx.fillRect(dx - 2, y + h - 42 - dr - 12, 4, 14);
  }
  ctx.fillStyle = '#ffd97a';
  for (let i = 0; i < 16; i++) {
    if (r() > 0.45) ctx.fillRect(x + 12 + r() * (w - 24), y + h - 38 + r() * 26, 4, 5);
  }
  // slip objects
  data.slips.forEach((slip, i) => {
    const kind = KINDS[slip.kind];
    drawGlyph(ctx, kind.glyph, x + slip.x, y + slip.y, side, slip.variant);
    const st = state.slips[i];
    if (st === 'found') {
      ctx.strokeStyle = '#f2c14e'; ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.arc(x + slip.x, y + slip.y, 26, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#f2c14e';
      ctx.beginPath(); ctx.arc(x + slip.x + 19, y + slip.y - 19, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1b2340'; ctx.font = 'bold 12px Georgia, serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(String(i + 1), x + slip.x + 19, y + slip.y - 18);
    } else if (st === 'lost' && side === 1) {
      ctx.strokeStyle = '#e4572e'; ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.arc(x + slip.x, y + slip.y, 26, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + slip.x - 15, y + slip.y + 15); ctx.lineTo(x + slip.x + 15, y + slip.y - 15);
      ctx.stroke();
    }
  });
  // UV lamp: dashed lavender circle narrowing the hunt
  if (state.uv >= 0 && state.slips[state.uv] === 'hidden') {
    const slip = data.slips[state.uv];
    ctx.strokeStyle = '#c9b8ff'; ctx.lineWidth = 3; ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.arc(x + slip.x, y + slip.y, 44, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.restore();
  ctx.strokeStyle = palette.accent; ctx.lineWidth = 2.4;
  ctx.strokeRect(x, y, w, h);
}
