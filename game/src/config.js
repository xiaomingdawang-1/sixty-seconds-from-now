// SIXTY SECONDS FROM NOW （60秒后的你） — room layout, puzzle constants, interactables.
'use strict';
const W = 1280, H = 720;
const LOOP_SECONDS = 60;
const CODE = '7391';                       // red, gold, cyan, violet books on the shelf
const CODE_COLOURS = ['#e5484d', '#f5b83d', '#35c4d8', '#9a6ee8'];
const DIAL_TARGET = 3;                     // of 8 positions: needle into the green zone
const PLATE_HOLD_SECONDS = 1.2;
const DOOR = { x: 582, y: 205, w: 136, h: 300 };
const PLATES = [{ x: 300, y: 606 }, { x: 982, y: 606 }];
const WALK = { x0: 70, x1: 1210, y0: 512, y1: 648 };
const BOOKS = [                            // the clue hidden in plain sight
  { digit: '7', colour: '#e5484d' }, { digit: '3', colour: '#f5b83d' },
  { digit: '9', colour: '#35c4d8' }, { digit: '1', colour: '#9a6ee8' },
];
// Clickable / walk-up spots. `near` is where you stand to use one.
const SPOTS = [
  { id: 'shelf',  x: 96,   y: 300, r: 74, near: { x: 150, y: 540 }, label: 'Bookshelf — four coloured spines' },
  { id: 'drawer', x: 272,  y: 448, r: 62, near: { x: 272, y: 540 }, label: 'Desk drawer' },
  { id: 'rug',    x: 492,  y: 612, r: 78, near: { x: 492, y: 606 }, label: 'Worn rug' },
  { id: 'window', x: 478,  y: 205, r: 82, near: { x: 478, y: 540 }, label: 'Rainy window' },
  { id: 'clock',  x: 650,  y: 138, r: 66, near: { x: 650, y: 540 }, label: 'The loop clock' },
  { id: 'door',   x: 650,  y: 355, r: 84, near: { x: 650, y: 545 }, label: 'Exit door — three locks' },
  { id: 'keypad', x: 768,  y: 352, r: 52, near: { x: 768, y: 545 }, label: 'Keypad lock' },
  { id: 'photo',  x: 852,  y: 205, r: 58, near: { x: 852, y: 540 }, label: 'Framed photograph' },
  { id: 'valve',  x: 990,  y: 330, r: 72, near: { x: 990, y: 545 }, label: 'Pressure dial & valve' },
  { id: 'plant',  x: 1162, y: 440, r: 58, near: { x: 1140, y: 560 }, label: 'Dusty plant' },
  { id: 'plateL', x: 300,  y: 606, r: 62, near: { x: 300, y: 606 }, label: 'Left pressure plate' },
  { id: 'plateR', x: 982,  y: 606, r: 62, near: { x: 982, y: 606 }, label: 'Right pressure plate' },
];
const ITEM_INFO = {
  key:   { name: 'Brass key',   icon: 'key' },
  crank: { name: 'Crank handle', icon: 'crank' },
  note:  { name: 'Torn note',   icon: 'note' },
  shard: { name: 'Memory shard', icon: 'shard' },
};
function spotById(id) { return SPOTS.find(s => s.id === id); }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function dist(ax, ay, bx, by) { return Math.hypot(ax - bx, ay - by); }
