import Link from "next/link";
import type { Metadata } from "next";
import { Brand } from "@/components/site/Elements";
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};
export default function NotFound() {
  return (
    <main className="simple-page">
      <Brand />
      <h1>This page isn’t here.</h1>
      <p>
        The link may have changed. You can go back to the home page or write to
        Girija.
      </p>
      <div className="actions">
        <Link className="button" href="/">
          Back to Vagartha Yoga
        </Link>
        <a className="link" href="mailto:vagarthayoga@gmail.com">
          Email Girija
        </a>
      </div>
    </main>
  );
}
