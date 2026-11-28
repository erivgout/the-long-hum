// All sound is synthesised live with Web Audio. No samples.
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.volume = 0.8;
    this.ready = false;
  }

  init() {
    if (this.ready) {
      this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    const ctx = new AC();
    this.ctx = ctx;

    this.master = ctx.createGain();
    this.master.gain.value = this.volume;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.ratio.value = 5;
    this.master.connect(comp).connect(ctx.destination);

    // Long, dull reverb: the sound of too many connected rooms.
    this.reverb = ctx.createConvolver();
    this.reverb.buffer = this.impulse(3.2, 2.6);
    this.reverbSend = ctx.createGain();
    this.reverbSend.gain.value = 0.55;
    const damp = ctx.createBiquadFilter();
    damp.type = 'lowpass';
    damp.frequency.value = 2400;
    this.reverbSend.connect(this.reverb).connect(damp).connect(this.master);

    this.noiseBuffer = this.makeNoise(3, false);
    this.brownBuffer = this.makeNoise(4, true);

    this.buildHum();
    this.buildDrone();
    this.buildStatic();
    this.ready = true;
    ctx.resume();
  }

  setVolume(v) {
    this.volume = v;
    if (this.master) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05);
  }

  suspend() {
    this.ctx?.suspend();
  }

  resume() {
    this.ctx?.resume();
  }

  impulse(seconds, decay) {
    const rate = this.ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const buf = this.ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** decay * (i < rate * 0.012 ? i / (rate * 0.012) : 1);
    }
    return buf;
  }

  makeNoise(seconds, brown) {
    const rate = this.ctx.sampleRate;
    const buf = this.ctx.createBuffer(1, rate * seconds, rate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < d.length; i++) {
      const w = Math.random() * 2 - 1;
      if (brown) {
        last = (last + 0.02 * w) / 1.02;
        d[i] = last * 3.2;
      } else d[i] = w;
    }
    return buf;
  }

  loopNoise(buffer) {
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.start(0, Math.random() * buffer.duration);
    return src;
  }

  gain(value, dest) {
    const g = this.ctx.createGain();
    g.gain.value = value;
    if (dest) g.connect(dest);
    return g;
  }

  filter(type, freq, q, dest) {
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    if (dest) f.connect(dest);
    return f;
  }

  osc(type, freq, dest) {
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    o.connect(dest);
    o.start();
    return o;
  }

  // The fluorescent hum: mains harmonics, ballast buzz and ventilation air.
  buildHum() {
    this.humGain = this.gain(0, this.master);
    const tone = this.gain(1, this.humGain);
    for (const [freq, amp, type] of [[60, 0.05, 'sine'], [120, 0.06, 'sine'], [180, 0.012, 'triangle'], [240, 0.016, 'sine'], [360.4, 0.007, 'sine']]) {
      this.osc(type, freq, this.gain(amp, tone));
    }
    this.buzzGain = this.gain(0.012, this.humGain);
    const bp = this.filter('bandpass', 2900, 1.2, this.buzzGain);
    const am = this.gain(0.6, bp);
    const lfo = this.gain(0.6);
    lfo.connect(am.gain);
    this.osc('square', 120, lfo);
    const saw = this.gain(0.16, bp);
    this.osc('sawtooth', 120, saw);
    this.loopNoise(this.noiseBuffer).connect(am);

    this.airGain = this.gain(0.1, this.master);
    this.loopNoise(this.brownBuffer).connect(this.filter('lowpass', 340, 0.5, this.airGain));
  }

  // Slowly beating low cluster that swells with dread.
  buildDrone() {
    this.droneGain = this.gain(0, this.master);
    const lp = this.filter('lowpass', 420, 2, this.droneGain);
    this.droneFilter = lp;
    this.droneGain.connect(this.reverbSend);
    for (const [freq, amp] of [[41.2, 0.5], [43.65, 0.35], [61.7, 0.22], [87.9, 0.1], [92.5, 0.07]]) {
      const g = this.gain(amp, lp);
      this.osc('sawtooth', freq, g);
      const lfoAmp = this.gain(amp * 0.7);
      lfoAmp.connect(g.gain);
      this.osc('sine', 0.03 + Math.random() * 0.11, lfoAmp);
    }
  }

  buildStatic() {
    this.staticGain = this.gain(0, this.master);
    this.loopNoise(this.noiseBuffer).connect(this.filter('bandpass', 1800, 0.7, this.staticGain));
  }

  // humLevel 0..1, tension 0..1
  ambience({ hum, tension, scanStatic = 0 }, instant = false) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const k = instant ? 0.015 : 0.25;
    this.humGain.gain.setTargetAtTime(hum * 0.75, t, k);
    this.airGain.gain.setTargetAtTime(0.025 + hum * 0.075, t, k);
    this.droneGain.gain.setTargetAtTime(tension * tension * 0.2, t, 1.8);
    this.droneFilter.frequency.setTargetAtTime(180 + tension * 620, t, 2);
    this.staticGain.gain.setTargetAtTime(scanStatic * 0.035, t, 0.05);
  }

  listener(pos, fwd) {
    if (!this.ready) return;
    const l = this.ctx.listener;
    if (l.positionX) {
      const t = this.ctx.currentTime;
      l.positionX.setTargetAtTime(pos.x, t, 0.02);
      l.positionY.setTargetAtTime(pos.y, t, 0.02);
      l.positionZ.setTargetAtTime(pos.z, t, 0.02);
      l.forwardX.setTargetAtTime(fwd.x, t, 0.02);
      l.forwardY.setTargetAtTime(fwd.y, t, 0.02);
      l.forwardZ.setTargetAtTime(fwd.z, t, 0.02);
      l.upY.value = 1;
    } else {
      l.setPosition(pos.x, pos.y, pos.z);
      l.setOrientation(fwd.x, fwd.y, fwd.z, 0, 1, 0);
    }
  }

  // Destination for a one-shot: positional when `at` is given.
  output(at, { wet = 0.35, gain = 1 } = {}) {
    const g = this.gain(gain);
    if (at) {
      const p = this.ctx.createPanner();
      p.panningModel = 'HRTF';
      p.distanceModel = 'inverse';
      p.refDistance = 2.2;
      p.rolloffFactor = 1.1;
      p.positionX.value = at.x;
      p.positionY.value = at.y ?? 1.4;
      p.positionZ.value = at.z;
      g.connect(p);
      p.connect(this.master);
      p.connect(this.gain(wet, this.reverbSend));
      g.panner = p;
    } else {
      g.connect(this.master);
      g.connect(this.gain(wet, this.reverbSend));
    }
    return g;
  }

  burst(dest, { t = 0, dur = 0.1, type = 'lowpass', freq = 800, q = 0.7, amp = 0.5, attack = 0.004, sweep = 0, brown = false }) {
    const start = this.ctx.currentTime + t;
    const src = this.ctx.createBufferSource();
    src.buffer = brown ? this.brownBuffer : this.noiseBuffer;
    const f = this.filter(type, freq, q);
    if (sweep) f.frequency.exponentialRampToValueAtTime(Math.max(40, sweep), start + dur);
    const g = this.gain(0, dest);
    g.gain.setValueAtTime(0, start);
    g.gain.linearRampToValueAtTime(amp, start + attack);
    g.gain.exponentialRampToValueAtTime(0.0008, start + dur);
    src.connect(f).connect(g);
    src.start(start, Math.random() * (src.buffer.duration - dur - 0.1));
    src.stop(start + dur + 0.05);
  }

  tone(dest, { t = 0, dur = 0.3, freq = 440, to = 0, type = 'sine', amp = 0.3, attack = 0.005 }) {
    const start = this.ctx.currentTime + t;
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, start);
    if (to) o.frequency.exponentialRampToValueAtTime(to, start + dur);
    const g = this.gain(0, dest);
    g.gain.setValueAtTime(0, start);
    g.gain.linearRampToValueAtTime(amp, start + attack);
    g.gain.exponentialRampToValueAtTime(0.0008, start + dur);
    o.connect(g);
    o.start(start);
    o.stop(start + dur + 0.05);
  }

  footstep(surface, intensity = 1, at = null) {
    if (!this.ready) return;
    const out = this.output(at, { wet: at ? 0.6 : 0.14, gain: intensity });
    const v = 0.85 + Math.random() * 0.3;
    if (surface === 'carpet') {
      this.burst(out, { dur: 0.13, freq: 520 * v, amp: 0.3, attack: 0.012 });
      this.burst(out, { t: 0.015, dur: 0.08, type: 'bandpass', freq: 1700 * v, amp: 0.045 });
    } else if (surface === 'wet') {
      this.burst(out, { dur: 0.12, freq: 600 * v, amp: 0.25, attack: 0.01 });
      this.burst(out, { t: 0.03, dur: 0.17, type: 'bandpass', freq: 2300 * v, q: 2, amp: 0.14, sweep: 900 });
    } else if (surface === 'water') {
      this.burst(out, { dur: 0.36, type: 'bandpass', freq: 1100 * v, q: 0.8, amp: 0.3, attack: 0.03, sweep: 420 });
      this.burst(out, { t: 0.08, dur: 0.25, type: 'highpass', freq: 2600 * v, amp: 0.07 });
    } else {
      this.burst(out, { dur: 0.07, freq: 1400 * v, amp: 0.34 });
      this.tone(out, { dur: 0.07, freq: 130 * v, to: 60, amp: 0.14 });
    }
  }

  thud(at, amp = 1) {
    if (!this.ready) return;
    const out = this.output(at, { wet: 0.9, gain: amp });
    this.tone(out, { dur: 0.7, freq: 82, to: 31, amp: 0.8 });
    this.burst(out, { dur: 0.45, freq: 240, amp: 0.8, brown: true });
  }

  knock(at, count = 3) {
    if (!this.ready) return;
    const out = this.output(at, { wet: 0.4, gain: 1.3 });
    for (let i = 0; i < count; i++) {
      const t = i * 0.36 + Math.random() * 0.04;
      this.tone(out, { t, dur: 0.14, freq: 190, to: 95, amp: 0.55 });
      this.burst(out, { t, dur: 0.05, type: 'bandpass', freq: 750, q: 3, amp: 0.5 });
    }
  }

  clank(at) {
    if (!this.ready) return;
    const out = this.output(at, { wet: 1 });
    for (const f of [311, 467, 713, 1093]) this.tone(out, { dur: 1.1 + Math.random(), freq: f * (0.97 + Math.random() * 0.06), amp: 0.09 });
    this.burst(out, { dur: 0.1, type: 'highpass', freq: 1500, amp: 0.2 });
  }

  creak(at) {
    if (!this.ready) return;
    const out = this.output(at, { wet: 0.7 });
    this.tone(out, { dur: 1.4, freq: 148, to: 96, type: 'sawtooth', amp: 0.04, attack: 0.3 });
    this.burst(out, { dur: 1.3, type: 'bandpass', freq: 520, q: 14, amp: 0.5, attack: 0.35, sweep: 270 });
  }

  scrape(at) {
    if (!this.ready) return;
    const out = this.output(at, { wet: 0.8, gain: 1.2 });
    this.burst(out, { dur: 1.1, type: 'bandpass', freq: 340, q: 5, amp: 0.6, attack: 0.12, sweep: 610 });
    this.burst(out, { dur: 0.9, type: 'bandpass', freq: 1450, q: 9, amp: 0.16, attack: 0.2, sweep: 1100 });
  }

  // A steel tape being drawn out: an accelerating ratchet.
  tapeOut(at, duration = 1.2) {
    if (!this.ready) return;
    const out = this.output(at, { wet: 0.5, gain: 1.4 });
    let t = 0;
    let gap = 0.1;
    while (t < duration) {
      this.burst(out, { t, dur: 0.022, type: 'bandpass', freq: 3400 + Math.random() * 500, q: 6, amp: 0.55, attack: 0.001 });
      t += gap;
      gap = Math.max(0.024, gap * 0.93);
    }
    this.burst(out, { dur: duration, type: 'bandpass', freq: 1900, q: 3, amp: 0.09, attack: duration * 0.6, sweep: 3200 });
  }

  // ...and snapping home.
  tapeSnap(at) {
    if (!this.ready) return;
    const out = this.output(at, { wet: 0.6, gain: 1.5 });
    this.burst(out, { dur: 0.42, type: 'bandpass', freq: 900, q: 1.5, amp: 0.35, attack: 0.34, sweep: 5200 });
    this.burst(out, { t: 0.42, dur: 0.09, type: 'highpass', freq: 1800, amp: 0.8, attack: 0.001 });
    for (const f of [2093, 3322, 4850]) this.tone(out, { t: 0.42, dur: 0.5, freq: f, amp: 0.07 });
  }

  whisper(at, syllables = 7) {
    if (!this.ready) return;
    const out = this.output(at, { wet: 0.3, gain: 1.1 });
    let t = 0;
    for (let i = 0; i < syllables; i++) {
      const dur = 0.09 + Math.random() * 0.18;
      const f1 = 600 + Math.random() * 900;
      this.burst(out, { t, dur, type: 'bandpass', freq: f1, q: 7, amp: 0.38, attack: dur * 0.35 });
      this.burst(out, { t, dur: dur * 0.8, type: 'bandpass', freq: f1 * 2.6, q: 9, amp: 0.22, attack: dur * 0.4 });
      if (Math.random() < 0.4) this.burst(out, { t: t + dur * 0.8, dur: 0.07, type: 'highpass', freq: 5200, amp: 0.09 });
      t += dur * 0.95 + (Math.random() < 0.18 ? 0.25 : 0);
    }
  }

  breath(at, amp = 1, out_ = false) {
    if (!this.ready) return;
    const out = this.output(at, { wet: 0.1, gain: amp });
    this.burst(out, { dur: out_ ? 0.9 : 0.65, type: 'bandpass', freq: out_ ? 520 : 940, q: 1.4, amp: 0.2, attack: out_ ? 0.2 : 0.35 });
  }

  heartbeat(strength) {
    if (!this.ready) return;
    const out = this.output(null, { wet: 0, gain: strength });
    this.tone(out, { dur: 0.16, freq: 62, to: 36, amp: 0.65 });
    this.tone(out, { t: 0.21, dur: 0.14, freq: 52, to: 32, amp: 0.45 });
  }

  // A mechanical bell. Returns the panner so a caller can move it.
  ring(at) {
    if (!this.ready) return;
    const out = this.output(at, { wet: 0.7, gain: 1.7 });
    for (let t = 0; t < 1.6; t += 0.048) {
      if (t > 0.7 && t < 0.9) continue;
      this.tone(out, { t, dur: 0.12, freq: 1319, amp: 0.1, attack: 0.002 });
      this.tone(out, { t: t + 0.012, dur: 0.1, freq: 1661, amp: 0.07, attack: 0.002 });
    }
  }

  click(freq = 2200, amp = 0.25, at = null) {
    if (!this.ready) return;
    this.burst(this.output(at, { wet: 0.05 }), { dur: 0.025, type: 'bandpass', freq, q: 4, amp, attack: 0.001 });
  }

  beep(freq, amp = 0.05, dur = 0.05) {
    if (!this.ready) return;
    this.tone(this.output(null, { wet: 0.05 }), { dur, freq, amp, type: 'square' });
  }

  paper() {
    if (!this.ready) return;
    const out = this.output(null, { wet: 0.1 });
    for (let i = 0; i < 4; i++) this.burst(out, { t: i * 0.06, dur: 0.12, type: 'highpass', freq: 2800 + Math.random() * 2000, amp: 0.09, attack: 0.02 });
  }

  tapeHiss(duration) {
    if (!this.ready) return () => {};
    const g = this.gain(0, this.master);
    g.gain.setTargetAtTime(0.02, this.ctx.currentTime, 0.05);
    const src = this.loopNoise(this.noiseBuffer);
    src.connect(this.filter('highpass', 3200, 0.5, g));
    let done = false;
    const stop = () => {
      if (done) return;
      done = true;
      g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
      src.stop(this.ctx.currentTime + 0.4);
      this.click(900, 0.5);
    };
    this.click(1100, 0.5);
    if (duration) setTimeout(stop, duration * 1000);
    return stop;
  }

  locker(open) {
    if (!this.ready) return;
    const out = this.output(null, { wet: 0.4 });
    this.burst(out, { dur: 0.22, type: 'bandpass', freq: open ? 520 : 380, q: 3, amp: 0.7 });
    for (const f of [187, 421, 689]) this.tone(out, { t: 0.02, dur: 0.35, freq: f, amp: 0.08 });
  }

  drink() {
    if (!this.ready) return;
    const out = this.output(null, { wet: 0.05 });
    for (let i = 0; i < 4; i++) this.tone(out, { t: i * 0.28, dur: 0.14, freq: 210, to: 420, amp: 0.16, attack: 0.04 });
  }

  chalk() {
    if (!this.ready) return;
    const out = this.output(null, { wet: 0.2 });
    for (let i = 0; i < 2; i++) this.burst(out, { t: i * 0.17, dur: 0.15, type: 'bandpass', freq: 3600 + i * 500, q: 2.5, amp: 0.2, attack: 0.03 });
  }

  stinger(amp = 1) {
    if (!this.ready) return;
    const out = this.output(null, { wet: 0.8, gain: amp });
    for (const f of [233, 247, 349, 370, 494]) this.tone(out, { dur: 2.2, freq: f, to: f * 0.94, type: 'sawtooth', amp: 0.045, attack: 0.04 });
    this.thud(null, amp * 0.7);
  }

  swell() {
    if (!this.ready) return;
    const out = this.output(null, { wet: 0.9, gain: 0.8 });
    for (const f of [110, 116.5, 164.8, 220.7]) this.tone(out, { dur: 5.5, freq: f, to: f * 1.015, type: 'triangle', amp: 0.07, attack: 3.4 });
  }
}
