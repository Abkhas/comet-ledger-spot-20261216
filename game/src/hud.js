// HUD: title bar, giant counter hero, rival banner, named ledger log,
// medallion row, giant KPI strip with the proven global counter, footer.
import { KPI_LINE, PROVEN_LINE, fmt, PLATES } from './config.js';
import { KPI, LOG } from './layout.js';
import { KINDS } from './kinds-index.js';
import { drawGlyph } from './glyphs.js';

export const INK = '#0d1226', GOLD = '#f2c14e', CREAM = '#f6ecd2',
  LAV = '#c9b8ff', RED = '#ff6b4a', MUTED = '#a9b2cc';

export function text(ctx, s, x, y, size, color, align = 'left', bold = true) {
  ctx.fillStyle = color;
  ctx.font = `${bold ? 'bold ' : ''}${size}px Georgia, serif`;
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(s, x, y);
}
function pill(ctx, x, y, w, h, fill, stroke) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2);
  ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2.4; ctx.stroke(); }
}

export function drawKpiStrip(ctx) {
  ctx.fillStyle = '#171e3d'; ctx.fillRect(KPI.x, KPI.y, KPI.w, KPI.h);
  ctx.fillStyle = GOLD; ctx.fillRect(0, KPI.y, 1024, 3); ctx.fillRect(0, KPI.y + KPI.h - 3, 1024, 3);
  text(ctx, KPI_LINE, 512, KPI.y + 27, 37, GOLD, 'center');
  text(ctx, PROVEN_LINE, 512, KPI.y + 62, 21, LAV, 'center');
}

export function drawHud(ctx, s) {
  // title bar
  ctx.fillStyle = INK; ctx.fillRect(0, 0, 1024, 640);
  text(ctx, 'THE COMET LEDGER', 20, 30, 25, GOLD);
  text(ctx, `PLATE ${s.data.plate + 1} OF ${fmt(PLATES)} · ${s.hallName.toUpperCase()}`, 20, 56, 13.5, MUTED);
  text(ctx, s.clock, 1004, 28, 30, CREAM, 'right');
  text(ctx, `LEDGER SEALS IN · SCORE ${fmt(s.score)} · STREAK ×${s.streak}`, 1004, 56, 13.5, MUTED, 'right');
  // giant counter hero (gentle-badger class legibility)
  pill(ctx, 352, 8, 320, 56, '#3d1220', RED);
  text(ctx, `${s.left} LEFT OF 13`, 512, 37, 40, '#ffb59d', 'center');
  // rival banner
  ctx.fillStyle = '#2a1430'; ctx.fillRect(0, 72, 1024, 26);
  text(ctx, `⚠ THE ECLIPSE CLERK BLOTS THE COPY — one unfound slip lost every 20s · next blot 0:${String(s.nextBlot).padStart(2, '0')} · ${s.lost} blotted away`,
    512, 85, 16.5, '#e8a2c8', 'center');
  drawLog(ctx, s);
  drawMedallions(ctx, s);
  drawKpiStrip(ctx);
  // footer controls: tools priced in time, no decoy economy
  text(ctx, 'UV LAMP  H · −10s', 20, 606, 19, LAV);
  text(ctx, 'LOUPE  Z · 2.2×', 238, 606, 19, CREAM);
  text(ctx, 'CODEX  C · 72', 420, 606, 19, CREAM);
  text(ctx, 'ATLAS  G · 864', 620, 606, 19, CREAM);
  text(ctx, `${s.found}/13 found · +${s.lastGain} · ×${s.streak}`, 1004, 606, 17, GOLD, 'right');
  text(ctx, 'click either chart to mark a slip · wrong click −5s, streak breaks · N next plate · P pause',
    512, 629, 13.5, MUTED, 'center', false);
}

export function fitText(ctx, str, x, y, maxW, size, color, align = 'left', bold = true) {
  let sz = size;
  ctx.font = `${bold ? 'bold ' : ''}${sz}px Georgia, serif`;
  while (ctx.measureText(str).width > maxW && sz > 9) {
    sz -= 0.5;
    ctx.font = `${bold ? 'bold ' : ''}${sz}px Georgia, serif`;
  }
  text(ctx, str, x, y, sz, color, align, bold);
  return ctx.measureText(str).width;
}

export function drawCaptions(ctx) {
  for (const [x, label] of [[26, 'TRUE CHART'], [370, "CLERK'S COPY — 13 SLIPS"]]) {
    ctx.fillStyle = 'rgba(13,18,38,0.78)';
    ctx.beginPath(); ctx.roundRect(x, 110, label.length * 7.6 + 16, 20, 10); ctx.fill();
    text(ctx, label, x + 8, 120, 12.5, CREAM);
  }
}

function drawLog(ctx, s) {
  ctx.fillStyle = '#141b38'; ctx.fillRect(LOG.x, LOG.y, LOG.w, LOG.h);
  ctx.strokeStyle = GOLD; ctx.lineWidth = 2; ctx.strokeRect(LOG.x, LOG.y, LOG.w, LOG.h);
  text(ctx, "ASTRONOMER'S LOG", LOG.x + 14, LOG.y + 20, 15.5, GOLD);
  text(ctx, `${s.found}✓ ${s.lost}✗ ${s.left} hidden`, LOG.x + LOG.w - 12, LOG.y + 20, 12, MUTED, 'right');
  s.data.slips.forEach((slip, i) => {
    const y = LOG.y + 48 + i * 22.4;
    const kind = KINDS[slip.kind];
    const st = s.slips[i];
    if (st === 'found') {
      fitText(ctx, `✓ ${i + 1}. ${kind.log}`, LOG.x + 12, y, LOG.w - 22, 13, CREAM);
    } else if (st === 'lost') {
      fitText(ctx, `✗ ${i + 1}. ${kind.log}`, LOG.x + 12, y, LOG.w - 22, 13, RED);
      const w = Math.min(LOG.w - 22, ctx.measureText(`✗ ${i + 1}. ${kind.log}`).width);
      ctx.strokeStyle = RED; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(LOG.x + 10, y); ctx.lineTo(LOG.x + 14 + w, y); ctx.stroke();
    } else {
      text(ctx, `· ${i + 1}. still hidden in the ink…`, LOG.x + 12, y, 13.5, MUTED, 'left', false);
    }
  });
}

function drawMedallions(ctx, s) {
  s.data.slips.forEach((slip, i) => {
    const x = 44 + i * 54, y = 470;
    const st = s.slips[i];
    ctx.beginPath(); ctx.arc(x, y, 23, 0, Math.PI * 2);
    ctx.fillStyle = st === 'found' ? '#3d2f0d' : st === 'lost' ? '#3d1220' : '#141b38';
    ctx.fill();
    ctx.strokeStyle = st === 'found' ? GOLD : st === 'lost' ? RED : '#39415e';
    ctx.lineWidth = 2.2; ctx.stroke();
    ctx.save(); ctx.translate(x, y); ctx.scale(0.72, 0.72); ctx.translate(-x, -y);
    drawGlyph(ctx, KINDS[slip.kind].glyph, x, y, st === 'found' ? 0 : 1, slip.variant);
    ctx.restore();
    ctx.beginPath(); ctx.arc(x + 16, y - 16, 8.5, 0, Math.PI * 2);
    ctx.fillStyle = st === 'found' ? GOLD : '#232c52'; ctx.fill();
    text(ctx, String(i + 1), x + 16, y - 15.5, 11, st === 'found' ? INK : MUTED, 'center');
  });
  text(ctx, '13 SLIPS', 990, 470, 15, MUTED, 'right');
}
