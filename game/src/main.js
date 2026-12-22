// Main loop: intro hook, the 60-second clock, shadow recording, deterministic shot scenes.
'use strict';
let lastTs = performance.now(), recordAcc = 0, lastTickSecond = -1, slammed = false;
function step(dt) {
  S.shake = Math.max(0, S.shake - dt * 14);
  if (S.messageT > 0) S.messageT -= dt;
  if (S.codeFlash > 0) S.codeFlash -= dt;
  if (S.mode === 'intro') {
    S.introT += dt;
    if (S.introT >= 1.5 && !slammed) { slammed = true; S.shake = 9; ensureAudio(); SFX.slam(); }
    if (S.introT >= 4.6) startPlay();
    return;
  }
  if (S.mode === 'win') return;
  S.totalTime += dt;
  if (S.mode === 'play' || S.mode === 'keypad' || S.mode === 'note') {
    S.time += dt;
    if (S.mode === 'play') updateMovement(dt);
    recordAcc += dt;
    if (recordAcc >= 0.1) {
      recordAcc = 0;
      S.recording.push({ t: S.time, x: S.player.x, y: S.player.y, face: S.player.face });
    }
    updatePlates(dt);
    const remain = Math.ceil(LOOP_SECONDS - S.time);
    if (remain <= 5 && remain >= 1 && remain !== lastTickSecond) { lastTickSecond = remain; SFX.tick(); }
    if (S.time >= LOOP_SECONDS) resetLoop('time');
    if (locksOpen() === 3 && dist(S.player.x, S.player.y, 650, 545) < 42 && S.mode === 'play') finishGame();
  }
}
function frame(ts) {
  const dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
  step(dt);
  render(ts / 1000);
  requestAnimationFrame(frame);
}
// Deterministic screenshot scenes (?shot=hook|plates|keypad|escape): real renders, staged state.
function stageShot(name) {
  const give = id => { if (id === 'shard' || !hasItem(id)) S.inventory.push(id); };
  if (name === 'hook') { S.mode = 'intro'; S.introT = 2.0; slammed = true; }
  if (name === 'plates') {
    S.mode = 'play'; S.loop = 3; S.time = 41;
    ['key', 'crank', 'note', 'shard', 'shard'].forEach(give);
    Object.assign(S.flags, { rugKey: true, drawerOpen: true, crankOn: true, powered: true });
    S.locks.dial = true; S.locks.keypad = true; S.dialPos = DIAL_TARGET;
    S.shadows = [{ loop: 2, frames: [{ t: 0, x: 650, y: 600, face: -1 }, { t: 20, x: 300, y: 606, face: 1 }, { t: 41, x: 300, y: 606, face: 1 }] }];
    S.player.x = 982; S.player.y = 606; S.player.face = -1;
    S.plateLit = [true, true]; S.plateHold = 0.8;
    say('Both plates held — you, and the you from loop 2. The final bolt is sliding…', 99);
  }
  if (name === 'keypad') {
    S.mode = 'keypad'; S.loop = 2; S.time = 23;
    ['key', 'crank', 'note', 'shard'].forEach(give);
    Object.assign(S.flags, { rugKey: true, drawerOpen: true, crankOn: true, powered: true });
    S.locks.dial = true; S.dialPos = DIAL_TARGET; S.codeEntry = '73';
    S.player.x = 768; S.player.y = 560; S.player.face = 1;
  }
  if (name === 'escape') {
    S.mode = 'play'; S.loop = 3; S.time = 52; S.totalTime = 168;
    ['key', 'crank', 'note', 'shard', 'shard', 'shard'].forEach(give);
    Object.assign(S.flags, { rugKey: true, drawerOpen: true, crankOn: true, powered: true });
    S.locks = { dial: true, keypad: true, plates: true }; S.dialPos = DIAL_TARGET;
    S.shadows = [{ loop: 2, frames: [{ t: 0, x: 650, y: 600, face: -1 }, { t: 30, x: 300, y: 606, face: 1 }, { t: 52, x: 300, y: 606, face: 1 }] }];
    S.player.x = 650; S.player.y = 585; S.player.face = 1;
    finishGame(); S.mode = 'win';
  }
  updateObjective();
  render(12.34);
}
const shotName = new URLSearchParams(location.search).get('shot');
if (shotName) stageShot(shotName);
else requestAnimationFrame(frame);
window.__game = { S, step, interact, pressKeypadDigit, resetLoop, turnValve, locksOpen, shadowPos, startPlay };
