import { BookLink, Woven } from "./Elements";

export default function Hero() {
  return (
    <section
      className="hero window"
      data-cloth="loose"
      aria-labelledby="hero-heading"
    >
      <Woven className="hero-word">वागर्थ</Woven>
      <div className="hero-text">
        <h1 id="hero-heading">
          Yoga for one,
          <br />
          with one teacher.
        </h1>
        <div>
          <p>
            Live online classes with Girija Jayashankar, who has taught for more
            than 20 years. Regular, prenatal and postnatal yoga, one student at
            a time.
          </p>
          <div className="actions">
            <BookLink />
            <a className="link" href="#breathe">
              Take three breaths first
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
