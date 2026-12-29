import type { Metadata } from "next";

/** Title, description and share card for a page below the home page. */
export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const shared = {
    title: `${title} | Vagartha Yoga`,
    description,
    images: ["/social-card.png"],
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...shared,
      type: "website",
      siteName: "Vagartha Yoga",
      url: `https://vagarthayoga.com${path}`,
    },
    twitter: { card: "summary_large_image", ...shared },
  };
}
