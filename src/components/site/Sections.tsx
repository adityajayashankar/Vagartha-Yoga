import Link from "next/link";
import { jasmine, lamp, loom, room } from "@/photos";
import { Woven } from "./Elements";
import Photo from "./Photo";
import ScrollText from "./ScrollText";
import Verse from "./Verse";
import { faqs, steps, testimonials } from "./content";

export function Name() {
  return (
    <section
      className="panel name"
      id="meaning"
      aria-labelledby="meaning-heading"
    >
      <div className="wrap">
        <h2 id="meaning-heading">A word and its meaning are never apart.</h2>
        <p className="lead">
          That is what <i lang="sa-Latn">vāgartha</i> means. It opens a poem
          Kalidasa wrote some 1,500 years ago, in which he bows to Parvati and
          Shiva, as inseparable as a word and what it says.
        </p>
        <Verse />
        <div className="thread">
          <figure>
            <Photo
              src={loom}
              alt="A wooden shuttle resting on white cotton, half woven on a handloom."
              sizes="(max-width: 48rem) 90vw, 32rem"
            />
            <figcaption>
              <i lang="sa-Latn">sūtra</i> is Sanskrit for thread, as in
              Patanjali’s Yoga Sutras. It is why this page is made of cloth.
            </figcaption>
          </figure>
          <ScrollText>
            In yoga, the posture is the word. How it feels in your body is the
            meaning. A video can show you the posture. A teacher who is watching
            only you can help you find the rest.
          </ScrollText>
        </div>
      </div>
    </section>
  );
}

/** The way in to the free pages on meditation, breathing and reading. */
export function Why() {
  return (
    <section className="panel" aria-labelledby="why-heading">
      <div className="wrap why">
        <div>
          <h2 id="why-heading">
            Thousands of people will tell you to meditate. Nobody tells you why.
          </h2>
          <p className="lead">
            There is only one you, in this life, in this skin, in this mind. We
            think you should meet. All it takes is 20 minutes and a nose.
          </p>
          <ul className="doors">
            <li>
              <Link href="/meditation">Why meditate, and how to begin</Link>
            </li>
            <li>
              <Link href="/breathing">
                Six breaths to practise with the cloth
              </Link>
            </li>
            <li>
              <Link href="/reading">Short articles and free old books</Link>
            </li>
          </ul>
        </div>
        <Photo
          src={lamp}
          alt="A small clay lamp burning with one tall, steady flame."
          sizes="(max-width: 48rem) 90vw, 30rem"
        />
      </div>
    </section>
  );
}

export function Teacher() {
  return (
    <section className="teacher" id="girija" aria-labelledby="girija-heading">
      <div className="teacher-cloth" data-cloth="loose">
        <Woven>गिरिजा</Woven>
      </div>
      <div className="teacher-text">
        <h2 id="girija-heading">Girija Jayashankar</h2>
        <p>
          Girija means “born of the mountain”. It is one of Parvati’s names, the
          same Parvati that Kalidasa bows to.
        </p>
        <p>
          She has taught yoga professionally for more than 20 years, and has
          guided hundreds of people through pregnancy and the months after
          birth.
        </p>
        <p>
          She teaches one student at a time. You’ll meet her in your free class,
          which is the best way to judge any teacher.
        </p>
        <dl>
          <div>
            <dt>Teaching</dt>
            <dd>More than 20 years</dd>
          </div>
          <div>
            <dt>Training</dt>
            <dd>PGDYT, Post Graduate Diploma in Yoga Therapy</dd>
          </div>
          <div>
            <dt>Students in</dt>
            <dd>India, the UAE, Canada and the USA</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section className="panel" aria-labelledby="words-heading">
      <div className="wrap">
        <h2 id="words-heading">In their own words</h2>
        <div className="quotes">
          {testimonials.map((entry) => (
            <figure key={entry.name + entry.city}>
              <blockquote>
                <p>{entry.words}</p>
              </blockquote>
              <figcaption>
                {entry.name}, {entry.city}. {entry.practice}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Begin() {
  return (
    <section className="panel begin" id="begin" aria-labelledby="begin-heading">
      <Photo
        className="photo-wide"
        src={room}
        alt="A woman rests in child’s pose on a mat, in a plain white room."
        sizes="100vw"
      />
      <div className="wrap">
        <h2 id="begin-heading">How it begins</h2>
        <ol>
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Questions() {
  return (
    <section
      className="panel questions"
      id="questions"
      aria-labelledby="questions-heading"
    >
      <div className="wrap">
        <div className="questions-side">
          <h2 id="questions-heading">Before you ask</h2>
          <Photo src={jasmine} alt="" sizes="(max-width: 48rem) 90vw, 26rem" />
        </div>
        <div>
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
