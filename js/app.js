import { LANGS, CARD_COLORS } from './data.js';
import { speak, stopSpeaking, voicesFor, ttsSupported, clipVoiceName, clipsReady } from './speech.js';
import { startRecording, playBlob, recordingSupported } from './recorder.js';
import * as store from './store.js';

const $ = sel => document.querySelector(sel);
const $$ = sel => [...document.querySelectorAll(sel)];

const app = {
  lang: LANGS.en,   // current session language
  index: 0,         // current letter
  busy: false,      // true while a "your turn" round runs
  parentLang: 'en',
};

const REC_MS = 4000;

// ---------------------------------------------------------------- navigation

function show(screen) {
  stopSpeaking();
  $$('.screen').forEach(s => s.classList.toggle('active', s.id === `screen-${screen}`));
  if (screen === 'grid') renderGrid();
  if (screen === 'parent') renderParent();
}

$$('[data-go]').forEach(b => b.addEventListener('click', () => show(b.dataset.go)));

// ---------------------------------------------------------------- home

$$('.lang-btn').forEach(btn => btn.addEventListener('click', () => {
  app.lang = LANGS[btn.dataset.lang];
  document.documentElement.lang = app.lang.code;
  show('grid');
  say(app.lang.ui.start);
  // Warn the parent if this device has no voice for the chosen language.
  setTimeout(async () => {
    await clipsReady;
    if (clipVoiceName(app.lang.code)) return; // recorded voice available
    if (ttsSupported && !voicesFor(app.lang).length) {
      toast(`No ${app.lang.label} voice on this device, so words may sound wrong. See the parent area for how to add one.`, 7000);
    }
  }, 600);
}));

// Parent gate: press and hold the gear for 2 seconds.
(function parentGate() {
  const gate = $('.parent-gate');
  let timer;
  const cancel = () => { clearTimeout(timer); gate.classList.remove('holding'); };
  gate.addEventListener('pointerdown', e => {
    e.preventDefault();
    gate.classList.add('holding');
    timer = setTimeout(() => { cancel(); show('parent'); }, 2000);
  });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => gate.addEventListener(ev, cancel));
  gate.addEventListener('contextmenu', e => e.preventDefault());
})();

// ---------------------------------------------------------------- grid

function renderGrid() {
  $('#grid-title').innerHTML = `<img class="mini-flag" src="${app.lang.flag}" alt=""> ${app.lang.ui.start}`;
  const grid = $('#letter-grid');
  grid.innerHTML = '';
  app.lang.letters.forEach((item, i) => {
    const b = document.createElement('button');
    b.className = 'tile';
    b.style.setProperty('--tile', CARD_COLORS[i % CARD_COLORS.length]);
    b.textContent = item.letter;
    b.setAttribute('aria-label', item.letter);
    if (store.getProgress(app.lang.code, item.letter).mastered) {
      const star = document.createElement('span');
      star.className = 'tile-star';
      star.textContent = '⭐';
      b.appendChild(star);
    }
    b.addEventListener('click', () => openCard(i));
    grid.appendChild(b);
  });
}

// ---------------------------------------------------------------- card

/** The current letter together with the word picked for it. */
function current() {
  const l = app.lang.letters[app.index];
  return { ...l, ...l.words[app.wordIdx ?? 0] };
}

// Compare letters ignoring accents (Á = A) but keeping Ñ different from N.
const plain = s => s.normalize('NFD').replace(/[\u0301\u0308]/g, '').normalize('NFC').toLocaleLowerCase();

function wordWithHighlight(word, letter) {
  // Same length before/after because only combining accents are removed.
  const i = plain(word).indexOf(plain(letter));
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  if (i === -1) return esc(word);
  return `${esc(word.slice(0, i))}<span class="hl">${esc(word.slice(i, i + letter.length))}</span>${esc(word.slice(i + letter.length))}`;
}

function openCard(i) {
  show('card');
  renderCard(i);
  sayLetterIntro();
}

function renderCard(i) {
  const n = app.lang.letters.length;
  app.index = (i + n) % n;
  const l = app.lang.letters[app.index];
  app.wordIdx = store.nextWord(app.lang.code, l.letter, l.words.length);
  const item = current();
  const card = $('#card');
  card.style.setProperty('--card-color', CARD_COLORS[app.index % CARD_COLORS.length]);
  $('#card-letter').innerHTML = `${item.letter}<span class="lower">${item.letter.toLocaleLowerCase(app.lang.code)}</span>`;
  $('#card-emoji').textContent = item.emoji;
  $('#card-word').innerHTML = wordWithHighlight(item.word, item.letter);
  $('#card-stars').textContent = store.getProgress(app.lang.code, item.letter).mastered ? '⭐' : '';
  $('#mic-label').textContent = '';
  card.classList.remove('pop'); void card.offsetWidth; card.classList.add('pop');
}

