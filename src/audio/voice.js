// Reads tape and phone lines aloud with the system's offline voice, if it has one.
// Timing runs on the game clock, so pausing the game pauses the tape.
export class Voice {
  constructor(settings) {
    this.settings = settings;
    this.queue = null;
  }

  get active() {
    return !!this.queue;
  }

  pickVoice() {
    const voices = window.speechSynthesis?.getVoices() ?? [];
    const english = voices.filter((v) => v.lang.startsWith('en') && v.localService);
    return english.find((v) => /david|mark|zira|george|hazel/i.test(v.name)) ?? english[0] ?? null;
  }

  play(lines, { onLine, onDone, rate = 0.86, pitch = 0.82 } = {}) {
    this.stop();
    this.queue = { lines, i: -1, wait: 0.9, limit: 0, speaking: false, onLine, onDone, rate, pitch };
  }

  next() {
    const q = this.queue;
    q.i++;
    if (q.i >= q.lines.length) {
      this.queue = null;
      q.onDone?.();
      return;
    }
    const line = q.lines[q.i];
    q.onLine?.(line, q.i);
    const estimate = 1.5 + line.length * 0.062;
    const voice = this.settings.voices && this.settings.volume > 0 ? this.pickVoice() : null;
    if (voice && !/^\W+$/.test(line)) {
      const u = new SpeechSynthesisUtterance(line);
      u.voice = voice;
      u.rate = q.rate;
      u.pitch = q.pitch;
      u.volume = Math.min(1, this.settings.volume * 0.85);
      q.speaking = true;
      q.limit = estimate * 2.4;
      q.utterance = u;
      u.onend = u.onerror = () => {
        if (this.queue === q && q.utterance === u) {
          q.speaking = false;
          q.wait = 0.75;
        }
      };
      speechSynthesis.speak(u);
    } else {
      q.speaking = false;
      q.wait = estimate;
    }
  }

  update(dt) {
    const q = this.queue;
    if (!q) return;
    if (q.speaking) {
      q.limit -= dt;
      if (q.limit <= 0) {
        speechSynthesis.cancel();
        q.speaking = false;
        q.wait = 0.3;
      }
      return;
    }
    q.wait -= dt;
    if (q.wait <= 0) this.next();
  }

  pause() {
    window.speechSynthesis?.pause();
  }

  resume() {
    window.speechSynthesis?.resume();
  }

  stop() {
    this.queue = null;
    window.speechSynthesis?.cancel();
    window.speechSynthesis?.resume();
  }
}
