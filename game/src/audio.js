// Synthesised WebAudio sounds: door slam, ticks, clunks, chimes. No audio files.
'use strict';
let audioCtx = null;
function ensureAudio() {
  if (!audioCtx) { try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { audioCtx = null; } }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
}
function tone(freq, dur, type, gain, slideTo) {
  if (!audioCtx) return;
  const t = audioCtx.currentTime, o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(gain || 0.08, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(audioCtx.destination); o.start(t); o.stop(t + dur + 0.02);
}
function noiseBurst(dur, gain, lowpass) {
  if (!audioCtx) return;
  const t = audioCtx.currentTime, n = Math.floor(audioCtx.sampleRate * dur);
  const buf = audioCtx.createBuffer(1, n, audioCtx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const src = audioCtx.createBufferSource(); src.buffer = buf;
  const f = audioCtx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lowpass || 400;
  const g = audioCtx.createGain(); g.gain.value = gain || 0.2;
  src.connect(f).connect(g).connect(audioCtx.destination); src.start(t);
}
const SFX = {
  slam()  { noiseBurst(0.35, 0.5, 220); tone(58, 0.4, 'sine', 0.35, 34); },
  tick()  { tone(1250, 0.04, 'square', 0.025); },
  pickup(){ tone(880, 0.12, 'sine', 0.09); setTimeout(() => tone(1318, 0.16, 'sine', 0.09), 80); },
  clunk() { noiseBurst(0.14, 0.3, 500); tone(120, 0.18, 'triangle', 0.16, 70); },
  ratchet(){ noiseBurst(0.06, 0.16, 2400); tone(340, 0.07, 'square', 0.05); },
  beep(ok){ tone(ok ? 1175 : 196, ok ? 0.14 : 0.22, 'square', 0.06); },
  unlock(){ tone(523, 0.14, 'triangle', 0.12); setTimeout(() => tone(784, 0.14, 'triangle', 0.12), 110);
            setTimeout(() => { tone(1046, 0.3, 'triangle', 0.14); SFX.clunk(); }, 220); },
  loop()  { tone(1568, 0.5, 'sine', 0.07, 392); noiseBurst(0.4, 0.08, 3000); },
  plate() { tone(392, 0.16, 'triangle', 0.1); },
  win()   { [523, 659, 784, 1046, 1318].forEach((f, i) => setTimeout(() => tone(f, 0.42, 'triangle', 0.13), i * 140)); },
  shard() { tone(1568, 0.2, 'sine', 0.08); setTimeout(() => tone(2093, 0.3, 'sine', 0.08), 90); },
};
