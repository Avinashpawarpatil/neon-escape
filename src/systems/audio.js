// Original synthesized sound: no audio files needed.
let ctx, out, noise, timer, step = 0, muted = false;

function play(source, t, dur, vol) {
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, t);
  gain.gain.linearRampToValueAtTime(vol, t + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
  source.connect(gain).connect(out);
  source.start(t);
  source.stop(t + dur);
}
const ready = () => ctx && !muted && ctx.state === 'running';

function tone(freq, dur, type = 'square', vol = 0.08, end = freq, delay = 0) {
  if (!ready()) return;
  const t = ctx.currentTime + delay, osc = ctx.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  osc.frequency.exponentialRampToValueAtTime(end, t + dur);
  play(osc, t, dur, vol);
}

function hiss(dur, vol, from, to = from) {
  if (!ready()) return;
  const t = ctx.currentTime, src = ctx.createBufferSource(), filter = ctx.createBiquadFilter();
  src.buffer = noise;
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(from, t);
  filter.frequency.exponentialRampToValueAtTime(to, t + dur);
  src.connect(filter);
  play({ connect: n => filter.connect(n), start: a => src.start(a), stop: b => src.stop(b) }, t, dur, vol);
}

const notes = (list, gap, type, vol) => list.forEach((f, i) => tone(f, 0.2, type, vol, f, i * gap));

export const audio = {
  unlock() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!ctx) {
      ctx = new AC();
      out = ctx.createDynamicsCompressor();
      out.connect(ctx.destination);
      noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const data = noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended') ctx.resume();
  },
  coin() { notes([988, 1319, 1976], 0.05, 'square', 0.06); },
  crash() { hiss(0.7, 0.5, 1800, 80); tone(180, 0.7, 'sawtooth', 0.25, 30); },
  click() { tone(520, 0.08, 'triangle', 0.12, 780); },
  whoosh() { hiss(0.4, 0.2, 300, 3000); },
  level() { notes([523, 659, 784, 1047], 0.08, 'triangle', 0.1); },
  gameOver() { notes([392, 330, 262, 196], 0.16, 'triangle', 0.12); },
  startMusic() {
    this.stopMusic();
    const bass = [55, 55, 65.4, 55, 73.4, 55, 82.4, 65.4];
    const lead = [440, 523, 659, 523, 587, 659, 784, 659];
    timer = setInterval(() => {
      const bar = Math.floor(step / 8) % 4, i = step % 8;
      tone(bass[bar * 2] * 2, 0.18, 'sawtooth', 0.04);
      if (i % 4 === 0) tone(140, 0.14, 'sine', 0.22, 40);
      if (i % 2) hiss(0.05, 0.05, 7000);
      if (bar > 1) tone(lead[i], 0.14, 'triangle', 0.025);
      step++;
    }, 180);
  },
  stopMusic() { clearInterval(timer); },
  toggleMute() { muted = !muted; return muted; },
  get muted() { return muted; }
};
