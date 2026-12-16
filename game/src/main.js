// THE COMET LEDGER — entry point. Canvas 1024x640, keyboard + mouse.
// ?shot=cover|codex|atlas|second renders a frozen mid-hunt state for
// the dossier screenshots (real renders of this same code).
import { W, H, PANEL_L, PANEL_R } from './layout.js';
import { drawChart, PALETTES } from './scene.js';
import { drawHud, drawCaptions, text, GOLD, CREAM, INK } from './hud.js';
import { drawCodex, drawAtlas } from './views.js';
import { newHunt, tick, markAt, useUv, nextPlate, shotState } from './hunt.js';
import { HALLS } from './halls-index.js';

const canvas = document.getElementById('game');
canvas.width = W; canvas.height = H;
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
let state = shot ? shotState(shot) : newHunt(730);
if (shot === 'codex') state.view = 'codex';
if (shot === 'atlas') state.view = 'atlas';
let mouse = { x: -99, y: -99 };

function draw() {
  if (state.view === 'codex') return drawCodex(ctx);
  if (state.view === 'atlas') return drawAtlas(ctx, state.data.plate);
  drawHud(ctx, state);
  const pal = PALETTES[HALLS[state.data.hall].palette];
  drawChart(ctx, PANEL_L.x, PANEL_L.y, PANEL_L.w, PANEL_L.h, state.data, 0, pal, state);
  drawChart(ctx, PANEL_R.x, PANEL_R.y, PANEL_R.w, PANEL_R.h, state.data, 1, pal, state);
  drawCaptions(ctx);
  if (state.loupe) drawLoupe(pal);
  if (state.paused) overlay('PAUSED — P to resume');
  if (state.over) {
    overlay(state.left === 0 && state.lost === 0
      ? `LEDGER SEALED CLEAN — all 13 found · score ${state.score} · N next plate`
      : `THE LEDGER SEALS — ${state.found} found, ${state.lost} blotted, ${state.left} hidden · score ${state.score} · N next plate`);
  }
}

function drawLoupe(pal) {
  // 2.2x magnified inset following the mouse over either chart
  const r = 74, zoom = 2.2;
  ctx.save();
  ctx.beginPath(); ctx.arc(mouse.x, mouse.y, r, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = INK; ctx.fillRect(mouse.x - r, mouse.y - r, r * 2, r * 2);
  ctx.translate(mouse.x, mouse.y); ctx.scale(zoom, zoom); ctx.translate(-mouse.x, -mouse.y);
  drawChart(ctx, PANEL_L.x, PANEL_L.y, PANEL_L.w, PANEL_L.h, state.data, 0, pal, state);
  drawChart(ctx, PANEL_R.x, PANEL_R.y, PANEL_R.w, PANEL_R.h, state.data, 1, pal, state);
  ctx.restore();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(mouse.x, mouse.y, r, 0, Math.PI * 2); ctx.stroke();
  text(ctx, 'LOUPE 2.2×', mouse.x, mouse.y + r + 14, 13, GOLD, 'center');
}

function overlay(msg) {
  ctx.fillStyle = 'rgba(13,18,38,0.82)'; ctx.fillRect(112, 262, 800, 92);
  ctx.strokeStyle = GOLD; ctx.lineWidth = 2.4; ctx.strokeRect(112, 262, 800, 92);
  text(ctx, msg, 512, 308, 21, CREAM, 'center');
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!shot) tick(state, dt, now);
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

function toGame(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (W / rect.width),
    y: (e.clientY - rect.top) * (H / rect.height),
  };
}
canvas.addEventListener('pointermove', (e) => { mouse = toGame(e); });
canvas.addEventListener('pointerdown', (e) => {
  const p = toGame(e);
  for (const panel of [PANEL_L, PANEL_R]) {
    if (p.x >= panel.x && p.x <= panel.x + panel.w && p.y >= panel.y && p.y <= panel.y + panel.h) {
      markAt(state, panel, p.x, p.y);
    }
  }
});
addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'h') useUv(state, performance.now());
  else if (k === 'z') state.loupe = !state.loupe;
  else if (k === 'c') state.view = state.view === 'codex' ? 'hunt' : 'codex';
  else if (k === 'g') state.view = state.view === 'atlas' ? 'hunt' : 'atlas';
  else if (k === 'escape') state.view = 'hunt';
  else if (k === 'p') state.paused = !state.paused;
  else if (k === 'n') { const v = state.view; state = newHunt(nextPlate(state)); state.view = v; }
});
document.getElementById('status').textContent =
  'The Comet Ledger: spot 13 ink slips per star chart before the Eclipse Clerk blots one every 20 seconds. 864 plates, 11,232 proven differences, 72 kinds.';
