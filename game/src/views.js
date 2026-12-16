// Codex (72 slip kinds) and Atlas (864 plates) views — the scale proof
// screens, both carrying the same giant KPI strip as the cover.
import { KINDS } from './kinds-index.js';
import { HALLS } from './halls-index.js';
import { drawGlyph } from './glyphs.js';
import { text, fitText, drawKpiStrip, INK, GOLD, CREAM, MUTED, LAV } from './hud.js';
import { PALETTES } from './scene.js';
import { rng, seedFor } from './rng.js';

export function drawCodex(ctx) {
  ctx.fillStyle = INK; ctx.fillRect(0, 0, 1024, 640);
  text(ctx, 'CODEX OF SLIPS — 72 KINDS, 6 FAMILIES', 512, 34, 30, GOLD, 'center');
  text(ctx, 'every slip the Eclipse Clerk can ink, named with its true and copied reading', 512, 62, 15, MUTED, 'center', false);
  KINDS.forEach((kind, i) => {
    const col = i % 8, row = Math.floor(i / 8);
    const x = 14 + col * 125, y = 80 + row * 45.5;
    ctx.fillStyle = '#141b38'; ctx.fillRect(x, y, 118, 41);
    ctx.strokeStyle = '#39415e'; ctx.lineWidth = 1.2; ctx.strokeRect(x, y, 118, 41);
    ctx.save(); ctx.translate(x + 19, y + 20); ctx.scale(0.58, 0.58); ctx.translate(-(x + 19), -(y + 20));
    drawGlyph(ctx, kind.glyph, x + 19, y + 20, 0, 0);
    ctx.restore();
    fitText(ctx, kind.name, x + 36, y + 10, 78, 11.5, CREAM);
    fitText(ctx, kind.before, x + 36, y + 23, 78, 9.5, MUTED, 'left', false);
    fitText(ctx, `→ ${kind.after}`, x + 36, y + 34, 78, 9.5, LAV, 'left', false);
  });
  drawKpiStrip(ctx);
  text(ctx, 'C or Esc — back to the hunt', 512, 612, 15, LAV, 'center');
}

export function drawAtlas(ctx, currentPlate) {
  ctx.fillStyle = INK; ctx.fillRect(0, 0, 1024, 640);
  text(ctx, 'ATLAS OF THE LEDGER — 864 PLATES IN 36 HALLS', 512, 32, 29, GOLD, 'center');
  text(ctx, 'every plate proven: 13 named slips, min gap 60px+, no two plates alike', 512, 59, 15, MUTED, 'center', false);
  // 36 halls x 24 plates = 864 thumbnails (36 cols x 24 rows of mini charts)
  for (let hall = 0; hall < 36; hall++) {
    const pal = PALETTES[HALLS[hall].palette];
    for (let p = 0; p < 24; p++) {
      const plate = hall * 24 + p;
      const x = 22 + hall * 27.2, y = 78 + p * 16.4;
      const r = rng(seedFor(plate));
      ctx.fillStyle = pal.sky[1]; ctx.fillRect(x, y, 24, 13.5);
      ctx.fillStyle = pal.accent;
      ctx.beginPath(); ctx.arc(x + 5 + r() * 14, y + 3 + r() * 5, 2.1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(246,236,210,0.85)';
      for (let sIdx = 0; sIdx < 4; sIdx++) ctx.fillRect(x + 2 + r() * 20, y + 2 + r() * 9, 1.4, 1.4);
      if (plate === currentPlate) {
        ctx.strokeStyle = GOLD; ctx.lineWidth = 2.2; ctx.strokeRect(x - 1, y - 1, 26, 15.5);
      }
    }
    if (hall % 6 === 0) text(ctx, `H${hall + 1}`, 22 + hall * 27.2 + 12, 484, 11, MUTED, 'center');
  }
  drawKpiStrip(ctx);
  text(ctx, 'G or Esc — back to the hunt · gold frame = current plate', 512, 612, 15, LAV, 'center');
}
