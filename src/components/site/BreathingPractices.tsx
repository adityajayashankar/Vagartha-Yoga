"use client";

import { useRef, useState } from "react";
import { breaths, type Breath } from "@/content/practices";
import { Woven } from "./Elements";
import WayList from "./WayList";
import { usePacer } from "./usePacer";

/** Six practices. The cloth breathes the chosen one at its own pace. */
export default function BreathingPractices() {
  const [chosen, setChosen] = useState<Breath>(breaths[0]);
  const section = useRef<HTMLElement>(null);
  const { phase, count, running, start, stop } = usePacer();
  const { inhale, exhale, breaths: total } = chosen.pace;

  const begin = (breath: Breath) => {
    setChosen(breath);
    start(breath.pace, section.current);
  };
  const cues = phase === "in" ? chosen.cues.in : chosen.cues.out;

  return (
    <>
      <section
        className="breathe window"
        ref={section}
        id="pace"
        data-cloth="breath"
        aria-labelledby="pace-heading"
      >
        <div className="breathe-text" data-running={running || undefined}>
          <h1 id="pace-heading">
            {phase === "done"
              ? "There. That was yours."
              : "Choose a breath. The cloth will keep time."}
          </h1>
        </div>
        <div className="breathe-centre">
          <Woven className="breathe-word" withdrawn={running}>
            श्वास
          </Woven>
          <p className="breathe-cue" aria-live="polite">
            {running ? cues[count % cues.length] : ""}
          </p>
        </div>
        <div className="breathe-foot">
          {running ? (
            <>
              <p>
                Breath {count + 1} of {total}
              </p>
              <button
                type="button"
                className="button button-quiet"
                onClick={() => stop()}
              >
                Stop
              </button>
            </>
          ) : (
            <>
              <fieldset className="choices">
                <legend className="sr-only">Choose a practice</legend>
                {breaths.map((breath) => (
                  <label key={breath.id}>
                    <input
                      type="radio"
                      name="breath"
                      value={breath.id}
                      checked={breath.id === chosen.id}
                      onChange={() => {
                        setChosen(breath);
                        stop();
                      }}
                    />
                    <span>{breath.title}</span>
                  </label>
                ))}
              </fieldset>
              <p>
                In for {inhale}, out for {exhale}. About{" "}
                {Math.round(((inhale + exhale) * total) / 10) * 10} seconds.
              </p>
              <button
                type="button"
                className="button"
                onClick={() => begin(chosen)}
              >
                {phase === "done" ? "Breathe again" : "Start breathing"}
              </button>
            </>
          )}
        </div>
      </section>
      <section className="panel ways" aria-labelledby="ways-heading">
        <div className="wrap">
          <div className="ways-side">
            <h2 id="ways-heading">How each one is done</h2>
            <p>
              Sit upright, breathe through your nose and never strain. If you
              feel dizzy, breathless or uneasy, stop and go back to your
              ordinary breath.
            </p>
            <p>
              If you’re pregnant, or have high blood pressure or a heart or lung
              condition, ask your doctor first.
            </p>
          </div>
          <div>
            <WayList
              ways={breaths}
              aside={(breath) => (
                <button
                  type="button"
                  className="link"
                  onClick={() => begin(breath)}
                >
                  Do this one with the cloth
                </button>
              )}
            />
          </div>
        </div>
      </section>
    </>
  );
}
