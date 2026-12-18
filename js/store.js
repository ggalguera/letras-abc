// Everything is stored on this device only.
// - Settings and progress: localStorage (small JSON).
// - Latest recording per letter: IndexedDB (audio blobs).

const KEY = 'letras-abc-v1';

const defaults = () => ({
  settings: {
    en: { voiceName: '', rate: 0.8 },
    es: { voiceName: '', rate: 0.8 },
  },
  // progress[lang][letter] = { tries, lastTry (ms), lastWord, mastered }
  progress: { en: {}, es: {} },
  // bags[lang][letter] = { order: [shuffled word indexes], pos } — no repeats
  // until every word of the letter has been shown.
  bags: { en: {}, es: {} },
});

let state = load();

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved) {
      const d = defaults();
      return {
        settings: { en: { ...d.settings.en, ...saved.settings?.en }, es: { ...d.settings.es, ...saved.settings?.es } },
        progress: { en: saved.progress?.en || {}, es: saved.progress?.es || {} },
        bags: { en: saved.bags?.en || {}, es: saved.bags?.es || {} },
      };
    }
  } catch { /* fall through */ }
  return defaults();
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full or private mode */ }
}

export function getSettings(lang) { return state.settings[lang]; }
export function setSetting(lang, key, value) { state.settings[lang][key] = value; save(); }

export function getProgress(lang, letter) {
  return state.progress[lang][letter] || { tries: 0, lastTry: 0, mastered: false };
}
export function recordTry(lang, letter, word) {
  const p = getProgress(lang, letter);
  state.progress[lang][letter] = { ...p, tries: p.tries + 1, lastTry: Date.now(), lastWord: word };
  save();
}

/** Index of the next word to show for a letter: random, no repeats until all were shown. */
export function nextWord(lang, letter, count) {
  let bag = state.bags[lang][letter];
  if (!bag || bag.order.length !== count || bag.pos >= count) {
    const last = bag && bag.order.length === count ? bag.order[bag.pos - 1] : -1;
    const order = [...Array(count).keys()];
    for (let i = count - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    // Don't start the new round with the word that ended the last one.
    if (count > 1 && order[0] === last) [order[0], order[count - 1]] = [order[count - 1], order[0]];
    bag = state.bags[lang][letter] = { order, pos: 0 };
  }
  const idx = bag.order[bag.pos++];
  save();
  return idx;
}
export function setMastered(lang, letter, mastered) {
  const p = getProgress(lang, letter);
  state.progress[lang][letter] = { ...p, mastered };
  save();
}
export function resetProgress(lang) {
  state.progress[lang] = {};
  save();
  return clearClips(lang);
}

// ---------- recordings (IndexedDB) ----------

let dbPromise;
function db() {
  dbPromise ??= new Promise((resolve, reject) => {
    const req = indexedDB.open('letras-abc', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('clips');
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}
async function tx(mode, fn) {
  const d = await db();
  return new Promise((resolve, reject) => {
    const t = d.transaction('clips', mode);
    const req = fn(t.objectStore('clips'));
    t.oncomplete = () => resolve(req?.result);
    t.onerror = () => reject(t.error);
  });
}

export function saveClip(lang, letter, blob) {
  return tx('readwrite', s => s.put(blob, `${lang}:${letter}`)).catch(() => {});
}
export function getClip(lang, letter) {
  return tx('readonly', s => s.get(`${lang}:${letter}`)).catch(() => null);
}
async function clearClips(lang) {
  const d = await db().catch(() => null);
  if (!d) return;
  await new Promise(resolve => {
    const t = d.transaction('clips', 'readwrite');
    const store = t.objectStore('clips');
    const req = store.openCursor();
    req.onsuccess = () => {
      const c = req.result;
      if (!c) return;
      if (String(c.key).startsWith(`${lang}:`)) c.delete();
      c.continue();
    };
    t.oncomplete = resolve;
    t.onerror = resolve;
  });
}
