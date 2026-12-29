"use client";

import { useRef } from "react";
import { EXHALE, INHALE } from "../cloth/signal";
import { BookLink, Woven } from "./Elements";
import { usePacer } from "./usePacer";

const ordinals = ["First breath", "Second breath", "Third breath"];
const pace = { inhale: INHALE, exhale: EXHALE, breaths: ordinals.length };

export default function Breathe() {
  const section = useRef<HTMLElement>(null);
  const { phase, count, running, start, stop } = usePacer();
  const begin = () => start(pace, section.current);

  return (
    <section
      className="breathe window"
      ref={section}
      id="breathe"
      data-cloth="breath"
      aria-labelledby="breathe-heading"
    >
      <div className="breathe-text" data-running={running || undefined}>
        <h2 id="breathe-heading">
          {phase === "done"
            ? "That was half a minute, just for you."
            : "Take three breaths with the cloth."}
        </h2>
        {phase !== "done" && (
          <p>
            Sit however you are. Breathe in as the cloth rises and out as it
            falls. Stop any time it doesn’t feel comfortable.
          </p>
        )}
        {phase === "done" && (
          <p>In class, Girija keeps pace with you like this throughout.</p>
        )}
      </div>
      <div className="breathe-centre">
        <Woven className="breathe-word" withdrawn={running}>
          प्राण
        </Woven>
        <p className="breathe-cue" aria-live="polite">
          {phase === "in" ? "Breathe in" : phase === "out" ? "Breathe out" : ""}
        </p>
      </div>
      <div className="breathe-foot">
        {running ? (
          <>
            <p>{ordinals[count]}</p>
            <button
              type="button"
              className="button button-quiet"
              onClick={() => stop()}
            >
              Stop
            </button>
          </>
        ) : phase === "done" ? (
          <div className="actions">
            <BookLink />
            <button type="button" className="link" onClick={begin}>
              Breathe again
            </button>
          </div>
        ) : (
          <>
            <p>
              <i lang="sa-Latn">prāṇa</i>, the breath that keeps us alive
            </p>
            <button type="button" className="button" onClick={begin}>
              Start breathing
            </button>
          </>
        )}
      </div>
    </section>
  );
}
