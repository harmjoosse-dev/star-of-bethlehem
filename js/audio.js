let actx = null;
let master = null;
export function initAudio() {
  if (actx) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        actx = new AC();
        master = actx.createGain();
        master.gain.value = 0.5;
        const filter = actx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 2600;
        filter.Q.value = 0.4;
        master.connect(filter);
        filter.connect(actx.destination);
      }
    } catch (e) { }
  }
  if (actx && actx.state === "suspended") actx.resume();
}

function tone(freq, dur, type, vol, when, glideTo) {
  if (!actx) return;
  const t = actx.currentTime + (when || 0);
  const osc = actx.createOscillator();
  const gain = actx.createGain();
  osc.type = type || "sine";
  osc.frequency.setValueAtTime(freq, t);
  if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, t + dur);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.linearRampToValueAtTime(vol || 0.04, t + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain);
  gain.connect(master);
  osc.start(t);
  osc.stop(t + dur + 0.1);
}

export const sfx = {
  tap() { tone(520, 0.12, "sine", 0.05, 0, 480); },
  chime() { tone(784, 0.5, "sine", 0.05); tone(1175, 0.7, "sine", 0.035, 0.1); },
  star() { tone(1319, 0.35, "sine", 0.05, 0, 1568); tone(1976, 0.4, "sine", 0.03, 0.07); },
  success() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.5, "sine", 0.05, i * 0.13)); },
  fail() { tone(233, 0.45, "sine", 0.04, 0, 196); tone(196, 0.6, "sine", 0.03, 0.18, 165); },
  sheep() { tone(440, 0.14, "triangle", 0.04, 0, 415); tone(392, 0.16, "triangle", 0.035, 0.1, 370); },
  fanfare() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, 0.45, "triangle", 0.06, i * 0.16)); tone(1568, 0.9, "sine", 0.05, 1.1); }
};

let voiceOn = true;
let muted = false;

export function setVoice(on) { voiceOn = on; if (!on && window.speechSynthesis) window.speechSynthesis.cancel(); }
export function isVoiceOn() { return voiceOn; }
export function setMuted(m) {
  muted = m;
  if (master) master.gain.value = m ? 0 : 0.5;
  if (m && window.speechSynthesis) window.speechSynthesis.cancel();
}

export function speak(text, lang) {
  if (!voiceOn || muted || !window.speechSynthesis) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === "nl" ? "nl-NL" : lang === "de" ? "de-DE" : "en-US";
    u.rate = 0.92;
    u.pitch = 1.05;
    u.volume = 0.9;
    window.speechSynthesis.speak(u);
  } catch (e) { }
}

export function stopSpeaking() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
}
