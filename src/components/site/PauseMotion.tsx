"use client";

import { useState } from "react";
import { setClothPaused } from "../cloth/signal";

export default function PauseMotion() {
  const [paused, setPaused] = useState(false);
  return (
    <button
      type="button"
      className="pause-motion"
      onClick={() => {
        setClothPaused(!paused);
        setPaused(!paused);
      }}
    >
      {paused ? "Let the cloth move" : "Hold the cloth still"}
    </button>
  );
}
