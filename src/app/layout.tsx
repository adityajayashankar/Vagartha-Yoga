import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { headers } from "next/headers";
import "./globals.css";

// Gotu and Anek are both by Ek Type, Mumbai. Gotu draws Devanagari and Latin alike.
const display = localFont({
  src: "../../node_modules/@fontsource/gotu/files/gotu-latin-400-normal.woff2",
  weight: "400",
  variable: "--face-display",
  display: "swap",
});
const devanagari = localFont({
  src: "../../node_modules/@fontsource/gotu/files/gotu-devanagari-400-normal.woff2",
  weight: "400",
  variable: "--face-devanagari",
  display: "swap",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0900-097F, U+200C-200D" }],
});
const text = localFont({
  src: "../../node_modules/@fontsource-variable/anek-latin/files/anek-latin-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--face-text",
  display: "swap",
});
const textExtended = localFont({
  src: "../../node_modules/@fontsource-variable/anek-latin/files/anek-latin-latin-ext-wght-normal.woff2",
  weight: "100 800",
  variable: "--face-text-extended",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+1E00-1E9F" }],
});

const title = "Vagartha Yoga | Personal Online Yoga with Girija";
const description =
  "Private online yoga with Girija Jayashankar, one student at a time. Regular, prenatal and postnatal classes. Your first class is free.";

export const metadata: Metadata = {
  metadataBase: new URL("https://vagarthayoga.com"),
  title: { default: title, template: "%s | Vagartha Yoga" },
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
    url: "https://vagarthayoga.com",
    siteName: "Vagartha Yoga",
    images: [
      {
        url: "/social-card.png",
        width: 1200,
        height: 630,
        alt: "Vagartha Yoga. Personal online yoga with Girija Jayashankar.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/social-card.png"],
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#fffefb" };

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://vagarthayoga.com/#organization",
  name: "Vagartha Yoga",
  url: "https://vagarthayoga.com",
  logo: "https://vagarthayoga.com/apple-touch-icon.png",
  email: "vagarthayoga@gmail.com",
  telephone: "+918971297242",
  description,
  sameAs: ["https://www.instagram.com/yogawithgirija/"],
  areaServed: ["India", "United Arab Emirates", "Canada", "United States"],
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html
      lang="en"
      className={[display, devanagari, text, textExtended]
        .map((face) => face.variable)
        .join(" ")}
    >
      <body>
        <script
          nonce={nonce}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
