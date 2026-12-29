import type { ReactNode } from "react";
import type { Way } from "@/content/practices";

/** Practices as a list that opens one at a time, or all together. */
export default function WayList<T extends Way>({
  ways,
  aside,
}: {
  ways: readonly T[];
  aside?: (way: T) => ReactNode;
}) {
  return ways.map((way, i) => (
    <details key={way.id} id={way.id} open={i === 0}>
      <summary>
        <h3>{way.title}</h3>
        <span lang="sa">{way.word}</span>
      </summary>
      <p className="way-when">{way.when}</p>
      <ol>
        {way.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      {way.care && <p className="way-care">{way.care}</p>}
      <p className="way-name">
        <i lang="sa-Latn">{way.say}</i>, {way.meaning}
      </p>
      {aside?.(way)}
    </details>
  ));
}
