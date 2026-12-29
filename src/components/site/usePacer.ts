"use client";

import { useEffect, useRef, useState } from "react";
import { breathAt, clothSignal } from "../cloth/signal";

export type Pace = { inhale: number; exhale: number; breaths: number };
type Phase = "ready" | "in" | "out" | "done";

/** Counts out a guided breath and moves the cloth with it. */
export function usePacer() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [count, setCount] = useState(0);
  const frame = useRef(0);

  const stop = (next: Phase = "ready") => {
    cancelAnimationFrame(frame.current);
    clothSignal.guidedBreath = null;
    setPhase(next);
  };
  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
      clothSignal.guidedBreath = null;
    },
    [],
  );

  function start({ inhale, exhale, breaths }: Pace, section: Element | null) {
    cancelAnimationFrame(frame.current);
    const begin = performance.now();
    const cycle = inhale + exhale;
    section?.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
    // Wakes the cloth if it was resting.
    window.dispatchEvent(new Event("scroll"));
    const tick = () => {
      const seconds = (performance.now() - begin) / 1000;
      if (seconds >= cycle * breaths) return stop("done");
      clothSignal.guidedBreath = breathAt(seconds, inhale, exhale);
      setPhase(seconds % cycle < inhale ? "in" : "out");
      setCount(Math.floor(seconds / cycle));
      frame.current = requestAnimationFrame(tick);
    };
    tick();
  }

  return {
    phase,
    count,
    running: phase === "in" || phase === "out",
    start,
    stop,
  };
}
