// Game state: the loop, your recorded shadows, inventory, locks, objectives, hints.
'use strict';
const S = {
  mode: 'intro',            // intro | play | keypad | note | win
  introT: 0, time: 0,       // time = seconds into the current loop
  loop: 1, totalTime: 0,
  player: { x: 650, y: 600, tx: null, ty: null, face: 1, moving: false, walkPhase: 0 },
  recording: [],            // [{t,x,y,face}] sampled every 0.1 s this loop
  shadows: [],              // previous loops' recordings, replayed beside you
  inventory: [],            // item ids in pickup order ('shard' may repeat)
  flags: {},                // rugKey, drawerOpen, crankOn, powered, shardsFound:{}
  locks: { dial: false, keypad: false, plates: false },
  dialPos: 0, plateHold: 0, plateLit: [false, false],
  codeEntry: '', codeFlash: 0,
  message: '', messageT: 0, objective: '',
  hintsUsed: 0, hintLevel: 0, lastProgressT: 0, shake: 0,
  hover: null, won: false, grade: '', score: 0,
};
function hasItem(id) { return S.inventory.includes(id); }
function giveItem(id) { S.inventory.push(id); markProgress(); }
function shardCount() { return S.inventory.filter(i => i === 'shard').length; }
function locksOpen() { return (S.locks.dial ? 1 : 0) + (S.locks.keypad ? 1 : 0) + (S.locks.plates ? 1 : 0); }
function say(text, seconds) { S.message = text; S.messageT = seconds || 3.6; }
function markProgress() { S.lastProgressT = S.totalTime; S.hintLevel = 0; updateObjective(); }
function updateObjective() {
  if (S.won) S.objective = 'You escaped the loop.';
  else if (!hasItem('key') && !S.flags.drawerOpen) S.objective = 'Find a way out. Search the room — something glints under the rug.';
  else if (!S.flags.drawerOpen) S.objective = 'The brass key fits somewhere. Try the desk drawer.';
  else if (!S.flags.crankOn) S.objective = 'Fit the crank handle onto the pressure dial (right wall).';
  else if (!S.locks.dial) S.objective = 'Turn the dial: park the needle in the green zone to open Lock 1.';
  else if (!S.locks.keypad) S.objective = 'Keypad is powered. The shelf remembers the code — red, gold, cyan, violet.';
  else if (!S.locks.plates) S.objective = 'Final lock: both plates at once. Stand on one, press R to loop — your shadow holds it. Take the other.';
  else S.objective = 'All three locks open. Walk through the door.';
}
const HINTS = [
  () => !hasItem('key') && !S.flags.drawerOpen ? 'Click the worn rug in the middle of the floor.' : null,
  () => !S.flags.drawerOpen ? 'Stand by the desk and click the drawer. The key turns itself.' : null,
  () => !S.flags.crankOn ? 'Click the big valve wheel on the right wall to fit the crank.' : null,
  () => !S.locks.dial ? 'Keep clicking the valve. The needle must rest in the green zone (3 turns from zero).' : null,
  () => !S.locks.keypad ? 'Read the four coloured book spines on the shelf, in the note\'s order: red, gold, cyan, violet.' : null,
  () => !S.locks.plates ? 'Stand on a plate and press R. Next loop your shadow stands there for you — run to the other plate.' : null,
  () => 'Walk into the glowing doorway.',
];
function useHint() {
  for (const h of HINTS) { const t = h(); if (t) { say('HINT: ' + t, 5); S.hintsUsed++; return; } }
}
// End this loop: your recording becomes a shadow; the room remembers every change.
function resetLoop(reason) {
  if (S.recording.length > 4) {
    const dur = S.recording[S.recording.length - 1].t;
    S.shadows.push({ loop: S.loop, frames: S.recording, speed: clamp(dur / 8, 1, 4) }); // shadow fast-forwards to its final pose
    if (S.shadows.length > 3) S.shadows.shift();
  }
  S.recording = []; S.loop++; S.time = 0; S.plateHold = 0;
  S.player.x = 650; S.player.y = 600; S.player.tx = null;
  if (S.mode === 'keypad' || S.mode === 'note') S.mode = 'play';
  SFX.loop();
  say(reason === 'time'
    ? 'The clock hits zero — loop ' + S.loop + '. The room remembers. So does your shadow.'
    : 'Loop ' + S.loop + '. Your shadow replays loop ' + (S.loop - 1) + ' beside you.', 4);
  updateObjective();
}
function shadowPos(shadow, t) {
  t = t * (shadow.speed || 1);
  const f = shadow.frames;
  if (!f.length) return null;
  if (t <= f[0].t) return f[0];
  for (let i = 1; i < f.length; i++) {
    if (t <= f[i].t) {
      const a = f[i - 1], b = f[i], k = (t - a.t) / Math.max(0.001, b.t - a.t);
      return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, face: b.face, moving: Math.abs(b.x - a.x) + Math.abs(b.y - a.y) > 0.4 };
    }
  }
  return f[f.length - 1];   // holds its final pose — that is how a shadow holds a plate
}
function finishGame() {
  S.won = true; S.mode = 'win'; SFX.win();
  S.score = Math.max(0, 3000 - (S.loop - 1) * 350 - Math.floor(S.totalTime) * 4 - S.hintsUsed * 120 + shardCount() * 250);
  S.grade = S.score >= 2400 ? 'S' : S.score >= 1900 ? 'A' : S.score >= 1400 ? 'B' : S.score >= 900 ? 'C' : 'D';
  try {
    const best = Number(localStorage.getItem('sixty-best') || 0);
    if (S.score > best) localStorage.setItem('sixty-best', String(S.score));
  } catch (e) { /* offline file play: best score is optional */ }
  updateObjective();
}
updateObjective();
