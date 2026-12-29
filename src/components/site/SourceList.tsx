import type { Source } from "@/content/library";

export default function SourceList({
  sources,
}: {
  sources: readonly Source[];
}) {
  return (
    <ul className="sources">
      {sources.map((source) => (
        <li key={source.href}>
          <a href={source.href} target="_blank" rel="noreferrer">
            {source.title}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <span>{source.by}</span>
          <span>{source.terms}</span>
        </li>
      ))}
    </ul>
  );
}
