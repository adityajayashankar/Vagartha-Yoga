/** Overtones of a small bronze bell: pitch ratio, loudness, seconds to fade.
 * Together they stay under full volume, so the bell never crackles. */
const partials = [
  [1, 0.3, 9],
  [1.004, 0.17, 8],
  [2.01, 0.17, 6],
  [2.74, 0.1, 4],
  [4.07, 0.05, 2.6],
  [5.43, 0.03, 1.6],
];

/** Strikes the bell at `at`, in the audio clock's own time. */
export function ring(audio: AudioContext, out: AudioNode, at: number) {
  for (const [ratio, loudness, fade] of partials) {
    const tone = audio.createOscillator();
    const level = audio.createGain();
    tone.frequency.value = 264 * ratio;
    level.gain.setValueAtTime(0.0001, at);
    level.gain.exponentialRampToValueAtTime(loudness, at + 0.015);
    level.gain.exponentialRampToValueAtTime(0.0001, at + fade);
    tone.connect(level).connect(out);
    tone.start(at);
    tone.stop(at + fade + 0.1);
  }
}
