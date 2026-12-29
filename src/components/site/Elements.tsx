import Link from "next/link";

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Vagartha Yoga home">
      <span lang="sa" aria-hidden="true">
        वागर्थ
      </span>
      <span>Vagartha Yoga</span>
    </Link>
  );
}

/**
 * A section of the home page, from any page. It is a plain anchor because
 * next/link will not scroll back to a hash already in the address.
 */
export function HomeLink({
  section,
  ...rest
}: { section: string } & React.ComponentProps<"a">) {
  return <a {...rest} href={`/#${section}`} />;
}

export function BookLink({
  children = "Book a free class",
  practice,
  className = "",
}: {
  children?: React.ReactNode;
  practice?: string;
  className?: string;
}) {
  return (
    <HomeLink
      section="book"
      className={`button ${className}`}
      data-practice={practice}
    >
      {children}
    </HomeLink>
  );
}

/** Text the cloth weaves in gold. It stays readable as text if the cloth can’t run. */
export function Woven({
  children,
  className = "",
  withdrawn = false,
}: {
  children: string;
  className?: string;
  withdrawn?: boolean;
}) {
  return (
    <span
      className={`woven ${className}`}
      lang="sa"
      data-woven
      data-withdrawn={withdrawn || undefined}
    >
      {children}
    </span>
  );
}
