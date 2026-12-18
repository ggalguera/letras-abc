import { playUrl } from './speech.js';

// Records a short clip from the microphone and reports the live volume,
// so the mic button can "dance" while she talks.

export const recordingSupported =
  !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);

function pickMimeType() {
  const types = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/aac'];
  return types.find(t => MediaRecorder.isTypeSupported?.(t)) || '';
}

/**
 * Start recording. Returns a controller:
 *   { stop(): void, done: Promise<Blob|null> }
 * The clip stops by itself after maxMs.
 * onLevel(0..1) is called repeatedly with the current loudness.
 */
export async function startRecording({ maxMs = 4000, onLevel } = {}) {
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
  });

  const mimeType = pickMimeType();
  const rec = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
  const chunks = [];
  rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };

  // Volume meter
  let ctx, raf;
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const src = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 512;
    src.connect(analyser);
    const data = new Uint8Array(analyser.fftSize);
    const tick = () => {
      analyser.getByteTimeDomainData(data);
      let sum = 0;
      for (const v of data) { const x = (v - 128) / 128; sum += x * x; }
      onLevel?.(Math.min(1, Math.sqrt(sum / data.length) * 4));
      raf = requestAnimationFrame(tick);
    };
    tick();
  } catch { /* meter is optional */ }

  let timer;
  const done = new Promise(resolve => {
    rec.onstop = () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      ctx?.close();
      // Release the mic right away: on iPad, keeping it open makes
      // playback quiet (it routes audio as a phone call).
      stream.getTracks().forEach(t => t.stop());
      onLevel?.(0);
      resolve(chunks.length ? new Blob(chunks, { type: rec.mimeType || mimeType || 'audio/webm' }) : null);
    };
  });

  rec.start();
  timer = setTimeout(() => rec.state !== 'inactive' && rec.stop(), maxMs);

  return {
    stop: () => rec.state !== 'inactive' && rec.stop(),
    done,
  };
}

/** Play a recorded clip; resolves when it ends. */
export async function playBlob(blob) {
  const url = URL.createObjectURL(blob);
  try { await playUrl(url); } finally { URL.revokeObjectURL(url); }
}
