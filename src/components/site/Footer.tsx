import Link from "next/link";
import { HomeLink, Woven } from "./Elements";
import PauseMotion from "./PauseMotion";
import { contact } from "./content";

type Closing = { word: string; say: string; meaning: string; long?: boolean };
const namaste: Closing = {
  word: "नमस्ते",
  say: "namaste",
  meaning: "I bow to you",
};

export default function Footer({
  cloth = false,
  closing = namaste,
}: {
  cloth?: boolean;
  /** The last word of the page, woven into the cloth. */
  closing?: Closing;
}) {
  return (
    <footer
      className={`footer ${cloth ? "window" : "footer-plain"}`}
      data-cloth={cloth ? "loose" : undefined}
    >
      {cloth && (
        <div className="footer-close">
          <Woven className={closing.long ? "woven-long" : ""}>
            {closing.word}
          </Woven>
          <p>
            <i lang="sa-Latn">{closing.say}</i>, {closing.meaning}
          </p>
        </div>
      )}
      <div className="footer-foot">
        <address>
          <a
            href={`https://wa.me/${contact.phoneDigits}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </address>
        <nav aria-label="Footer">
          <HomeLink section="practices">Practices</HomeLink>
          <HomeLink section="book">Book a free class</HomeLink>
          <Link href="/meditation">Meditation</Link>
          <Link href="/breathing">Breathing</Link>
          <Link href="/reading">Reading</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/privacy#photographs">Photographs</Link>
          <a href={contact.instagram} target="_blank" rel="noreferrer">
            Instagram<span className="sr-only"> (opens in a new tab)</span>
          </a>
          {cloth && <PauseMotion />}
        </nav>
        <p>© {new Date().getFullYear()} Vagartha Yoga</p>
        <p className="made-by">
          Made with love by{" "}
          <a
            href="https://aspergrid.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Aspergrid.com
          </a>
        </p>
      </div>
    </footer>
  );
}