function wiggle(el) {
  el.classList.remove('speaking'); void el.offsetWidth; el.classList.add('speaking');
}

function say(text) {
  const s = store.getSettings(app.lang.code);
  return speak(text, { lang: app.lang, voiceName: s.voiceName, rate: s.rate });
}

function sayLetterIntro() {
  const item = current();
  wiggle($('#card-letter'));
  return say(app.lang.ui.isFor(item.name, item.word));
}

function step(delta) {
  if (app.busy) return;
  renderCard(app.index + delta);
  sayLetterIntro();
}

$('.nav-btn.prev').addEventListener('click', () => step(-1));
$('.nav-btn.next').addEventListener('click', () => step(1));
$('#card-letter').addEventListener('click', () => { if (app.busy) return; wiggle($('#card-letter')); say(current().name); });
$('#card-picture').addEventListener('click', () => { if (app.busy) return; wiggle($('#card-emoji')); say(current().word); });
$('#btn-listen').addEventListener('click', () => { if (!app.busy) sayLetterIntro(); });
// Another word for the same letter
$('#btn-shuffle').addEventListener('click', () => { if (!app.busy) step(0); });

// Swipe left/right on the card
(function swipe() {
  let x0 = null;
  const stage = $('.card-stage');
  stage.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 70) step(dx < 0 ? 1 : -1);
  });
})();

// Arrow keys on the laptop
document.addEventListener('keydown', e => {
  if (!$('#screen-card').classList.contains('active')) return;
  if (e.key === 'ArrowRight') step(1);
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); yourTurn(); }
});

// ---------------------------------------------------------------- your turn

const micBtn = $('#btn-mic');
let activeRec = null;
let micWarned = false;

micBtn.addEventListener('click', () => {
  if (activeRec) { activeRec.stop(); return; } // tap again to finish early
  yourTurn();
});

async function yourTurn() {
  if (app.busy) return;
  app.busy = true;
  const item = current();
  const label = $('#mic-label');
  const lang = app.lang.code;

  try {
    // 1. Model the word, then she repeats it.
    label.textContent = app.lang.ui.tryIt;
    wiggle($('#card-emoji'));
    await say(item.word);
    await sleep(250);

    // 2. Record her (or, with no microphone, just give her time to say it).
    let blob = null;
    if (recordingSupported) {
      try {
        label.textContent = `👂 ${app.lang.ui.listening}`;
        micBtn.style.setProperty('--rec-ms', `${REC_MS}ms`);
        micBtn.classList.add('recording');
        activeRec = await startRecording({
          maxMs: REC_MS,
          onLevel: lvl => { micBtn.style.transform = `scale(${1 + lvl * 0.35})`; },
        });
        blob = await activeRec.done;
      } catch (err) {
        warnNoMic(err);
        await sleep(3000);
      }
    } else {
      warnNoMic();
      label.textContent = `👂 ${app.lang.ui.listening}`;
      await sleep(3000);
    }
    activeRec = null;
    micBtn.classList.remove('recording');
    micBtn.style.transform = '';
    label.textContent = '';

    store.recordTry(lang, item.letter, item.word);

    // 3. Let her hear herself.
    if (blob) {
      store.saveClip(lang, item.letter, blob);
      label.textContent = '🔁';
      await playBlob(blob);
      label.textContent = '';
    }

    // 4. Celebrate every try.
    await celebrate();
  } finally {
    activeRec = null;
    micBtn.classList.remove('recording');
    micBtn.style.transform = '';
    app.busy = false;
  }
}

function warnNoMic(err) {
  if (micWarned) return;
  micWarned = true;
  const insecure = !window.isSecureContext;
  const msg = insecure
    ? 'The microphone needs a secure (https) address. She can still practice: the app waits while she talks.'
    : err?.name === 'NotAllowedError'
      ? 'Microphone access was blocked. Allow it in the browser settings to hear her recordings.'
      : 'No microphone found. She can still practice: the app waits while she talks.';
  toast(msg, 6000);
}

// ---------------------------------------------------------------- celebration

const CONFETTI = ['⭐', '🌟', '✨', '🎉', '💖', '🎈', '🦄', '🌈'];

