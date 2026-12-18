"""
Pre-records every sentence the app says, using free Piper voices
(https://github.com/OHF-Voice/piper1-gpl), and saves them as small MP3s
in audio/<lang>/ plus audio/manifest.json. The app plays these clips and
falls back to the device's own voice for anything missing.

Run again whenever you change words in js/data.js.

Setup (once):
    python -m venv piper-venv
    piper-venv/Scripts/python -m pip install piper-tts lameenc
    Download voices (.onnx + .onnx.json) from
    https://huggingface.co/rhasspy/piper-voices into a folder.

Usage:
    piper-venv/Scripts/python tools/make_voices.py --models <voices folder> \
        --en en_US-lessac-high --es es_MX-claude-high
    # Listen to every downloaded voice side by side:
    piper-venv/Scripts/python tools/make_voices.py --models <voices folder> --samples
"""
import argparse
import hashlib
import json
import re
import shutil
import subprocess
from pathlib import Path

import lameenc
import numpy as np
from piper import PiperVoice, SynthesisConfig

ROOT = Path(__file__).resolve().parent.parent

# Slower than normal speech: easier for a toddler to follow and imitate.
LENGTH_SCALE = 1.2

# Spellings that make the voice pronounce a letter name correctly.
# The key (as written in js/data.js) is kept; only the spoken text changes.
PRONOUNCE = {
    "en": [
        (r"\bay\b", "eigh"),            # Piper reads "ay" as "eye"
        (r"\bJalapeño\b", "holla paynyo"),
    ],
    "es": [  # English loanwords, said the way they are said in Mexico
        (r"\bHalloween\b", "jálouin"),
        (r"\bHockey\b", "jóquei"),
        (r"\bHot dog\b", "jot dog"),
        (r"\bSushi\b", "suchi"),
        (r"\bEmoji\b", "emóyi"),
        (r"\bWaffle\b", "uáfol"),
        (r"\bShow\b", "chou"),
        (r"\bSnowboard\b", "esnóubord"),
        (r"\bWalkie-talkie\b", "uoki toki"),
        (r"\bBowling\b", "bóulin"),
        (r"\bBrownie\b", "bráuni"),
    ],
}

SAMPLE_TEXT = {
    "en": "B. B is for Ball. Great job! Your turn!",
    "es": "Be grande. Be grande de Bebé. ¡Muy bien! ¡Te toca!",
}


def phrases():
    out = subprocess.run(["node", str(ROOT / "tools" / "phrases.mjs")],
                         capture_output=True, text=True, encoding="utf-8", check=True)
    return json.loads(out.stdout)


def spoken(lang, text):
    for pattern, repl in PRONOUNCE.get(lang, []):
        text = re.sub(pattern, repl, text, flags=re.IGNORECASE)
    return text


def synth(voice, text):
    cfg = SynthesisConfig(length_scale=LENGTH_SCALE, sentence_silence=0.25, volume=0.85)  # headroom: no clipping
    chunks = list(voice.synthesize(text, syn_config=cfg))
    rate = chunks[0].sample_rate
    audio = np.concatenate([c.audio_float_array for c in chunks])
    # trim leading/trailing silence, keep a short natural pad
    loud = np.where(np.abs(audio) > 0.02)[0]
    if len(loud):
        pad = int(rate * 0.06)
        audio = audio[max(0, loud[0] - pad): loud[-1] + pad]
    return (np.clip(audio, -1, 1) * 32767).astype(np.int16), rate


def mp3(samples, rate):
    enc = lameenc.Encoder()
    enc.set_bit_rate(48)
    enc.set_in_sample_rate(rate)
    enc.set_channels(1)
    enc.set_quality(2)
    return enc.encode(samples.tobytes()) + enc.flush()


def clip_name(text):
    return hashlib.sha1(text.encode("utf-8")).hexdigest()[:12] + ".mp3"


def build(models, voices):
    all_phrases = phrases()
    audio_dir = ROOT / "audio"
    manifest = {"voices": {}, "clips": {}}
    for lang, voice_name in voices.items():
        voice = PiperVoice.load(str(models / f"{voice_name}.onnx"))
        out_dir = audio_dir / lang
        if out_dir.exists():
            shutil.rmtree(out_dir)
        out_dir.mkdir(parents=True)
        clips = {}
        for text in all_phrases[lang]:
            samples, rate = synth(voice, spoken(lang, text))
            name = clip_name(text)
            (out_dir / name).write_bytes(mp3(samples, rate))
            clips[text] = f"audio/{lang}/{name}"
        manifest["voices"][lang] = voice_name
        manifest["clips"][lang] = clips
        print(f"{lang}: {len(clips)} clips with {voice_name}")
    # A short silent clip the app plays on the first tap to unlock sound on iPad.
    (audio_dir / "silence.mp3").write_bytes(mp3(np.zeros(int(22050 * 0.1), dtype=np.int16), 22050))
    (audio_dir / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=1), encoding="utf-8")
    total = sum(f.stat().st_size for f in audio_dir.rglob("*.mp3"))
    print(f"total size: {total / 1024 / 1024:.1f} MB")


def samples(models):
    out = ROOT / "voice-samples"
    out.mkdir(exist_ok=True)
    rows = []
    for onnx in sorted(models.glob("*.onnx")):
        name = onnx.stem
        lang = name[:2]
        if lang not in SAMPLE_TEXT:
            continue
        voice = PiperVoice.load(str(onnx))
        s, rate = synth(voice, SAMPLE_TEXT[lang])
        (out / f"{name}.mp3").write_bytes(mp3(s, rate))
        rows.append(f'<p><b>{name}</b><br><audio controls src="{name}.mp3"></audio></p>')
        print("sample:", name)
    (out / "index.html").write_text(
        "<!DOCTYPE html><meta charset=utf-8><title>Voice samples</title>"
        "<body style='font-family:system-ui;padding:24px'><h1>Piper voice samples</h1>"
        + "\n".join(rows), encoding="utf-8")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--models", required=True, type=Path, help="folder with .onnx voices")
    ap.add_argument("--en", default="en_US-lessac-high")
    ap.add_argument("--es", default="es_MX-claude-high")
    ap.add_argument("--samples", action="store_true", help="make voice-samples/ to compare voices")
    a = ap.parse_args()
    if a.samples:
        samples(a.models)
    else:
        build(a.models, {"en": a.en, "es": a.es})
