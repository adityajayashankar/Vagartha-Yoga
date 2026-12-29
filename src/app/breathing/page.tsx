import Link from "next/link";
import Cloth from "@/components/cloth/Cloth";
import BreathingPractices from "@/components/site/BreathingPractices";
import Footer from "@/components/site/Footer";
import Navbar from "@/components/site/Navbar";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
  "Six breathing practices",
  "Slow, gentle pranayama you can follow on screen: longer out-breath, even breath, three-part breath, ujjayi, alternate nostrils and bhramari.",
  "/breathing",
);

export default function Breathing() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Cloth />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <BreathingPractices />
        <section className="panel" aria-labelledby="leave-heading">
          <div className="wrap thought">
            <h2 id="leave-heading">What we left out, and why</h2>
            <div>
              <p>
                You won’t find <i lang="sa-Latn">kapālabhāti</i>,{" "}
                <i lang="sa-Latn">bhastrikā</i> or long breath-holding here.
                They are strong practices. Learn them in person, from a teacher
                who can see you, and leave them alone if you’re pregnant.
              </p>
              <p>
                Everything on this page runs at six to eight breaths a minute.
                Research on healthy adults puts the best range for slow
                breathing at six to ten.
              </p>
              <ul className="doors">
                <li>
                  <Link href="/reading/slow-breathing">
                    What slow breathing does
                  </Link>
                </li>
                <li>
                  <Link href="/reading/breathing-while-pregnant">
                    Breathing while you’re pregnant
                  </Link>
                </li>
                <li>
                  <Link href="/meditation">Why meditate, and how to begin</Link>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer cloth />
    </>
  );
}
