// Speaking: plays the app's pre-recorded voice clips (made with Piper by
// tools/make_voices.py) and falls back to the device's built-in voices.

const synth = window.speechSynthesis;
let voices = [];

// Device voices known to sound natural, tried first.
const PREFERRED = /(natural|neural|premium|enhanced|google|samantha|paulina|m[oó]nica|jorge|sabina|dalia|aria|jenny)/i;

function loadVoices() {
  if (!synth) return;
  voices = synth.getVoices();
}
if (synth) {
  loadVoices();
  synth.addEventListener?.('voiceschanged', loadVoices);
}

export const ttsSupported = !!synth;

// ---------------------------------------------------------------- clips

let clips = { voices: {}, clips: {} };
export const clipsReady = fetch('audio/manifest.json')
  .then(r => (r.ok ? r.json() : null))
  .then(m => { if (m) clips = m; })
  .catch(() => {});

/** Name of the recorded voice for a language, or null if there are no clips. */
export function clipVoiceName(code) {
  return Object.keys(clips.clips[code] || {}).length ? clips.voices[code] : null;
}

// Clips are loaded with fetch() and played from memory: iPad Safari can't
// play audio straight from the offline cache, but a fetched copy works.
const clipCache = new Map();
function clipUrl(path) {
  if (!clipCache.has(path)) {
    clipCache.set(path, fetch(path)
      .then(r => (r.ok ? r.blob() : Promise.reject()))
      .then(b => URL.createObjectURL(b))
      .catch(() => { clipCache.delete(path); return null; }));
  }
  return clipCache.get(path);
}

// One shared <audio> element. iPad Safari only lets a page play sound
// from an element that was first started by a tap, so it is "unlocked"
// on the first touch and reused for everything afterwards.
const player = new Audio();
player.preload = 'auto';
const SILENCE = 'audio/silence.mp3';
let unlocked = false;
let silenceUrl = null;
clipUrl(SILENCE).then(u => { silenceUrl = u; });
function unlock() {
  if (unlocked) return;
  unlocked = true;
  player.src = silenceUrl || SILENCE;
  player.play().catch(() => { unlocked = false; });
}
['pointerdown', 'touchend', 'keydown'].forEach(ev =>
  document.addEventListener(ev, unlock, { capture: true, passive: true }));

let stopCurrent = null;

/** Play an audio URL (clip or recording); resolves when it ends. */
export function playUrl(url, rate = 1) {
  return new Promise(resolve => {
    stopSpeaking();
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      player.onended = player.onerror = null;
      if (stopCurrent === finish) stopCurrent = null;
      resolve();
    };
    stopCurrent = finish;
    player.onended = finish;
    player.onerror = finish;
    player.src = url;
    player.preservesPitch = true;
    player.playbackRate = rate;
    player.play().then(() => { unlocked = true; player.playbackRate = rate; }).catch(finish);
  });
}

// ---------------------------------------------------------------- device voices

/** All device voices for a language config, best first. */
export function voicesFor(lang) {
  loadVoices();
  const prefix = lang.code; // 'en' or 'es'
  const list = voices.filter(v => v.lang.replace('_', '-').toLowerCase().startsWith(prefix));
  const rank = v => {
    const idx = lang.voiceLangs.findIndex(l => v.lang.replace('_', '-').toLowerCase() === l.toLowerCase());
    return (idx === -1 ? 50 : idx * 5) + (PREFERRED.test(v.name) ? 0 : 3) + (v.localService ? 0 : 1);
  };
  return list.sort((a, b) => rank(a) - rank(b));
}

function pickVoice(lang, preferredName) {
  const list = voicesFor(lang);
  return list.find(v => v.name === preferredName) || list[0] || null;
}

function speakDevice(text, lang, voiceName, rate) {
  return new Promise(resolve => {
    if (!synth) return resolve();
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const voice = pickVoice(lang, voiceName);
    if (voice) u.voice = voice;
    u.lang = voice?.lang || lang.voiceLangs[0];
    u.rate = rate;
    u.pitch = 1.1;
    let done = false;
    const finish = () => { if (!done) { done = true; clearTimeout(t); resolve(); } };
    const t = setTimeout(finish, 1500 + text.length * 160 / rate);
    u.onend = finish;
    u.onerror = finish;
    stopCurrent = finish;
    synth.speak(u);
  });
}

// ---------------------------------------------------------------- speak

/**
 * Say something. voiceName '' means "the app's recorded voice" (with the
 * device voice as fallback); any other value picks that device voice.
 * rate: 0.8 is the normal speed for clips (they are recorded slowly).
 */
export async function speak(text, { lang, voiceName = '', rate = 0.8 } = {}) {
  await clipsReady;
  const path = !voiceName && clips.clips[lang.code]?.[text];
  const url = path && await clipUrl(path);
  if (url) return playUrl(url, rate / 0.8);
  return speakDevice(text, lang, voiceName, rate);
}

export function stopSpeaking() {
  synth?.cancel();
  if (!player.paused) player.pause();
  const s = stopCurrent;
  stopCurrent = null;
  s?.();
}
