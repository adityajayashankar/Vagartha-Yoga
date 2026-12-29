"use client";
export default function ErrorPage({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main className="simple-page">
      <h1>We couldn’t load this page.</h1>
      <p>
        Please try once more. If you were making an enquiry, you can email
        Girija directly.
      </p>
      <div className="actions">
        <button className="button" onClick={retry}>
          Try again
        </button>
        <a className="link" href="mailto:vagarthayoga@gmail.com">
          Email Girija
        </a>
      </div>
    </main>
  );
}
