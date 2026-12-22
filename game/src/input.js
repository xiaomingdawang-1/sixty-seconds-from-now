// Input: click-to-walk / click-to-use, WASD + arrows, E use, R loop, H hint, keypad keys.
'use strict';
const keysDown = new Set();
let pendingSpot = null;
function canvasPos(ev) {
  const r = cv.getBoundingClientRect();
  return { x: (ev.clientX - r.left) * W / r.width, y: (ev.clientY - r.top) * H / r.height };
}
function spotAt(x, y) {
  let best = null, bestD = 1e9;
  for (const s of SPOTS) { const d = dist(x, y, s.x, s.y); if (d < s.r && d < bestD) { best = s; bestD = d; } }
  return best;
}
function walkTo(x, y) {
  S.player.tx = clamp(x, WALK.x0, WALK.x1);
  S.player.ty = clamp(y, WALK.y0, WALK.y1);
}
function goUse(spot) {
  if (dist(S.player.x, S.player.y, spot.near.x, spot.near.y) < 46) interact(spot.id);
  else { pendingSpot = spot; walkTo(spot.near.x, spot.near.y); }
}
cv.addEventListener('mousemove', ev => {
  const p = canvasPos(ev);
  S.hover = S.mode === 'play' ? spotAt(p.x, p.y) : null;
});
cv.addEventListener('click', ev => {
  ensureAudio();
  const p = canvasPos(ev);
  if (S.mode === 'intro') { if (S.introT > 1.6) startPlay(); return; }
  if (S.mode === 'win') { location.reload(); return; }
  if (S.mode === 'note') { S.mode = 'play'; return; }
  if (S.mode === 'keypad') {
    const b = KEYPAD_BUTTONS.find(b => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h);
    if (b) pressKeypadDigit(b.key);
    else if (p.x < 780) S.mode = 'play';
    return;
  }
  if (p.x > 1136 && p.y < 62) { useHint(); return; }        // hint button
  const spot = spotAt(p.x, p.y);
  if (spot) goUse(spot);
  else { pendingSpot = null; walkTo(p.x, Math.max(p.y, WALK.y0)); }
});
window.addEventListener('keydown', ev => {
  const k = ev.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) ev.preventDefault();
  ensureAudio();
  if (S.mode === 'intro' && (k === 'enter' || k === ' ')) { startPlay(); return; }
  if (S.mode === 'win' && k === 'enter') { location.reload(); return; }
  if (S.mode === 'note' && (k === 'escape' || k === 'e' || k === 'enter')) { S.mode = 'play'; return; }
  if (S.mode === 'keypad') {
    if (/^[0-9]$/.test(k)) pressKeypadDigit(k);
    else if (k === 'backspace') pressKeypadDigit('C');
    else if (k === 'enter') pressKeypadDigit('OK');
    else if (k === 'escape') S.mode = 'play';
    return;
  }
  keysDown.add(k);
  if (k === 'e') {
    let best = null, bestD = 170;
    for (const s of SPOTS) { const d = dist(S.player.x, S.player.y, s.near.x, s.near.y);
      if (d < bestD) { best = s; bestD = d; } }
    if (best) goUse(best);
  }
  if (k === 'r' && S.mode === 'play') resetLoop('manual');
  if (k === 'h') useHint();
});
window.addEventListener('keyup', ev => keysDown.delete(ev.key.toLowerCase()));
function startPlay() {
  S.mode = 'play'; S.time = 0;
  say('Another you just escaped. In sixty seconds, that has to be you. Search the room.', 4.5);
  updateObjective();
}
function updateMovement(dt) {
  const p = S.player, speed = 265;
  let dx = 0, dy = 0;
  if (keysDown.has('a') || keysDown.has('arrowleft')) dx -= 1;
  if (keysDown.has('d') || keysDown.has('arrowright')) dx += 1;
  if (keysDown.has('w') || keysDown.has('arrowup')) dy -= 1;
  if (keysDown.has('s') || keysDown.has('arrowdown')) dy += 1;
  if (dx || dy) { p.tx = null; pendingSpot = null; }
  else if (p.tx !== null) {
    const d = dist(p.x, p.y, p.tx, p.ty);
    if (d < 7) {
      p.tx = null;
      if (pendingSpot) { const s = pendingSpot; pendingSpot = null; interact(s.id); }
    } else { dx = (p.tx - p.x) / d; dy = (p.ty - p.y) / d; }
  }
  const len = Math.hypot(dx, dy);
  p.moving = len > 0;
  if (p.moving) {
    p.x = clamp(p.x + dx / len * speed * dt, WALK.x0, WALK.x1);
    p.y = clamp(p.y + dy / len * speed * dt, WALK.y0, WALK.y1);
    if (Math.abs(dx) > 0.1) p.face = dx > 0 ? 1 : -1;
    p.walkPhase += dt * 10;
  }
}
