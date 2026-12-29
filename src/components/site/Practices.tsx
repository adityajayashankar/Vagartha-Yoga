import { postnatal, prenatal, regular } from "@/photos";
import { BookLink, Woven } from "./Elements";
import Photo from "./Photo";
import { practices } from "./content";

const photos = { regular, prenatal, postnatal };

export default function Practices() {
  return (
    <div id="practices">
      <section className="panel choose" aria-labelledby="choose-heading">
        <div className="wrap">
          <h2 id="choose-heading">Where are you just now?</h2>
          <ul>
            {practices.map((practice) => (
              <li key={practice.id}>
                <a href={`#${practice.id}`}>
                  <Photo
                    src={photos[practice.id]}
                    alt=""
                    sizes="(max-width: 48rem) 90vw, 25rem"
                  />
                  <h3>{practice.when}</h3>
                  <p>{practice.title}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {practices.map((practice) => (
        <section
          key={practice.id}
          id={practice.id}
          className={`practice practice-${practice.id} window`}
          data-cloth={practice.cloth}
          aria-labelledby={`${practice.id}-heading`}
        >
          <div className="practice-text">
            <h2 id={`${practice.id}-heading`}>{practice.title}</h2>
            <p>{practice.copy}</p>
            <p className="practice-note">{practice.note}</p>
            <BookLink practice={practice.id}>
              Book a free {practice.id} class
            </BookLink>
          </div>
          <div className="practice-word">
            <Woven>{practice.word}</Woven>
            <p>
              <i lang="sa-Latn">{practice.say}</i>, {practice.meaning}
            </p>
          </div>
        </section>
      ))}
    </div>
  );
}
