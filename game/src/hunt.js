// Hunt state: timer, the Clerk's 20s blot, UV lamp (-10s), loupe,
// streak scoring, wrong-click penalty. Pure state + transitions;
// rendering lives in scene.js / hud.js / views.js.
import { plateData } from './plates.js';
import { HALLS } from './halls-index.js';
import { HUNT_SECONDS, BLOT_EVERY, UV_COST, WRONG_COST, PLATES } from './config.js';
import { blip } from './audio.js';

export function newHunt(plate) {
  const data = plateData(plate);
  return {
    data, hallName: HALLS[data.hall].name,
    slips: Array(13).fill('hidden'),
    timeLeft: HUNT_SECONDS, blotIn: BLOT_EVERY,
    score: 0, streak: 0, lastGain: 0, uv: -1, uvUntil: 0,
    loupe: false, paused: false, over: false, view: 'hunt',
    get found() { return this.slips.filter((s) => s === 'found').length; },
    get lost() { return this.slips.filter((s) => s === 'lost').length; },
    get left() { return this.slips.filter((s) => s === 'hidden').length; },
    get clock() {
      const t = Math.max(0, Math.ceil(this.timeLeft));
      return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
    },
    get nextBlot() { return Math.max(0, Math.ceil(this.blotIn)); },
  };
}

export function tick(s, dt, now) {
  if (s.paused || s.over || s.view !== 'hunt') return;
  s.timeLeft -= dt;
  s.blotIn -= dt;
  if (s.uv >= 0 && now > s.uvUntil) s.uv = -1;
  if (s.blotIn <= 0) {
    s.blotIn = BLOT_EVERY;
    const hidden = s.slips.map((v, i) => (v === 'hidden' ? i : -1)).filter((i) => i >= 0);
    if (hidden.length) {
      s.slips[hidden[Math.floor(Math.random() * hidden.length)]] = 'lost';
      s.streak = 0; blip('lost');
    }
  }
  if (s.timeLeft <= 0 || s.left === 0) s.over = true;
}

export function markAt(s, panel, px, py) {
  if (s.over || s.view !== 'hunt') return;
  const lx = px - panel.x, ly = py - panel.y;
  let best = -1, bestD = 30;
  s.data.slips.forEach((slip, i) => {
    if (s.slips[i] !== 'hidden') return;
    const d = Math.hypot(slip.x - lx, slip.y - ly);
    if (d < bestD) { bestD = d; best = i; }
  });
  if (best >= 0) {
    s.slips[best] = 'found';
    s.streak += 1;
    s.lastGain = 160 * Math.min(3, Math.max(1, s.streak));
    s.score += s.lastGain;
    if (s.uv === best) s.uv = -1;
    blip('found');
    if (s.left === 0) s.over = true;
  } else {
    s.timeLeft -= WRONG_COST;
    s.streak = 0; s.lastGain = 0;
    blip('wrong');
  }
}

export function useUv(s, now) {
  if (s.over || s.view !== 'hunt' || s.left === 0) return;
  s.timeLeft -= UV_COST;
  const hidden = s.slips.map((v, i) => (v === 'hidden' ? i : -1)).filter((i) => i >= 0);
  s.uv = hidden[Math.floor(Math.random() * hidden.length)];
  s.uvUntil = now + 3500;
}

export const nextPlate = (s) => (s.data.plate + 1) % PLATES;

// Deterministic mid-hunt states for the dossier screenshots: real game
// state (found/lost/UV/streak), frozen so the render is stable.
export function shotState(name) {
  if (name === 'second') {
    const s = newHunt(207);
    [0, 3, 5, 9].forEach((i) => { s.slips[i] = 'found'; });
    s.score = 1240; s.streak = 2; s.lastGain = 200;
    s.timeLeft = 141; s.blotIn = 9; s.uv = 7; s.uvUntil = Infinity;
    return s;
  }
  const s = newHunt(730); // plate 731 of 864
  [0, 1, 3, 4, 6, 8].forEach((i) => { s.slips[i] = 'found'; });
  s.slips[11] = 'lost';
  s.score = 2220; s.streak = 3; s.lastGain = 480;
  s.timeLeft = 167; s.blotIn = 14; s.uv = 2; s.uvUntil = Infinity;
  return s;
}
