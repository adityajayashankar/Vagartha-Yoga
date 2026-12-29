import type { Metadata } from "next";
import Link from "next/link";
import { Brand } from "@/components/site/Elements";
import Footer from "@/components/site/Footer";
import ShareForm from "@/components/site/ShareForm";

export const metadata: Metadata = {
  title: "Share a few words",
  description: "For students of Vagartha Yoga, by invitation from Girija.",
  robots: { index: false, follow: false },
};

/** Girija emails this link to students. It is not linked from the site. */
export default function Share() {
  return (
    <>
      <main className="simple-page">
        <Brand />
        <h1>Share a few words about your practice</h1>
        <p>
          You’ve practised with Girija, and a few honest lines from you will
          help the next person decide. Write it the way you’d tell a friend.
        </p>
        <ShareForm />
        <p className="form-help">
          Your words go to Girija by email. Read{" "}
          <Link href="/privacy">how your message is handled</Link>.
        </p>
      </main>
      <Footer />
    </>
  );
}
