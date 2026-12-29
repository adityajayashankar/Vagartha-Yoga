import Link from "next/link";
import Cloth from "@/components/cloth/Cloth";
import { BookLink, Woven } from "@/components/site/Elements";
import Footer from "@/components/site/Footer";
import Navbar from "@/components/site/Navbar";
import Photo from "@/components/site/Photo";
import ScrollText from "@/components/site/ScrollText";
import Sitting from "@/components/site/Sitting";
import WayList from "@/components/site/WayList";
import { meditations } from "@/content/practices";
import { pageMetadata } from "@/lib/page-metadata";
import { alone, river } from "@/photos";

export const metadata = pageMetadata(
  "Why meditate, and how to begin",
  "Thousands of people will tell you to meditate. Nobody tells you why. Our answer, a 20-minute sitting with a bell, and eight ways to practise.",
  "/meditation",
);

export default function Meditation() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Cloth />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <section
          className="hero hero-ask window"
          data-cloth="loose"
          aria-labelledby="ask-heading"
        >
          <Woven className="hero-word">कस्त्वम्</Woven>
          <div className="hero-text">
            <h1 id="ask-heading">
              Thousands of people will tell you to meditate. Nobody tells you
              why.
            </h1>
            <div>
              <p>
                The word in the cloth is <i lang="sa-Latn">kas tvam</i>. It
                means “who are you?” That question is the why.
              </p>
              <div className="actions">
                <a className="button" href="#sit">
                  Sit for 20 minutes
                </a>
                <a className="link" href="#ways">
                  See eight ways to sit
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="panel letter-why" aria-label="Why meditate">
          <div className="wrap">
            <div className="thought">
              <h2>When you want nothing, everything wants you.</h2>
              <div>
                <p>
                  Chase a thing and it keeps its distance. You’ve seen it with
                  sleep, with cats and with people.
                </p>
                <p>
                  Patanjali wrote it into the Yoga Sutras: when a person has
                  truly stopped grasping at what isn’t theirs, every jewel comes
                  to them. Swami Vivekananda explained the line in 1896. “The
                  more you fly from nature,” he said, “the more she follows
                  you.”
                </p>
                <p>
                  Meditation is where you practise wanting nothing, a few
                  minutes at a time.
                </p>
              </div>
            </div>

            <div className="thread">
              <figure>
                <Photo
                  src={alone}
                  alt="One person, seen from behind, sitting on a rock beside a wide, bright river."
                  sizes="(max-width: 48rem) 90vw, 26rem"
                />
                <figcaption>
                  “Born again, dead again, asleep again in a mother’s womb.”
                  From Bhaja Govindam, the same poem that asks{" "}
                  <i lang="sa-Latn">kas tvam</i>.
                </figcaption>
              </figure>
              <ScrollText>
                Yes, there are many births. But in this life, in this skin, in
                this mind, in this shape and this situation, there is only one
                you.
              </ScrollText>
            </div>

            <div className="thought">
              <h2>How unique are you?</h2>
              <div>
                <p>
                  Nobody has ever stood exactly where you stand. Nobody else has
                  your mother’s laugh and your own particular worry about
                  Monday. There has been one of you, and there won’t be another.
                </p>
                <p>
                  You know your phone number, your blood group and what everyone
                  at work thinks of you. Have you met the one who knows all
                  that? To recognise yourself is the whole reason to sit.
                </p>
              </div>
            </div>
          </div>
        </section>

        <Sitting />

        <section
          className="panel begin letter-why"
          aria-label="What happens next"
        >
          <Photo
            className="photo-wide photo-river"
            src={river}
            alt="Small boats on the Ganga at Varanasi in pale morning mist."
            sizes="100vw"
          />
          <div className="wrap">
            <div className="thought">
              <h2>You will be bombarded with thoughts.</h2>
              <div>
                <p>
                  Let them come. They aren’t you. That is only your mind, doing
                  what minds do.
                </p>
                <p>
                  Somebody in there is watching the thoughts go by. Stay with
                  that one, breath after breath, and you’ll begin to see who has
                  been here all along.
                </p>
                <p className="promise">
                  You are divine, and we will make sure you find it.
                </p>
                <p>
                  <Link className="link" href="/reading/when-thoughts-come">
                    What to do when the thoughts come
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          className="panel ways"
          id="ways"
          aria-labelledby="ways-heading"
        >
          <div className="wrap">
            <div className="ways-side">
              <h2 id="ways-heading">Eight ways to sit</h2>
              <p>
                Try one for a week before you try another. The best one is the
                one you’ll do tomorrow.
              </p>
              <p>
                If sitting ever makes you feel worse, stop, open your eyes and
                tell someone. Here is{" "}
                <Link href="/reading/what-meditation-cannot-promise">
                  what meditation can’t promise
                </Link>
                .
              </p>
              <p>If your body won’t let you sit, start with the body.</p>
              <BookLink />
            </div>
            <div>
              <WayList
                ways={meditations}
                aside={(way) => <p className="way-time">Try {way.time}.</p>}
              />
              <p className="ways-more">
                Next, <Link href="/breathing">six breathing practices</Link>, or
                something from <Link href="/reading">the reading shelf</Link>.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer
        cloth
        closing={{
          word: "तत्त्वमसि",
          say: "tat tvam asi",
          meaning: "you are that",
          long: true,
        }}
      />
    </>
  );
}
