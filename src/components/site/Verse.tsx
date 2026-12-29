"use client";

import { Fragment, useState } from "react";
import { verse, verseEnglish } from "./content";

const words = verse.flat();

/** The opening verse of the Raghuvamsha. Choosing a word lights its meaning. */
export default function Verse() {
  const [chosen, setChosen] = useState<string>(words[0].word);
  const current = words.find((entry) => entry.word === chosen)!;
  return (
    <figure className="verse">
      <blockquote lang="sa">
        {verse.map((line, i) => (
          <p key={i}>
            {line.map((entry) => (
              <Fragment key={entry.word}>
                <button
                  type="button"
                  aria-pressed={entry.word === chosen}
                  onClick={() => setChosen(entry.word)}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setChosen(entry.word);
                  }}
                >
                  {entry.word}
                </button>{" "}
              </Fragment>
            ))}
            <span aria-hidden="true">{i ? "॥" : "।"}</span>
          </p>
        ))}
      </blockquote>
      <p className="verse-gloss" aria-live="polite">
        <i lang="sa-Latn">{current.say}</i> means “{current.phrase}”.
      </p>
      <p className="verse-english">
        {verseEnglish.map((phrase, i) => (
          <Fragment key={phrase}>
            <span data-lit={phrase === current.phrase || undefined}>
              {phrase}
            </span>
            {i === verseEnglish.length - 1
              ? "."
              : phrase === "Parvati and Shiva" || phrase === "of the world"
                ? ", "
                : phrase === "like a word and its meaning"
                  ? ", "
                  : " "}
          </Fragment>
        ))}
      </p>
      <figcaption>
        The first verse of Kalidasa’s Raghuvamsha. Choose a word to find its
        meaning.
      </figcaption>
    </figure>
  );
}
