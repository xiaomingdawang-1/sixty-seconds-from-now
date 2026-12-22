// Rendering: the whole room in one frame — brick, rain window, clock, three locks,
// inventory bar — drawn as vector shapes on canvas. No image assets.
'use strict';
const cv = document.getElementById('game'), ctx = cv.getContext('2d');
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function text(str, x, y, size, colour, align, weight) {
  ctx.font = (weight || 700) + ' ' + size + 'px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = align || 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = colour;
  ctx.fillText(str, x, y);
}
function drawRoom(now) {
  // wall
  const wall = ctx.createLinearGradient(0, 60, 0, 510);
  wall.addColorStop(0, '#2b3350'); wall.addColorStop(0.7, '#232a44'); wall.addColorStop(1, '#1b2138');
  ctx.fillStyle = wall; ctx.fillRect(0, 60, W, 450);
  ctx.strokeStyle = 'rgba(255,255,255,0.045)'; ctx.lineWidth = 2;
  for (let y = 92; y < 510; y += 34) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    for (let x = ((y / 34) % 2) * 46; x < W; x += 92) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 34); ctx.stroke(); } }
  // skirting + floor boards in perspective
  ctx.fillStyle = '#141a2e'; ctx.fillRect(0, 492, W, 18);
  const floor = ctx.createLinearGradient(0, 510, 0, H);
  floor.addColorStop(0, '#4a3423'); floor.addColorStop(1, '#2e1f14');
  ctx.fillStyle = floor; ctx.fillRect(0, 510, W, H - 510);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 2;
  for (let i = 0; i <= 10; i++) { ctx.beginPath(); ctx.moveTo(i * 128, 510); ctx.lineTo(i * 150 - 110, H); ctx.stroke(); }
  for (let y = 538; y < H; y += 34) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  // warm lamp glow pools
  for (const [lx, ly] of [[270, 150], [990, 150]]) {
    const g = ctx.createRadialGradient(lx, ly, 10, lx, ly, 330);
    g.addColorStop(0, 'rgba(255,190,90,0.20)'); g.addColorStop(1, 'rgba(255,190,90,0)');
    ctx.fillStyle = g; ctx.fillRect(lx - 340, ly - 200, 680, 560);
    ctx.fillStyle = '#0f1424'; ctx.fillRect(lx - 3, 60, 6, 62);
    ctx.fillStyle = '#f5b83d'; ctx.beginPath(); ctx.arc(lx, ly - 24, 13, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,220,150,0.9)'; ctx.beginPath(); ctx.arc(lx, ly - 24, 6, 0, 7); ctx.fill();
  }
  drawWindow(now); drawShelf(); drawDesk(); drawPhoto(); drawClock(now);
  drawPipesAndValve(now); drawPlant(); drawRug(); drawPlates(now); drawDoor(now); drawKeypadOnWall(now);
}
function drawWindow(now) {
  const x = 398, y = 104, w = 164, h = 206;
  ctx.fillStyle = '#0a1226'; rr(x, y, w, h, 8); ctx.fill();
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, '#16264d'); sky.addColorStop(1, '#2c1e3f');
  ctx.fillStyle = sky; rr(x + 8, y + 8, w - 16, h - 16, 5); ctx.fill();
  ctx.fillStyle = '#e8ecff'; ctx.beginPath(); ctx.arc(x + 126, y + 42, 15, 0, 7); ctx.fill();
  ctx.fillStyle = '#16264d'; ctx.beginPath(); ctx.arc(x + 118, y + 36, 13, 0, 7); ctx.fill();
  const flicker = (now % 60) > 59.4 ? 0.25 : 1;
  ctx.save(); ctx.shadowColor = '#ff4d8d'; ctx.shadowBlur = 18 * flicker;
  text('HOTEL', x + w / 2, y + 118, 34, 'rgba(255,110,170,' + flicker + ')', 'center', 900); ctx.restore();
  text('· 60 ·', x + w / 2, y + 150, 20, 'rgba(120,220,255,0.9)', 'center', 900);
  ctx.strokeStyle = 'rgba(170,210,255,0.5)'; ctx.lineWidth = 1.6;
  for (let i = 0; i < 42; i++) {
    const rx = x + 12 + ((i * 37 + Math.floor(now * 130)) % (w - 24));
    const ry = y + 10 + ((i * 53 + Math.floor(now * 260)) % (h - 30));
    ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 3, ry + 11); ctx.stroke();
  }
  ctx.strokeStyle = '#3d2c1c'; ctx.lineWidth = 10; rr(x, y, w, h, 8); ctx.stroke();
  ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.stroke();
  ctx.fillStyle = '#54391f'; ctx.fillRect(x - 8, y + h, w + 16, 12);
}
function drawShelf() {
  const x = 34, y = 140, w = 126, h = 356;
  ctx.fillStyle = '#3a2817'; rr(x, y, w, h, 6); ctx.fill();
  ctx.fillStyle = '#241809'; rr(x + 10, y + 10, w - 20, h - 20, 4); ctx.fill();
  const spineColours = ['#5b6e8c', '#7a5c8f', '#4f7a68', '#8c5b5b', '#6e7a4f', '#54607e'];
  for (let shelf = 0; shelf < 3; shelf++) {
    const sy = y + 26 + shelf * 112;
    for (let i = 0; i < 6; i++) {
      const bw = 13 + ((i * 7 + shelf * 3) % 6), bx = x + 16 + i * 16;
      ctx.fillStyle = spineColours[(i + shelf * 2) % spineColours.length];
      rr(bx, sy + 8 + (i % 3) * 4, bw, 76 - (i % 3) * 4, 2); ctx.fill();
    }
    ctx.fillStyle = '#4a3319'; ctx.fillRect(x + 8, sy + 86, w - 16, 9);
  }
  // the four clue books, big and glowing faintly on the middle shelf
  BOOKS.forEach((b, i) => {
    const bx = x + 14 + i * 27, by = y + 138;
    ctx.save(); ctx.shadowColor = b.colour; ctx.shadowBlur = 9;
    ctx.fillStyle = b.colour; rr(bx, by, 23, 84, 3); ctx.fill(); ctx.restore();
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(bx, by + 10, 23, 5); ctx.fillRect(bx, by + 68, 23, 5);
    text(b.digit, bx + 11.5, by + 44, 21, '#fff', 'center', 900);
  });
  text('SHELF', x + w / 2, y + h - 14, 13, 'rgba(255,230,190,0.75)', 'center', 800);
}
function drawDesk() {
  const x = 188, y = 402;
  ctx.fillStyle = '#4a3319'; rr(x, y, 176, 16, 4); ctx.fill();
  ctx.fillStyle = '#3a2817'; ctx.fillRect(x + 8, y + 16, 160, 78);
  ctx.fillStyle = '#2c1d0f'; ctx.fillRect(x + 14, y + 88, 14, 22); ctx.fillRect(x + 148, y + 88, 14, 22);
  // drawer front
  const open = S.flags.drawerOpen;
  ctx.fillStyle = open ? '#5d4222' : '#46301a'; rr(x + 34, y + 26, 108, 48, 5); ctx.fill();
  ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 2; rr(x + 34, y + 26, 108, 48, 5); ctx.stroke();
  ctx.fillStyle = '#c9a35c'; ctx.beginPath(); ctx.arc(x + 88, y + 50, 6, 0, 7); ctx.fill();
  if (!open) { ctx.fillStyle = '#14100a'; ctx.beginPath(); ctx.arc(x + 88, y + 50, 2.6, 0, 7); ctx.fill(); }
  else text('NOTE + CRANK', x + 88, y + 84, 12, '#ffd98a', 'center', 800);
  // lamp + papers + mug on top
  ctx.strokeStyle = '#222'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x + 26, y); ctx.lineTo(x + 40, y - 44); ctx.stroke();
  ctx.fillStyle = '#f5b83d'; ctx.beginPath(); ctx.moveTo(x + 22, y - 44); ctx.lineTo(x + 62, y - 44); ctx.lineTo(x + 52, y - 66); ctx.lineTo(x + 32, y - 66); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e9e2d0'; rr(x + 96, y - 8, 52, 9, 2); ctx.fill(); rr(x + 102, y - 15, 44, 8, 2); ctx.fill();
  ctx.fillStyle = '#35c4d8'; rr(x + 154, y - 18, 16, 18, 3); ctx.fill();
}
function drawPhoto() {
  const x = 766, y = 146, w = 104, h = 118;
  ctx.fillStyle = '#c9a35c'; rr(x, y, w, h, 4); ctx.fill();
  ctx.fillStyle = '#1c2440'; rr(x + 8, y + 8, w - 16, h - 16, 3); ctx.fill();
  ctx.fillStyle = '#31406e'; ctx.fillRect(x + 8, y + 62, w - 16, h - 70);
  drawPerson(x + 38, y + 92, 0.42, '#e5484d', 1, 0, 1);          // you, on the left plate, in the photo
  ctx.strokeStyle = '#35c4d8'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(x + 38, y + 96, 20, 6, 0, 0, 7); ctx.stroke();
  ctx.fillStyle = '#10182e'; rr(x + 66, y + 26, 26, 58, 3); ctx.fill();
  text('YOU, BEFORE', x + w / 2, y + h - 16, 12, '#ffe9bd', 'center', 800);
}
function drawClock(now) {
  const cx = 650, cy = 154, r = 44;
  ctx.fillStyle = '#141a2e'; ctx.beginPath(); ctx.arc(cx, cy, r + 9, 0, 7); ctx.fill();
  ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, cy, r + 6, 0, 7); ctx.stroke();
  ctx.fillStyle = '#f2ead8'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    ctx.strokeStyle = '#333'; ctx.lineWidth = i % 3 === 0 ? 4 : 2;
    ctx.beginPath(); ctx.moveTo(cx + Math.sin(a) * (r - 12), cy - Math.cos(a) * (r - 12));
    ctx.lineTo(cx + Math.sin(a) * (r - 4), cy - Math.cos(a) * (r - 4)); ctx.stroke();
  }
  const remain = S.mode === 'intro' ? LOOP_SECONDS : Math.max(0, LOOP_SECONDS - S.time);
  const a = (1 - remain / LOOP_SECONDS) * Math.PI * 2;
  ctx.strokeStyle = remain <= 10 && S.mode !== 'intro' ? '#e5484d' : '#222'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(a) * (r - 14), cy - Math.cos(a) * (r - 14)); ctx.stroke();
  ctx.fillStyle = '#e5484d'; ctx.beginPath(); ctx.arc(cx, cy, 5, 0, 7); ctx.fill();
  text('60', cx, cy + 24, 15, '#8a6d2f', 'center', 900);
  // pendulum
  const swing = Math.sin(now * 2.4) * 0.34;
  ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(cx, cy + r + 6); ctx.lineTo(cx + Math.sin(swing) * 34, cy + r + 14); ctx.stroke();
  ctx.fillStyle = '#f5b83d'; ctx.beginPath(); ctx.arc(cx + Math.sin(swing) * 34, cy + r + 18, 8, 0, 7); ctx.fill();
}
function drawPipesAndValve(now) {
  ctx.strokeStyle = '#5a6a86'; ctx.lineWidth = 17; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(880, 120); ctx.lineTo(880, 330); ctx.lineTo(952, 330); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1108, 120); ctx.lineTo(1108, 420); ctx.stroke();
  ctx.strokeStyle = '#7186a8'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(874, 120); ctx.lineTo(874, 330); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1102, 120); ctx.lineTo(1102, 420); ctx.stroke();
  for (const [px, py] of [[880, 180], [880, 300], [1108, 240], [1108, 380]]) {
    ctx.fillStyle = '#43536e'; rr(px - 15, py - 9, 30, 18, 4); ctx.fill();
  }
  // gauge with green zone
  const gx = 990, gy = 216, gr = 47;
  ctx.fillStyle = '#141a2e'; ctx.beginPath(); ctx.arc(gx, gy, gr + 7, 0, 7); ctx.fill();
  ctx.fillStyle = '#f2ead8'; ctx.beginPath(); ctx.arc(gx, gy, gr, 0, 7); ctx.fill();
  ctx.strokeStyle = '#2fae5f'; ctx.lineWidth = 11;
  ctx.beginPath(); ctx.arc(gx, gy, gr - 9, Math.PI * 0.72, Math.PI * 1.02); ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = Math.PI * 0.75 + i / 8 * Math.PI * 1.5;
    text(String(i), gx + Math.cos(a) * (gr - 24), gy + Math.sin(a) * (gr - 24), 14, i === DIAL_TARGET ? '#1d7a40' : '#444', 'center', 900);
  }
  const na = Math.PI * 0.75 + S.dialPos / 8 * Math.PI * 1.5;
  ctx.strokeStyle = S.locks.dial ? '#2fae5f' : '#e5484d'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(na) * (gr - 13), gy + Math.sin(na) * (gr - 13)); ctx.stroke();
  ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(gx, gy, 6, 0, 7); ctx.fill();
  text('PRESSURE', gx, gy + gr + 20, 13, 'rgba(255,230,190,0.85)', 'center', 800);
  // valve wheel
  const vx = 990, vy = 356, vr = 52, rot = S.dialPos * Math.PI / 4;
  ctx.save(); ctx.translate(vx, vy); ctx.rotate(rot);
  ctx.strokeStyle = S.flags.crankOn ? '#c94f4f' : '#6b7280'; ctx.lineWidth = 11;
  ctx.beginPath(); ctx.arc(0, 0, vr, 0, 7); ctx.stroke();
  ctx.lineWidth = 8;
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * vr, Math.sin(a) * vr); ctx.stroke(); }
  ctx.fillStyle = '#8a8f98'; ctx.beginPath(); ctx.arc(0, 0, 13, 0, 7); ctx.fill();
  if (S.flags.crankOn) { ctx.strokeStyle = '#f5b83d'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(vr, 0); ctx.lineTo(vr + 26, 0); ctx.lineTo(vr + 26, 24); ctx.stroke();
    ctx.fillStyle = '#7a4a21'; rr(vr + 18, 20, 17, 12, 5); ctx.fill(); }
  ctx.restore();
  text(S.locks.dial ? 'DIAL — LOCK OPEN' : S.flags.crankOn ? 'DIAL — click to turn' : 'DIAL — handle missing', vx, vy + vr + 24, 14,
       S.locks.dial ? '#7be495' : '#ffd98a', 'center', 800);
}
function drawPlant() {
  const x = 1162, y = 492;
  ctx.fillStyle = '#8a4a2b'; ctx.beginPath(); ctx.moveTo(x - 34, y); ctx.lineTo(x + 34, y);
  ctx.lineTo(x + 25, y - 52); ctx.lineTo(x - 25, y - 52); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2f7a4d'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.34;
    ctx.beginPath(); ctx.moveTo(x, y - 50);
    ctx.quadraticCurveTo(x + Math.cos(a) * 44, y - 50 + Math.sin(a) * 70, x + Math.cos(a) * 72, y - 46 + Math.sin(a) * 118);
    ctx.stroke();
    ctx.fillStyle = '#3fae6a'; ctx.beginPath();
    ctx.ellipse(x + Math.cos(a) * 72, y - 46 + Math.sin(a) * 118, 13, 7, a, 0, 7); ctx.fill();
  }
}
function drawRug() {
  const x = 492, y = 612;
  ctx.fillStyle = '#6e2434'; ctx.beginPath(); ctx.ellipse(x, y, 150, 42, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(x, y, 132, 34, 0, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y, 92, 22, 0, 0, 7); ctx.stroke();
  if (!S.flags.rugKey) {
    const glint = 0.55 + 0.45 * Math.sin(performance.now() / 280);
    ctx.save(); ctx.shadowColor = '#ffd98a'; ctx.shadowBlur = 14 * glint;
    drawKeyIcon(x + 96, y - 12, 1.1, '#ffd98a'); ctx.restore();
  } else { ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(x + 60, y - 8, 62, 17, -0.12, 0, 7); ctx.fill(); }
}
function drawPlates(now) {
  PLATES.forEach((pl, i) => {
    const lit = S.plateLit[i];
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(pl.x, pl.y + 14, 74, 20, 0, 0, 7); ctx.fill();
    ctx.fillStyle = lit ? '#1d5c46' : '#37415c'; ctx.beginPath(); ctx.ellipse(pl.x, pl.y + 8, 72, 21, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = lit ? '#3fe0a0' : '#35c4d8'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(pl.x, pl.y + 8, 72, 21, 0, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(pl.x, pl.y + 8, 46, 13, 0, 0, 7); ctx.stroke();
    if (lit) { const g = ctx.createRadialGradient(pl.x, pl.y, 4, pl.x, pl.y, 120);
      g.addColorStop(0, 'rgba(63,224,160,0.35)'); g.addColorStop(1, 'rgba(63,224,160,0)');
      ctx.fillStyle = g; ctx.fillRect(pl.x - 120, pl.y - 130, 240, 160); }
    text(i === 0 ? 'PLATE A' : 'PLATE B', pl.x, pl.y + 44, 14, lit ? '#7be495' : '#9fd8e8', 'center', 900);
  });
  if (S.plateHold > 0 && !S.locks.plates) {
    ctx.fillStyle = 'rgba(10,14,26,0.8)'; rr(560, 452, 160, 20, 10); ctx.fill();
    ctx.fillStyle = '#3fe0a0'; rr(564, 456, 152 * (S.plateHold / PLATE_HOLD_SECONDS), 12, 6); ctx.fill();
    text('HOLD…', 640, 438, 15, '#7be495', 'center', 900);
  }
}
function lockBadge(x, y, label, open, icon) {
  ctx.fillStyle = open ? 'rgba(20,70,45,0.92)' : 'rgba(24,20,34,0.92)'; rr(x - 56, y - 21, 112, 42, 9); ctx.fill();
  ctx.strokeStyle = open ? '#3fe0a0' : '#e5484d'; ctx.lineWidth = 2.5; rr(x - 56, y - 21, 112, 42, 9); ctx.stroke();
  ctx.fillStyle = open ? '#3fe0a0' : '#e5484d'; ctx.beginPath(); ctx.arc(x - 38, y, 7, 0, 7); ctx.fill();
  text(icon + ' ' + label, x + 8, y + 1, 15, open ? '#b8ffd9' : '#ffd9d9', 'center', 900);
}
function drawDoor(now) {
  const { x, y, w, h } = DOOR, open = locksOpen() === 3;
  ctx.fillStyle = '#10182e'; rr(x - 14, y - 14, w + 28, h + 14, 8); ctx.fill();
  if (open || S.mode === 'intro') {
    const crack = S.mode === 'intro' ? clamp(S.introT / 0.9, 0, 1) * (S.introT > 1.5 ? 0.06 : 1) : 1;
    const g = ctx.createLinearGradient(x, y, x + w, y);
    g.addColorStop(0, '#fff3c4'); g.addColorStop(1, '#ffb84d');
    ctx.fillStyle = g; ctx.fillRect(x + w * (1 - crack), y, w * crack, h);
    if (open) { const spill = ctx.createRadialGradient(650, 520, 10, 650, 520, 330);
      spill.addColorStop(0, 'rgba(255,205,110,0.4)'); spill.addColorStop(1, 'rgba(255,205,110,0)');
      ctx.fillStyle = spill; ctx.fillRect(320, 200, 660, 460); }
  }
  const slide = open ? w * 0.82 : (S.mode === 'intro' ? w * 0.34 * clamp(S.introT / 0.9, 0, 1) * (S.introT > 1.5 ? 0.15 : 1) : 0);
  ctx.fillStyle = '#2e3d5c'; rr(x - slide, y, w, h, 5); ctx.fill();
  ctx.strokeStyle = '#5a7bb0'; ctx.lineWidth = 3; rr(x - slide, y, w, h, 5); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.13)'; ctx.lineWidth = 2;
  for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x - slide + 10, y + i * h / 5); ctx.lineTo(x - slide + w - 10, y + i * h / 5); ctx.stroke(); }
  ctx.fillStyle = '#c9a35c'; ctx.beginPath(); ctx.arc(x - slide + w - 20, y + h / 2, 8, 0, 7); ctx.fill();
  text('EXIT', x + w / 2, y + 26, 24, open ? '#7be495' : '#ffd98a', 'center', 900);
  lockBadge(650, y + 62, 'DIAL', S.locks.dial, '◎');
  lockBadge(650, y + 122, 'KEYPAD', S.locks.keypad, '⌗');
  lockBadge(650, y + 182, 'TWIN PLATES', S.locks.plates, '⬢');
}
function drawKeypadOnWall(now) {
  const x = 736, y = 300, w = 64, h = 104;
  ctx.fillStyle = '#141a2e'; rr(x, y, w, h, 8); ctx.fill();
  ctx.strokeStyle = S.locks.keypad ? '#3fe0a0' : '#5a7bb0'; ctx.lineWidth = 3; rr(x, y, w, h, 8); ctx.stroke();
  ctx.fillStyle = S.flags.powered ? '#0d2b1e' : '#1a1a22'; rr(x + 8, y + 9, w - 16, 24, 4); ctx.fill();
  text(S.locks.keypad ? 'OPEN' : S.flags.powered ? '····' : '— —', x + w / 2, y + 22, 15,
       S.locks.keypad ? '#7be495' : '#9fd8e8', 'center', 900);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    ctx.fillStyle = S.flags.powered ? '#2c3a5c' : '#23232c';
    rr(x + 9 + c * 16, y + 42 + r * 17, 13, 13, 3); ctx.fill();
  }
  CODE_COLOURS.forEach((col, i) => {
    ctx.fillStyle = S.flags.powered ? col : '#3a3a44';
    ctx.beginPath(); ctx.arc(x + 13 + i * 13, y + h - 9, 4, 0, 7); ctx.fill();
  });
  text('KEYPAD', x + w / 2, y + h + 17, 13, '#ffd98a', 'center', 800);
}
function drawKeyIcon(x, y, s, colour) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = colour; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(-9, 0, 7, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-2, 0); ctx.lineTo(17, 0); ctx.moveTo(11, 0); ctx.lineTo(11, 7); ctx.moveTo(17, 0); ctx.lineTo(17, 8); ctx.stroke();
  ctx.restore();
}
function drawPerson(x, y, scale, coat, face, walkPhase, alpha) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale * face, scale); ctx.globalAlpha = alpha;
  const bob = Math.abs(Math.sin(walkPhase)) * 4, leg = Math.sin(walkPhase) * 13;
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(0, 4, 26, 7, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = '#23283d'; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-4, -42 - bob); ctx.lineTo(-4 + leg, -2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(5, -42 - bob); ctx.lineTo(5 - leg, -2); ctx.stroke();
  ctx.fillStyle = coat; rr(-17, -92 - bob, 34, 56, 13); ctx.fill();
  ctx.strokeStyle = coat; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(12, -80 - bob); ctx.lineTo(24, -48 - bob + leg * 0.5); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-12, -80 - bob); ctx.lineTo(-22, -50 - bob - leg * 0.5); ctx.stroke();
  ctx.fillStyle = '#f0c297'; ctx.beginPath(); ctx.arc(2, -106 - bob, 15, 0, 7); ctx.fill();
  ctx.fillStyle = '#2b2118'; ctx.beginPath(); ctx.arc(0, -112 - bob, 15, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
  ctx.fillRect(-15, -114 - bob, 30, 7);
  ctx.fillStyle = '#35c4d8'; rr(-13, -94 - bob, 28, 9, 4); ctx.fill();   // scarf: how you know it's you
  ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(9, -105 - bob, 2.2, 0, 7); ctx.fill();
  ctx.restore();
}
function drawActors(now) {
  const bodies = [];
  S.shadows.forEach((sh, i) => { const p = shadowPos(sh, S.time); if (p) bodies.push({ ...p, shadow: sh.loop, alpha: 0.5 + i * 0.16 }); });
  bodies.push({ x: S.player.x, y: S.player.y, face: S.player.face, moving: S.player.moving, you: true });
  bodies.sort((a, b) => a.y - b.y);
  for (const b of bodies) {
    if (b.you) drawPerson(b.x, b.y, 1, '#d63a41', b.face, S.player.walkPhase, 1);
    else {
      drawPerson(b.x, b.y, 1, '#35c4d8', b.face || 1, b.moving ? now * 9 : 0, b.alpha);
      ctx.save(); ctx.globalAlpha = 0.85;
      text('LOOP-' + b.shadow + ' YOU', b.x, b.y - 140, 14, '#9feaff', 'center', 900); ctx.restore();
    }
  }
  if (S.mode === 'intro') drawIntroActor();
}
function drawIntroActor() {
  const t = S.introT;
  if (t < 0.25) return;
  let x, alpha = 1, face = -1;
  if (t < 1.5) x = 700 - (t - 0.25) / 1.25 * 130;              // squeezes out of the door crack
  else if (t < 2.9) { x = 570 - (t - 1.5) / 1.4 * 430; alpha = 1 - (t - 2.2) / 0.7; }  // runs, fades
  else return;
  drawPerson(x, 600, 1.06, '#d63a41', face, t * 11, clamp(alpha, 0, 1));
  if (t > 0.7 && t < 2.4) text('YOU?', x, 448, 20, '#ffd98a', 'center', 900);
}
function drawHUD(now) {
  ctx.fillStyle = 'rgba(9,12,24,0.92)'; ctx.fillRect(0, 0, W, 62);
  ctx.fillStyle = '#c9a35c'; ctx.fillRect(0, 62, W, 3);
  text('SIXTY SECONDS FROM NOW', 22, 32, 23, '#ffe9bd', 'left', 900);
  const remain = S.mode === 'intro' ? LOOP_SECONDS : Math.max(0, LOOP_SECONDS - S.time);
  const urgent = remain <= 10 && S.mode === 'play';
  ctx.fillStyle = urgent ? 'rgba(120,20,26,0.95)' : 'rgba(28,38,66,0.95)'; rr(486, 8, 308, 46, 12); ctx.fill();
  ctx.strokeStyle = urgent ? '#ff6b6b' : '#5a7bb0'; ctx.lineWidth = 2; rr(486, 8, 308, 46, 12); ctx.stroke();
  text('LOOP ' + S.loop + '   ·   0:' + String(Math.ceil(remain)).padStart(2, '0') + ' LEFT',
       640, 32, 25, urgent ? '#ffd9d9' : '#cfe8ff', 'center', 900);
  text('LOCKS ' + locksOpen() + '/3', 842, 32, 21, locksOpen() === 3 ? '#7be495' : '#ffd98a', 'left', 900);
  text('◆ ' + shardCount() + '/3 shards', 978, 32, 19, '#9feaff', 'left', 800);
  const stalled = S.totalTime - S.lastProgressT > 25 && S.mode === 'play';
  ctx.fillStyle = stalled ? '#f5b83d' : 'rgba(28,38,66,0.95)'; rr(1136, 10, 122, 42, 10); ctx.fill();
  text('? HINT (H)', 1197, 32, 18, stalled ? '#241809' : '#cfe8ff', 'center', 900);
  // objective ribbon
  ctx.fillStyle = 'rgba(9,12,24,0.78)'; rr(190, 72, 900, 34, 17); ctx.fill();
  text('▸ ' + S.objective, 640, 90, 17.5, '#ffe9bd', 'center', 700);
  drawInventory();
  if (S.messageT > 0 && S.message) {
    ctx.font = '700 19px "Segoe UI", Arial, sans-serif';
    const w = Math.min(1120, ctx.measureText(S.message).width + 44);
    ctx.fillStyle = 'rgba(9,12,24,0.9)'; rr(640 - w / 2, 606, w, 40, 12); ctx.fill();
    ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 1.6; rr(640 - w / 2, 606, w, 40, 12); ctx.stroke();
    text(S.message, 640, 627, 19, '#fff3d9', 'center', 700);
  }
  if (S.hover && S.mode === 'play') {
    ctx.font = '800 16px "Segoe UI", Arial, sans-serif';
    const w = ctx.measureText(S.hover.label).width + 30;
    const hx = clamp(S.hover.x, w / 2 + 8, W - w / 2 - 8), hy = Math.max(122, S.hover.y - 86);
    ctx.fillStyle = 'rgba(9,12,24,0.92)'; rr(hx - w / 2, hy - 17, w, 34, 9); ctx.fill();
    ctx.strokeStyle = '#35c4d8'; ctx.lineWidth = 1.6; rr(hx - w / 2, hy - 17, w, 34, 9); ctx.stroke();
    text(S.hover.label, hx, hy + 1, 16, '#cfe8ff', 'center', 800);
    ctx.strokeStyle = 'rgba(53,196,216,0.8)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(S.hover.x, Math.min(S.hover.y, 640), 34, 12, 0, 0, 7); ctx.stroke();
  }
  text('Click / WASD move · E use · R loop now · H hint', 22, 700, 15, 'rgba(207,232,255,0.75)', 'left', 600);
}
function drawInventory() {
  const slots = ['key', 'crank', 'note', 'shard'];
  const w = 448, x = W - w - 18, y = 656;
  ctx.fillStyle = 'rgba(9,12,24,0.9)'; rr(x, y, w, 56, 12); ctx.fill();
  ctx.strokeStyle = '#5a7bb0'; ctx.lineWidth = 1.6; rr(x, y, w, 56, 12); ctx.stroke();
  text('INVENTORY', x + 14, y + 28, 14, '#9fb6d8', 'left', 900);
  slots.forEach((id, i) => {
    const sx = x + 158 + i * 70, have = hasItem(id);
    ctx.fillStyle = have ? 'rgba(53,196,216,0.16)' : 'rgba(255,255,255,0.05)';
    rr(sx - 27, y + 6, 54, 44, 9); ctx.fill();
    ctx.strokeStyle = have ? '#35c4d8' : 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1.6;
    rr(sx - 27, y + 6, 54, 44, 9); ctx.stroke();
    ctx.save(); ctx.globalAlpha = have ? 1 : 0.28;
    if (id === 'key') drawKeyIcon(sx, y + 24, 0.95, '#ffd98a');
    else if (id === 'crank') { ctx.strokeStyle = '#f5b83d'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(sx - 14, y + 34); ctx.lineTo(sx - 14, y + 16); ctx.lineTo(sx + 10, y + 16); ctx.lineTo(sx + 10, y + 30); ctx.stroke();
      ctx.fillStyle = '#7a4a21'; rr(sx + 3, y + 28, 15, 10, 4); ctx.fill(); }
    else if (id === 'note') { ctx.fillStyle = '#f2ead8'; rr(sx - 13, y + 10, 26, 30, 3); ctx.fill();
      ctx.strokeStyle = '#8a6d2f'; ctx.lineWidth = 2;
      for (let l = 0; l < 3; l++) { ctx.beginPath(); ctx.moveTo(sx - 8, y + 19 + l * 7); ctx.lineTo(sx + 8, y + 19 + l * 7); ctx.stroke(); } }
    else { ctx.fillStyle = '#7be8ff'; ctx.beginPath();
      ctx.moveTo(sx, y + 9); ctx.lineTo(sx + 11, y + 26); ctx.lineTo(sx, y + 42); ctx.lineTo(sx - 11, y + 26); ctx.closePath(); ctx.fill();
      if (shardCount() > 1) text('×' + shardCount(), sx + 17, y + 38, 15, '#9feaff', 'center', 900); }
    ctx.restore();
    text(ITEM_INFO[id].name.split(' ')[0].toUpperCase(), sx, y + 46, 10.5, have ? '#cfe8ff' : '#5f7194', 'center', 800);
  });
}
function drawIntroText() {
  const t = S.introT;
  if (t > 1.35) {
    const a = clamp((t - 1.35) / 0.4, 0, 1);
    ctx.save(); ctx.globalAlpha = a;
    ctx.fillStyle = 'rgba(6,8,18,0.55)'; ctx.fillRect(0, 236, W, 168);
    text('THAT\'S YOU.', 640, 288, 64, '#ffffff', 'center', 900);
    text('SIXTY SECONDS FROM NOW.', 640, 352, 44, '#ffd98a', 'center', 900);
    ctx.restore();
  }
  if (t > 2.7) text('Escape with the help of your past selves. Click to begin.',
                    640, 560, 21, '#cfe8ff', 'center', 700);
}
const KEYPAD_BUTTONS = [];
function drawKeypadOverlay() {
  ctx.fillStyle = 'rgba(5,7,16,0.55)'; ctx.fillRect(0, 0, W, H);
  const x = 800, y = 96, w = 420, h = 540;
  ctx.fillStyle = '#141c33'; rr(x, y, w, h, 20); ctx.fill();
  ctx.strokeStyle = '#5a7bb0'; ctx.lineWidth = 3; rr(x, y, w, h, 20); ctx.stroke();
  text('KEYPAD LOCK', x + w / 2, y + 42, 30, '#ffe9bd', 'center', 900);
  text('Four digits. The shelf remembers.', x + w / 2, y + 76, 18, '#9fb6d8', 'center', 600);
  CODE_COLOURS.forEach((col, i) => {
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x + 128 + i * 56, y + 112, 13, 0, 7); ctx.fill();
  });
  text('red · gold · cyan · violet', x + w / 2, y + 140, 16, '#cfe8ff', 'center', 700);
  ctx.fillStyle = S.codeFlash > 0 ? '#4a1420' : '#0d2b1e'; rr(x + 70, y + 162, w - 140, 62, 12); ctx.fill();
  const shown = (S.codeEntry + '····').slice(0, 4).split('').join('  ');
  text(shown, x + w / 2, y + 195, 42, S.codeFlash > 0 ? '#ff8a8a' : '#7be495', 'center', 900);
  KEYPAD_BUTTONS.length = 0;
  const keys = ['1','2','3','4','5','6','7','8','9','C','0','OK'];
  keys.forEach((k, i) => {
    const bx = x + 66 + (i % 3) * 102, by = y + 246 + Math.floor(i / 3) * 66;
    ctx.fillStyle = k === 'OK' ? '#1d5c46' : k === 'C' ? '#4a2430' : '#24345c';
    rr(bx, by, 86, 54, 12); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 1.6; rr(bx, by, 86, 54, 12); ctx.stroke();
    text(k, bx + 43, by + 28, 27, '#fff', 'center', 900);
    KEYPAD_BUTTONS.push({ x: bx, y: by, w: 86, h: 54, key: k });
  });
  text('Type digits or click · Esc to step back', x + w / 2, y + h - 24, 16, '#9fb6d8', 'center', 600);
  // the clue, still in frame on the left: coloured spines + note
  ctx.fillStyle = 'rgba(9,12,24,0.88)'; rr(36, 96, 470, 120, 16); ctx.fill();
  ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 2; rr(36, 96, 470, 120, 16); ctx.stroke();
  text('THE CLUE, IN PLAIN SIGHT', 60, 126, 19, '#ffd98a', 'left', 900);
  BOOKS.forEach((b, i) => {
    const bx = 64 + i * 62;
    ctx.fillStyle = b.colour; rr(bx, 146, 44, 56, 5); ctx.fill();
    text(b.digit, bx + 22, 175, 30, '#fff', 'center', 900);
  });
  text('book spines,', 322, 160, 18, '#cfe8ff', 'left', 700);
  text('note colour order', 322, 188, 18, '#cfe8ff', 'left', 700);
}
function drawNoteOverlay() {
  ctx.fillStyle = 'rgba(5,7,16,0.6)'; ctx.fillRect(0, 0, W, H);
  const x = 390, y = 130, w = 500, h = 430;
  ctx.save(); ctx.translate(640, 345); ctx.rotate(-0.02);
  ctx.fillStyle = '#f2ead8'; rr(-w / 2, -h / 2, w, h, 8); ctx.fill();
  ctx.strokeStyle = '#c9b98a'; ctx.lineWidth = 2; rr(-w / 2, -h / 2, w, h, 8); ctx.stroke();
  const lines = [
    ['TO ME, NEXT LOOP —', 30, 900], ['', 16, 600],
    ['The room remembers what you change.', 23, 600],
    ['Only you reset. Every sixty seconds.', 23, 600], ['', 14, 600],
    ['1. Crank the dial into the green.', 23, 700],
    ['2. Shelf code: red, gold, cyan, violet.', 23, 700],
    ['3. The last lock needs two of us:', 23, 700],
    ['    stand on a plate, press R,', 23, 700],
    ['    let your shadow hold it.', 23, 700], ['', 14, 600],
    ['— you, sixty seconds ago', 22, 600],
  ];
  let ly = -h / 2 + 58;
  for (const [s, size, weight] of lines) { text(s, -w / 2 + 46, ly, size, '#33302a', 'left', weight); ly += size + 13; }
  ctx.restore();
  text('Click anywhere to put the note down', 640, 612, 19, '#cfe8ff', 'center', 700);
}
function drawWinOverlay() {
  ctx.fillStyle = 'rgba(5,7,16,0.45)'; ctx.fillRect(0, 0, W, H);
  const x = 390, y = 118, w = 500, h = 470;
  ctx.fillStyle = 'rgba(13,20,40,0.96)'; rr(x, y, w, h, 22); ctx.fill();
  ctx.strokeStyle = '#f5b83d'; ctx.lineWidth = 3; rr(x, y, w, h, 22); ctx.stroke();
  text('YOU ESCAPED', 640, y + 58, 46, '#ffffff', 'center', 900);
  text('…sixty seconds before you arrived.', 640, y + 100, 20, '#ffd98a', 'center', 700);
  ctx.save(); ctx.shadowColor = '#f5b83d'; ctx.shadowBlur = 26;
  text(S.grade, 640, y + 196, 110, '#f5b83d', 'center', 900); ctx.restore();
  text('GRADE', 640, y + 262, 17, '#9fb6d8', 'center', 900);
  const rows = [
    ['Loops used', String(S.loop)], ['Time in the room', Math.floor(S.totalTime) + 's'],
    ['Memory shards', shardCount() + ' / 3'], ['Hints taken', String(S.hintsUsed)],
    ['Score', String(S.score)],
  ];
  rows.forEach(([k, v], i) => {
    text(k, x + 90, y + 292 + i * 30, 20, '#cfe8ff', 'left', 600);
    text(v, x + w - 90, y + 292 + i * 30, 20, '#ffffff', 'right', 900);
  });
  text('Click or press Enter to loop again', 640, y + h - 28, 18, '#9feaff', 'center', 700);
}
function render(now) {
  ctx.save();
  if (S.shake > 0.2) ctx.translate((Math.random() - 0.5) * S.shake, (Math.random() - 0.5) * S.shake);
  drawRoom(now);
  drawActors(now);
  ctx.restore();
  drawHUD(now);
  if (S.mode === 'intro') drawIntroText();
  if (S.mode === 'keypad') drawKeypadOverlay();
  if (S.mode === 'note') drawNoteOverlay();
  if (S.mode === 'win') drawWinOverlay();
  // vignette
  const v = ctx.createRadialGradient(640, 360, 420, 640, 360, 820);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.42)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
}
