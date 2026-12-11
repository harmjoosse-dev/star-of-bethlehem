let actx = null;
let master = null;
let musicGain = null;
let musicTimer = null;
let musicStep = 0;
let musicOn = true;

export function initAudio() {
  if (!actx) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        actx = new AC();
        master = actx.createGain();
        master.gain.value = 0.5;
        musicGain = actx.createGain();
        musicGain.gain.value = 0.5;
        const filter = actx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 2600;
        filter.Q.value = 0.4;
        master.connect(filter);
        musicGain.connect(master);
        filter.connect(actx.destination);
      }
    } catch (e) { }
  }
  if (actx && actx.state === "suspended") actx.resume();
  if (musicOn) startMusic();
}

function tone(freq, dur, type, vol, when, glideTo, bus) {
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
  gain.connect(bus || master);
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

// Original bell melody (sine + harmonic), 0 = rest. One step every 0.42s.
const MELODY = [76, 0, 79, 0, 81, 79, 76, 0, 74, 76, 72, 0, 74, 0, 67, 0, 76, 0, 79, 0, 84, 81, 79, 0, 76, 74, 72, 0, 74, 0, 72, 0];
const STEP_DUR = 0.42;

function midiHz(m) { return 440 * Math.pow(2, (m - 69) / 12); }

function startMusic() {
  if (!actx || musicTimer) return;
  musicTimer = setInterval(() => {
    if (!actx || document.hidden) return;
    const note = MELODY[musicStep % MELODY.length];
    musicStep++;
    if (note > 0) {
      const f = midiHz(note);
      tone(f, STEP_DUR * 1.9, "sine", 0.028, 0, 0, musicGain);
      tone(f * 2, STEP_DUR * 1.4, "sine", 0.012, 0, 0, musicGain);
    }
  }, STEP_DUR * 1000);
}

function stopMusic() {
  if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
}

let voiceOn = true;
let muted = false;

export function setVoice(on) { voiceOn = on; if (!on && window.speechSynthesis) window.speechSynthesis.cancel(); }
export function isVoiceOn() { return voiceOn; }
export function setMusic(on) {
  musicOn = on;
  if (on) { if (actx) startMusic(); } else stopMusic();
}
export function isMusicOn() { return musicOn; }
export function setMuted(m) {
  muted = m;
  if (master) master.gain.value = m ? 0 : 0.5;
  if (m) { stopMusic(); if (window.speechSynthesis) window.speechSynthesis.cancel(); }
  else if (musicOn && actx) startMusic();
}

function pickVoice(lang) {
  if (!window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  const want = (lang === "nl" ? "nl" : lang === "de" ? "de" : "en").toLowerCase();
  const match = (v) => v.lang && v.lang.toLowerCase().replace("_", "-").startsWith(want);
  return voices.find((v) => match(v) && /premium|enhanced|neural|siri|milena|anna|thomas|daniel/i.test(v.name))
      || voices.find((v) => match(v) && !v.default)
      || voices.find(match)
      || null;
}

export function speak(text, lang) {
  if (!voiceOn || muted || !window.speechSynthesis) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === "nl" ? "nl-NL" : lang === "de" ? "de-DE" : "en-US";
    const v = pickVoice(lang);
    if (v) u.voice = v;
    u.rate = 0.92;
    u.pitch = 1.05;
    u.volume = 0.9;
    if (actx && musicGain) musicGain.gain.setTargetAtTime(0.12, actx.currentTime, 0.15);
    u.onend = () => { if (actx && musicGain) musicGain.gain.setTargetAtTime(0.5, actx.currentTime, 0.2); };
    window.speechSynthesis.speak(u);
  } catch (e) { }
}

export function stopSpeaking() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  if (actx && musicGain) musicGain.gain.setTargetAtTime(0.5, actx.currentTime, 0.1);
}