async function celebrate() {
  const ui = app.lang.ui;
  const text = ui.praise[Math.floor(Math.random() * ui.praise.length)];
  const overlay = $('#celebrate');
  overlay.querySelectorAll('.confetti').forEach(c => c.remove());
  const t = $('#celebrate-text');
  t.textContent = text;
  t.style.animation = 'none'; void t.offsetWidth; t.style.animation = '';
  for (let i = 0; i < 28; i++) {
    const c = document.createElement('span');
    c.className = 'confetti';
    c.textContent = CONFETTI[i % CONFETTI.length];
    c.style.left = `${Math.random() * 100}vw`;
    c.style.setProperty('--dx', `${(Math.random() - 0.5) * 30}vw`);
    c.style.setProperty('--rot', `${(Math.random() - 0.5) * 720}deg`);
    c.style.setProperty('--dur', `${1.6 + Math.random() * 1.4}s`);
    c.style.animationDelay = `${Math.random() * 0.5}s`;
    overlay.appendChild(c);
  }
  overlay.classList.add('show');
  await Promise.all([say(text), sleep(2200)]);
  overlay.classList.remove('show');
}

// ---------------------------------------------------------------- parent area

$$('[data-ptab]').forEach(tab => tab.addEventListener('click', () => {
  app.parentLang = tab.dataset.ptab;
  renderParent();
}));

function renderParent() {
  const code = app.parentLang;
  const lang = LANGS[code];
  $$('[data-ptab]').forEach(t => t.classList.toggle('active', t.dataset.ptab === code));

  // Voice picker
  const settings = store.getSettings(code);
  const select = $('#voice-select');
  const voices = voicesFor(lang);
  const recorded = clipVoiceName(code);
  select.innerHTML = '';
  const add = (value, text) => {
    const o = document.createElement('option');
    o.value = value;
    o.textContent = text;
    if (value === settings.voiceName) o.selected = true;
    select.appendChild(o);
  };
  if (recorded) add('', `★ Letras ABC voice (${recorded}), works offline`);
  voices.forEach(v => add(v.name, `Device: ${v.name} (${v.lang})`));
  if (!recorded && !voices.length) {
    add('', ttsSupported ? `No ${lang.label} voice on this device yet` : 'Speech not supported');
  }
  // Device voices load late on some browsers; refresh the list once they do.
  if (ttsSupported && !voices.length) {
    setTimeout(() => $('#screen-parent').classList.contains('active') && renderParentVoices(), 800);
  }
  $('#rate').value = settings.rate;
  $('#rate-value').textContent = `${Math.round(settings.rate * 100)}%`;

  // Progress table
  const body = $('#progress-body');
  body.innerHTML = '';
  lang.letters.forEach(item => {
    const p = store.getProgress(code, item.letter);
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.letter}</td>
      <td>${item.words.slice(0, 3).map(w => w.emoji).join(' ')} ${item.words.length} words</td>
      <td>${p.tries}</td>
      <td>${p.lastTry ? `${new Date(p.lastTry).toLocaleDateString()}${p.lastWord ? ` · ${p.lastWord}` : ''}` : '—'}
          <button class="play-btn" disabled aria-label="Play recording">▶</button></td>
      <td><button class="star-toggle ${p.mastered ? 'on' : ''}" aria-label="Said well">⭐</button></td>`;
    const star = tr.querySelector('.star-toggle');
    star.addEventListener('click', () => {
      const on = !store.getProgress(code, item.letter).mastered;
      store.setMastered(code, item.letter, on);
      star.classList.toggle('on', on);
    });
    const play = tr.querySelector('.play-btn');
    store.getClip(code, item.letter).then(blob => {
      if (!blob) return;
      play.disabled = false;
      play.addEventListener('click', () => playBlob(blob));
    });
    body.appendChild(tr);
  });
}

function renderParentVoices() {
  const lang = LANGS[app.parentLang];
  if (voicesFor(lang).length) renderParent();
}

$('#voice-select').addEventListener('change', e => store.setSetting(app.parentLang, 'voiceName', e.target.value));
$('#rate').addEventListener('input', e => {
  const r = parseFloat(e.target.value);
  store.setSetting(app.parentLang, 'rate', r);
  $('#rate-value').textContent = `${Math.round(r * 100)}%`;
});
$('#btn-test-voice').addEventListener('click', () => {
  const lang = LANGS[app.parentLang];
  const s = store.getSettings(app.parentLang);
  const item = lang.letters[1];
  speak(lang.ui.isFor(item.name, item.words[0].word), { lang, voiceName: s.voiceName, rate: s.rate });
});
$('#btn-reset').addEventListener('click', async () => {
  const lang = LANGS[app.parentLang];
  if (!confirm(`Erase all stars, tries and recordings for ${lang.label}?`)) return;
  await store.resetProgress(app.parentLang);
  renderParent();
});

// ---------------------------------------------------------------- helpers

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

let toastTimer;
function toast(msg, ms = 4000) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), ms);
}

// Stop talking if the app goes to the background.
document.addEventListener('visibilitychange', () => { if (document.hidden) stopSpeaking(); });

// Offline support
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
  // Fill in any voice clips not yet saved for offline use.
  navigator.serviceWorker.ready.then(r => r.active?.postMessage('cache-clips')).catch(() => {});
}
