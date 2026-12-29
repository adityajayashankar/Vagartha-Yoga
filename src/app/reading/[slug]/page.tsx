import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cloth from "@/components/cloth/Cloth";
import { Woven } from "@/components/site/Elements";
import Footer from "@/components/site/Footer";
import Navbar from "@/components/site/Navbar";
import SourceList from "@/components/site/SourceList";
import { findArticle } from "@/content/articles";
import { pageMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: PageProps<"/reading/[slug]">): Promise<Metadata> {
  const article = findArticle((await params).slug);
  return article
    ? pageMetadata(article.title, article.summary, `/reading/${article.slug}`)
    : {};
}

export default async function ArticlePage({
  params,
}: PageProps<"/reading/[slug]">) {
  const article = findArticle((await params).slug);
  if (!article) notFound();
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const publisher = { "@id": "https://vagarthayoga.com/#organization" };
  return (
    <>
      <script
        nonce={nonce}
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.summary,
            mainEntityOfPage: `https://vagarthayoga.com/reading/${article.slug}`,
            image: "https://vagarthayoga.com/social-card.png",
            author: publisher,
            publisher,
            citation: article.sources.map((source) => source.href),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Cloth />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <section
          className="window strip"
          data-cloth={article.cloth}
          aria-label="The word for this article"
        >
          <Woven>{article.word}</Woven>
          <p>
            <i lang="sa-Latn">{article.say}</i>, {article.meaning}
          </p>
        </section>
        <div className="panel">
          <article className="article">
            <h1>{article.title}</h1>
            <p className="lead">{article.summary}</p>
            <div className="article-body">{article.body}</div>
            <h2>Where this comes from</h2>
            <SourceList sources={article.sources} />
            <h2>Read next</h2>
            <ul className="doors">
              {article.next.map((slug) => (
                <li key={slug}>
                  <Link href={`/reading/${slug}`}>
                    {findArticle(slug)!.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/meditation#sit">Sit for 20 minutes</Link>
              </li>
            </ul>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
