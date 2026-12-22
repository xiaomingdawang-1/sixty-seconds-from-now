# SIXTY SECONDS FROM NOW

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/xiaomingdawang-1/sixty-seconds-from-now/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/xiaomingdawang-1/sixty-seconds-from-now/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)

Entered in [Make the best escape room game](https://make.fun/bounty/best-escape-room-game-20261221-1600) on make.fun.

A time-loop escape room. The first second: the exit door cracks open and
**another you** squeezes out, the door slams, and the screen tells you why —
**"THAT'S YOU. SIXTY SECONDS FROM NOW."**

You are locked in one room with three locks on the door. Every 60 seconds
the loop resets — but the room remembers everything you changed, and your
previous loop replays beside you as a shadow. The final lock needs two
people standing on two plates at once. It has two of you.

## The three locks (they chain)

1. **DIAL** — a brass key glints under the rug; it opens the desk drawer
   (crank handle + a note from yourself). Fit the crank, turn the pressure
   dial's needle into the green zone. That also powers the keypad.
2. **KEYPAD** — the code is hidden in plain sight: four coloured book
   spines on the shelf carry digits, and the note gives the colour order
   (red, gold, cyan, violet).
3. **TWIN PLATES** — stand on one plate, press **R** to loop, and your
   shadow holds it for you while you take the other. Both held: the bolt
   slides and the door opens.

Optional: three memory shards are hidden around the room. Finish with an
S–D grade from loops used, time, hints and shards. A hint button lights up
only once you have stalled.

## Play

Open `game/index.html` in a desktop browser (fully offline, no network),
or serve the repo with `node serve.ts` and open http://localhost:8080.

- Click — walk there / use what's clicked (labels on hover)
- WASD / arrows — move · **E** — use nearest thing
- **R** — end the loop now (your shadow replays it) · **H** — hint
- Keypad: click digits or type them, Esc to step back

## Build notes

Hand-written Canvas in small single-job files (`game/src/config.js`,
`audio.js`, `state.js`, `puzzles.js`, `render.js`, `input.js`, `main.js`),
no libraries, no external assets; all art is vector shapes, all sound is
WebAudio synthesis. Shadows replay positions recorded every 0.1 s and hold
their final pose — that is how a shadow holds a plate.
Screenshot scenes are deterministic real renders: `?shot=hook|plates|keypad|escape`.

Built for the make.fun bounty "Make the best escape room game"
(`best-escape-room-game-20261221-1600`).
