// Puzzle interactions: rug key, drawer, crank + dial, keypad code, twin plates, shards.
'use strict';
function interact(id) {
  ensureAudio();
  if (id === 'rug') {
    if (!S.flags.rugKey) { S.flags.rugKey = true; giveItem('key'); SFX.pickup();
      say('Under the rug: a BRASS KEY. Someone hid it for you. It was probably you.'); }
    else say('Dust, and a key-shaped clean patch. You have been here before.');
  }
  else if (id === 'drawer') {
    if (S.flags.drawerOpen) { S.mode = 'note'; }
    else if (hasItem('key')) {
      S.flags.drawerOpen = true; giveItem('crank'); giveItem('note'); SFX.unlock();
      say('Drawer open: a CRANK HANDLE and a torn note. Click the drawer again to read it.', 4.5);
    } else { SFX.clunk(); say('Locked. A small brass keyhole, polished by use.'); }
  }
  else if (id === 'shelf') {
    if (!S.flags.shardShelf) { S.flags.shardShelf = true; giveItem('shard'); SFX.shard();
      say('Behind the violet book: a MEMORY SHARD. And four spines carry digits — 7 · 3 · 9 · 1, in colour.'); }
    else say('Four coloured spines, digits worn into the leather: red 7, gold 3, cyan 9, violet 1.');
  }
  else if (id === 'window') {
    if (!S.flags.shardWindow) { S.flags.shardWindow = true; giveItem('shard'); SFX.shard();
      say('On the sill, a MEMORY SHARD, warm as a held coin. Outside, rain that never lands.'); }
    else say('Neon across the street: HOTEL — the L flickers every sixty seconds. Exactly.');
  }
  else if (id === 'plant') {
    if (!S.flags.shardPlant) { S.flags.shardPlant = true; giveItem('shard'); SFX.shard();
      say('In the dry soil: a MEMORY SHARD. The plant is plastic. The shard is not.'); }
    else say('Plastic leaves, real dust. Nothing else buried here.');
  }
  else if (id === 'clock') say('The second hand sweeps one minute, then the room resets. It is always almost time.');
  else if (id === 'photo') say('A photograph of this room. You are in it, standing on the left plate, looking at the camera.');
  else if (id === 'door') {
    if (locksOpen() === 3) finishGame();
    else { SFX.clunk(); S.shake = Math.max(S.shake, 3);
      say('Three locks: DIAL ' + (S.locks.dial ? 'open' : 'shut') + ' · KEYPAD ' + (S.locks.keypad ? 'open' : 'shut') +
          ' · TWIN PLATES ' + (S.locks.plates ? 'open' : 'shut') + '. It needs two of you. It has two of you.'); }
  }
  else if (id === 'valve') turnValve();
  else if (id === 'keypad') {
    if (S.locks.keypad) say('Keypad lock open. The little lights spell relief in green.');
    else if (!S.flags.powered) { SFX.beep(false); say('Dead keypad. No power — the pressure dial feeds this wall.'); }
    else { S.mode = 'keypad'; S.codeEntry = ''; }
  }
  else if (id === 'plateL' || id === 'plateR') {
    say(S.locks.plates ? 'The plate hums, satisfied.'
      : 'A pressure plate. It wants weight — yours, held here. Press R while standing on it, and your shadow keeps your place.');
  }
  updateObjective();
}
function turnValve() {
  if (!S.flags.crankOn) {
    if (hasItem('crank')) { S.flags.crankOn = true; markProgress(); SFX.clunk();
      say('Crank fitted. Click the valve to turn the dial — needle into the green zone.'); }
    else { SFX.clunk(); say('A valve stem with no handle. Something crank-shaped is missing.'); }
    return;
  }
  if (S.locks.dial) { say('Pressure steady, needle parked in the green. Lock 1 stays open.'); return; }
  S.dialPos = (S.dialPos + 1) % 8; SFX.ratchet(); S.shake = Math.max(S.shake, 2);
  if (S.dialPos === DIAL_TARGET) {
    S.locks.dial = true; S.flags.powered = true; markProgress(); SFX.unlock();
    say('CLUNK. Lock 1 (DIAL) opens — and the keypad across the room wakes up.', 4.5);
  } else {
    const away = (DIAL_TARGET - S.dialPos + 8) % 8;
    say('The needle clicks to ' + S.dialPos + '. ' + (away <= 3 ? 'Closer…' : 'The green zone is further round.'), 2.2);
  }
  updateObjective();
}
function pressKeypadDigit(d) {
  if (S.mode !== 'keypad') return;
  if (d === 'C') { S.codeEntry = ''; SFX.beep(false); return; }
  if (d === 'OK') return submitCode();
  if (S.codeEntry.length < 4) { S.codeEntry += d; SFX.beep(true); }
  if (S.codeEntry.length === 4) submitCode();
}
function submitCode() {
  if (S.codeEntry === CODE) {
    S.locks.keypad = true; S.mode = 'play'; markProgress(); SFX.unlock();
    say('7-3-9-1. Lock 2 (KEYPAD) springs open. One lock left — the one that needs two of you.', 4.5);
  } else {
    S.codeFlash = 0.5; S.codeEntry = ''; SFX.beep(false); S.shake = Math.max(S.shake, 3);
    say('Rejected. The coloured dots wait: red, gold, cyan, violet — like the shelf.', 3);
  }
  updateObjective();
}
// Twin plates: you and/or your shadows, both held at once.
function updatePlates(dt) {
  const bodies = [{ x: S.player.x, y: S.player.y }];
  for (const sh of S.shadows) { const p = shadowPos(sh, S.time); if (p) bodies.push(p); }
  const was = S.plateLit.slice();
  S.plateLit = PLATES.map(pl => bodies.some(b => dist(b.x, b.y, pl.x, pl.y) < 58));
  S.plateLit.forEach((lit, i) => { if (lit && !was[i]) SFX.plate(); });
  if (S.locks.plates) return;
  if (S.plateLit[0] && S.plateLit[1]) {
    S.plateHold += dt;
    if (S.plateHold >= PLATE_HOLD_SECONDS) {
      S.locks.plates = true; markProgress(); SFX.unlock(); S.shake = Math.max(S.shake, 5);
      say(locksOpen() === 3 ? 'BOTH PLATES. The final bolt slides — the door is open. GO.'
                            : 'Both plates held — Lock 3 opens. The other locks still hold the door.', 4.5);
      updateObjective();
    }
  } else S.plateHold = Math.max(0, S.plateHold - dt * 2);
}
