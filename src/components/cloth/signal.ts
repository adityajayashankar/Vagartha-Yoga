/** Shared between the cloth and the page controls that move it. */
export const clothSignal = {
  /** 0 to 1 while a guided breath is running, otherwise null. */
  guidedBreath: null as number | null,
  paused: false,
};

export const PAUSE_EVENT = "vagartha:pause";

export function setClothPaused(paused: boolean) {
  clothSignal.paused = paused;
  window.dispatchEvent(new Event(PAUSE_EVENT));
}

export const INHALE = 4;
export const EXHALE = 6;

const ease = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * x);

/** Lung volume, 0 to 1, at `seconds` into an unbroken rhythm of breaths. */
export function breathAt(seconds: number, inhale = INHALE, exhale = EXHALE) {
  const t = seconds % (inhale + exhale);
  return t < inhale ? ease(t / inhale) : 1 - ease((t - inhale) / exhale);
}
