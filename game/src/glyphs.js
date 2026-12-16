// Slip glyphs: each kind draws one small object on the chart. The true
// chart draws side 0, the Clerk's copy draws side 1 — the visible change
// (count, colour, tilt, lit/dark, present/gone) is the difference.
const GOLD = '#f2c14e', SILVER = '#cfd6e4', RED = '#e4572e', TEAL = '#3ec6b8',
  LAV = '#b9a7e8', CREAM = '#f6ecd2', INK = '#1b2340';

function star(ctx, x, y, r, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 ? r * 0.45 : r;
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath(); ctx.fill();
}
function circle(ctx, x, y, r, color, fill = true) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = color; ctx.fill(); }
  else { ctx.strokeStyle = color; ctx.lineWidth = 2.4; ctx.stroke(); }
}
function line(ctx, x1, y1, x2, y2, color, w = 2.4) {
  ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}

export function drawGlyph(ctx, glyph, x, y, side, variant) {
  const s = side; // 0 true chart, 1 copy
  ctx.save();
  ctx.translate(x, y);
  // parchment medallion behind every slip object, both charts alike
  circle(ctx, 0, 0, 21, 'rgba(246,236,210,0.92)');
  circle(ctx, 0, 0, 21, 'rgba(27,35,64,0.55)', false);
  switch (glyph) {
    case 'star': {
      star(ctx, 0, 0, 15, s ? 6 : 8, s ? SILVER : GOLD);
      if (!s) circle(ctx, 0, 0, 18, LAV, false);
      break;
    }
    case 'ring': {
      const n = s ? 3 : 4;
      circle(ctx, 0, 0, 8, s ? '#c47b4a' : GOLD);
      for (let i = 0; i < n; i++) {
        ctx.strokeStyle = i % 2 ? SILVER : GOLD; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, 0, 17 - i * 2.2, 6.5 - i * 0.7, s ? 0.35 : -0.35, 0, Math.PI * 2);
        ctx.stroke();
      }
      break;
    }
    case 'moon': {
      circle(ctx, 0, 0, 13, s ? SILVER : CREAM);
      circle(ctx, s ? -6 : 6, -3, 11, 'rgba(246,236,210,0.92)');
      star(ctx, 11, -11, 5, 4, GOLD);
      break;
    }
    case 'comet': {
      const tail = s ? 12 : 22;
      for (let i = 0; i < 3; i++) line(ctx, 4, -4 + i * 4, 4 - tail, -12 + i * 7, i ? TEAL : LAV, 2.6 - i * 0.5);
      circle(ctx, 6, 0, 7, GOLD);
      circle(ctx, 6, 0, 3.4, CREAM);
      break;
    }
    case 'lamp': {
      line(ctx, 0, -16, 0, -8, INK);
      ctx.fillStyle = INK; ctx.fillRect(-7, -8, 14, 17);
      circle(ctx, 0, 0, s ? 2.6 : 5.2, s ? '#5a627a' : '#ffd97a');
      if (!s) circle(ctx, 0, 0, 10, 'rgba(255,217,122,0.5)', false);
      break;
    }
    case 'flag': {
      line(ctx, -8, -15, -8, 15, INK, 3);
      ctx.fillStyle = s ? RED : GOLD;
      ctx.beginPath(); ctx.moveTo(-8, -15); ctx.lineTo(13, -9); ctx.lineTo(-8, -3); ctx.closePath(); ctx.fill();
      if (!s) star(ctx, -1, -9, 3.4, 4, INK);
      break;
    }
    case 'window': {
      ctx.fillStyle = INK; ctx.fillRect(-10, -14, 20, 28);
      ctx.fillStyle = s ? '#39415e' : '#ffd97a';
      ctx.fillRect(-7, -11, 6, 10); ctx.fillRect(1, -11, 6, 10);
      ctx.fillRect(-7, 2, 6, 9); ctx.fillRect(1, 2, 6, 9);
      break;
    }
    case 'numeral': {
      ctx.fillStyle = s ? RED : INK;
      ctx.font = 'bold 17px Georgia, serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(s ? String(6 + variant) : String(7 + variant), 0, 1);
      line(ctx, -11, 12, 11, 12, s ? RED : GOLD, 2);
      break;
    }
    case 'cross': {
      ctx.save(); ctx.rotate(s ? 0.42 : 0);
      line(ctx, 0, -15, 0, 15, s ? RED : GOLD, 4);
      line(ctx, -11, -5, 11, -5, s ? RED : GOLD, 4);
      ctx.restore();
      break;
    }
    case 'diamond': {
      ctx.fillStyle = s ? TEAL : RED;
      ctx.beginPath();
      ctx.moveTo(0, -15); ctx.lineTo(11, 0); ctx.lineTo(0, 15); ctx.lineTo(-11, 0);
      ctx.closePath(); ctx.fill();
      if (!s) { ctx.strokeStyle = CREAM; ctx.lineWidth = 1.6; ctx.stroke(); }
      break;
    }
    case 'bell': {
      const n = s ? 2 : 3;
      for (let i = 0; i < n; i++) {
        const bx = (i - (n - 1) / 2) * 13;
        ctx.fillStyle = i % 2 ? SILVER : GOLD;
        ctx.beginPath(); ctx.arc(bx, -2, 6.5, Math.PI, 0); ctx.lineTo(bx + 7, 8); ctx.lineTo(bx - 7, 8); ctx.closePath(); ctx.fill();
        circle(ctx, bx, 11, 2.4, INK);
      }
      break;
    }
    case 'key': {
      const n = s ? 1 : 2;
      for (let i = 0; i < n; i++) {
        const ky = (i - (n - 1) / 2) * 13;
        circle(ctx, -9, ky, 5.5, GOLD, false);
        line(ctx, -4, ky, 13, ky, GOLD, 3);
        line(ctx, 9, ky, 9, ky + 6, GOLD, 3);
        line(ctx, 13, ky, 13, ky + 7, GOLD, 3);
      }
      break;
    }
    default: star(ctx, 0, 0, 13, 5, GOLD);
  }
  ctx.restore();
}
