// Prints, as JSON, every sentence the app can say, per language.
// Used by make_voices.py so the recorded clips always match js/data.js.
import { LANGS } from '../js/data.js';

const out = {};
for (const [code, lang] of Object.entries(LANGS)) {
  const set = new Set([lang.ui.start, ...lang.ui.praise]);
  for (const l of lang.letters) {
    set.add(l.name);
    for (const { word } of l.words) {
      set.add(word);
      set.add(lang.ui.isFor(l.name, word));
    }
  }
  out[code] = [...set];
}
console.log(JSON.stringify(out));
