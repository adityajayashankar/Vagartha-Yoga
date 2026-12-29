import Link from "next/link";
import Cloth from "@/components/cloth/Cloth";
import { Woven } from "@/components/site/Elements";
import Footer from "@/components/site/Footer";
import Navbar from "@/components/site/Navbar";
import SourceList from "@/components/site/SourceList";
import { articles } from "@/content/articles";
import { studies, texts } from "@/content/library";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
  "Reading on breath and meditation",
  "Short, honest articles on meditation and breathing, with links to the old books and open-access studies behind them. All free to read.",
  "/reading",
);

export default function Reading() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Cloth />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <section
          className="window strip"
          data-cloth="loose"
          aria-label="The word for a book"
        >
          <Woven>ग्रन्थ</Woven>
          <p>
            <i lang="sa-Latn">grantha</i>, a book. The word first meant things
            strung together, like pages on a thread.
          </p>
        </section>
        <section className="panel" aria-labelledby="reading-heading">
          <div className="wrap">
            <h1 id="reading-heading">Read a little, then sit</h1>
            <p className="lead">
              Each piece takes two or three minutes and links to the book or
              study it came from.
            </p>
            <ul className="article-list">
              {articles.map((article) => (
                <li key={article.slug}>
                  <Link href={`/reading/${article.slug}`}>
                    <span lang="sa" aria-hidden="true">
                      {article.word}
                    </span>
                    <span>
                      <strong>{article.title}</strong>
                      <span>{article.summary}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="panel library" aria-labelledby="library-heading">
          <div className="wrap">
            <h2 id="library-heading">The free shelf</h2>
            <p className="lead">
              These are the originals. You can read every one of them without
              paying, and most may be shared or reprinted under the terms shown.
            </p>
            <div className="shelves">
              <div>
                <h3>Old books</h3>
                <SourceList sources={Object.values(texts)} />
              </div>
              <div>
                <h3>Modern studies</h3>
                <SourceList sources={Object.values(studies)} />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
