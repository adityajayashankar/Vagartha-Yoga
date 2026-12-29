import type { ReactNode } from "react";
import { guidance, studies, texts, type Source } from "./library";

export type Article = {
  slug: string;
  title: string;
  summary: string;
  /** Woven into the cloth at the top of the page. */
  word: string;
  say: string;
  meaning: string;
  cloth: "loose" | "taut" | "round" | "cradle";
  sources: readonly Source[];
  next: readonly [string, string];
  body: ReactNode;
};

function Shloka({
  children,
  english,
  from,
}: {
  children: string;
  english: string;
  from: string;
}) {
  return (
    <figure className="shloka">
      <blockquote lang="sa">{children}</blockquote>
      <figcaption>
        <p>“{english}”</p>
        <p>{from}</p>
      </figcaption>
    </figure>
  );
}

export const articles: readonly Article[] = [
  {
    slug: "a-wandering-mind",
    title: "Your mind is somewhere else almost half the time",
    summary: "Two psychologists measured it. Arjuna complained about it first.",
    word: "चञ्चलम्",
    say: "cañcalam",
    meaning: "restless",
    cloth: "loose",
    sources: [studies.killingsworth, studies.levinson, texts.gita],
    next: ["when-thoughts-come", "why-the-nose"],
    body: (
      <>
        <p>Before you opened this page, where was your mind?</p>
        <p>
          In 2010, Matthew Killingsworth and Daniel Gilbert of Harvard put that
          question to 2,250 people. An app on their phones asked it at random
          moments: what are you doing, what are you thinking about, how do you
          feel? For 46.9% of those moments, people were thinking about something
          other than what they were doing.
        </p>
        <p>
          They also felt worse when their minds were elsewhere. Whether the mind
          had wandered said more about a person’s mood than what the person was
          doing. The study can’t prove that wandering makes us unhappy, though
          the timing pointed that way.
        </p>
        <h2>Arjuna said it first</h2>
        <p>
          In the Bhagavad Gita, Krishna explains meditation, and Arjuna, the
          finest archer of his age, says he doubts he can do it.
        </p>
        <Shloka
          english="The mind is restless, Krishna. It is turbulent, strong and stubborn. I think it is as hard to hold as the wind."
          from="Bhagavad Gita 6.34"
        >
          चञ्चलं हि मनः कृष्ण प्रमाथि बलवद्दृढम् । तस्याहं निग्रहं मन्ये वायोरिव
          सुदुष्करम् ॥
        </Shloka>
        <p>
          Krishna agrees with him. The mind is hard to hold, he says, and it can
          be held, through practice and through letting go. His word for
          practice is <i lang="sa-Latn">abhyāsa</i>.
        </p>
        <h2>So can it be trained?</h2>
        <p>
          A little, it seems. In 2014, researchers at the University of
          Wisconsin–Madison had people spend four weeks counting their breaths,
          one to nine, again and again. Their minds wandered less than those of
          people who had trained their memory instead, or done nothing.
        </p>
        <p>
          Nine breaths takes about half a minute. You could count one round
          before you read anything else today.
        </p>
      </>
    ),
  },
  {
    slug: "why-the-nose",
    title: "Why the nose?",
    summary:
      "Of all the places to rest your attention, the texts keep choosing this one.",
    word: "नासाग्र",
    say: "nāsāgra",
    meaning: "the tip of the nose",
    cloth: "taut",
    sources: [texts.gita, studies.zelano, texts.anapanasati],
    next: ["twenty-one-thousand-breaths", "when-thoughts-come"],
    body: (
      <>
        <p>
          You could watch a candle, a sound or a god. Why would anyone choose
          the end of their own nose?
        </p>
        <p>
          It is always with you, for one thing. Something is always happening
          there. It asks for no belief and no equipment, and you can do it on a
          crowded train without anybody knowing.
        </p>
        <h2>The Gita asks for it twice</h2>
        <p>
          In the sixth chapter, Krishna tells Arjuna to hold his body, head and
          neck straight, and to look towards the tip of his own nose. In the
          fifth, he goes to the breath itself.
        </p>
        <Shloka
          english="Making even the breath that goes out and the breath that comes in, as they move within the nostrils."
          from="From Bhagavad Gita 5.27"
        >
          प्राणापानौ समौ कृत्वा नासाभ्यन्तरचारिणौ ॥
        </Shloka>
        <h2>What you’ll feel there</h2>
        <p>
          The air is cooler on its way in and warmer on its way out. The
          difference is faint, so you have to get quiet to notice it. Some
          breaths you’ll feel on one side only. Some you won’t feel at all, and
          then you wait for the next one.
        </p>
        <h2>What one laboratory saw</h2>
        <p>
          In 2016, researchers at Northwestern University recorded from inside
          the brains of a few people with epilepsy, who already had electrodes
          in place for their treatment. Activity rose and fell with each breath,
          in the areas that deal with smell, and also in those that deal with
          emotion and memory. When people breathed through the mouth, the
          pattern faded.
        </p>
        <p>
          It was a small study, and nobody in it was meditating. Still, it
          suggests that the nose sits closer to our feelings than we’d guess.
        </p>
      </>
    ),
  },
  {
    slug: "when-thoughts-come",
    title: "What to do when the thoughts come",
    summary: "They will come within a minute. Here is what to do about them.",
    word: "पुनः",
    say: "punaḥ",
    meaning: "again",
    cloth: "loose",
    sources: [texts.gita, studies.levinson],
    next: ["you-are-not-your-thoughts", "a-wandering-mind"],
    body: (
      <>
        <p>
          Sit for one minute and they arrive. The gas cylinder. The message you
          haven’t answered. A song from 1998. Most people decide at this point
          that they are bad at meditating, and stop.
        </p>
        <p>
          Nobody is bad at this. A mind makes thoughts the way a tongue makes
          saliva. You were never asked to stop it.
        </p>
        <h2>Four small steps</h2>
        <ol>
          <li>Notice that you’ve been thinking. You already have.</li>
          <li>Give it a one-word name, like planning or remembering.</li>
          <li>Feel the next breath at the tip of the nose.</li>
          <li>Do it again. You may do it fifty times in one sitting.</li>
        </ol>
        <Shloka
          english="Wherever the mind wanders, restless and unsteady, bring it back from there."
          from="From Bhagavad Gita 6.26"
        >
          यतो यतो निश्चरति मनश्चञ्चलमस्थिरम् । ततस्ततो नियम्यैतत् ॥
        </Shloka>
        <p>The verse doesn’t say “if” the mind wanders. It says “wherever”.</p>
        <h2>Things that make it harder</h2>
        <ul>
          <li>Trying to have no thoughts, which is itself a thought.</li>
          <li>Checking the time. Set a bell and forget the clock.</li>
          <li>
            Giving yourself marks. A sitting full of thoughts still counts.
          </li>
        </ul>
        <h2>When to stop</h2>
        <p>
          Boredom and an itchy nose are fine to sit through. Fear is different.
          If something frightens you or won’t let go, open your eyes, stand up
          and talk to someone. You can always come back.
        </p>
      </>
    ),
  },
  {
    slug: "you-are-not-your-thoughts",
    title: "You are not your thoughts",
    summary: "What a boy is said to have answered when asked who he was.",
    word: "शिवोऽहम्",
    say: "śivo’ham",
    meaning: "I am Shiva",
    cloth: "loose",
    sources: [texts.nirvana, texts.chandogya, texts.bhaja],
    next: ["when-thoughts-come", "what-meditation-cannot-promise"],
    body: (
      <>
        <p>
          The story goes that Adi Shankara was still a boy when he went looking
          for a teacher. He found one in a cave by a river. The teacher asked a
          simple question: who are you?
        </p>
        <p>
          The boy didn’t give his name, his village or his father’s name. He
          began by listing everything he was not.
        </p>
        <Shloka
          english="I am not the mind, the intellect, the ego or the memory. I am not hearing or taste, not smell or sight."
          from="From the Nirvana Shatkam, attributed to Adi Shankara"
        >
          मनोबुद्ध्यहङ्कारचित्तानि नाहं न च श्रोत्रजिह्वे न च घ्राणनेत्रे ।
        </Shloka>
        <p>
          He uses four words for what we call the mind. One is the part that
          reacts, one the part that decides, one the part that says “I”, and one
          the part that stores everything. He says he isn’t any of them. What is
          left, he says, is awareness and joy.
        </p>
        <h2>Try it for yourself</h2>
        <p>
          Close your eyes and wait for your next thought. Watch for it as you’d
          watch a door.
        </p>
        <p>
          Something came through. You saw it arrive, and perhaps you saw it
          leave. Whatever was watching was there before the thought and is still
          there now. That is what Shankara is pointing at.
        </p>
        <h2>Why it helps on an ordinary day</h2>
        <p>
          “I am a failure” feels like a fact when you are inside it. From one
          step back, it is a sentence that turned up at four in the afternoon.
          You can look at it, and you don’t have to obey it.
        </p>
      </>
    ),
  },
  {
    slug: "twenty-one-thousand-breaths",
    title: "21,600 breaths a day",
    summary: "The old yogis counted, and they were about right.",
    word: "हंसः",
    say: "haṁsaḥ",
    meaning: "the swan",
    cloth: "taut",
    sources: [texts.goraksha, studies.russo],
    next: ["slow-breathing", "why-the-nose"],
    body: (
      <>
        <p>
          An old Sanskrit manual of yoga, the Goraksha Shataka, says that every
          living being is chanting all day long without knowing it.
        </p>
        <Shloka
          english="With the sound ha it goes out, with the sound sa it comes in again. Haṁsa, haṁsa: this is the mantra the living being always repeats."
          from="Goraksha Shataka 42"
        >
          हकारेण बहिर्याति सकारेण विशेत्पुनः । हंसहंसेत्यमुं मन्त्रं जीवो जपति
          सर्वदा ॥
        </Shloka>
        <p>
          The next verse gives the number: 21,600 times in a day and a night.
          That works out to 15 breaths a minute. A modern review puts the usual
          range for adults at 10 to 20.
        </p>
        <h2>A swan, and then an answer</h2>
        <p>
          <i lang="sa-Latn">Haṁsa</i> also means swan, the bird that comes and
          goes and belongs nowhere. Say it over and over and the two halves
          change places. <i lang="sa-Latn">Haṁsa, haṁsa</i> becomes{" "}
          <i lang="sa-Latn">so’ham, so’ham</i>, which means “I am that”.
        </p>
        <p>
          The manual calls it the chant that nobody chants. You don’t have to
          learn it. You only have to overhear it.
        </p>
        <h2>Three hundred of them</h2>
        <p>
          At that pace, a sitting of 20 minutes is about 300 breaths. You will
          take the other 21,300 today without noticing one. Listen to a few.
        </p>
      </>
    ),
  },
  {
    slug: "slow-breathing",
    title: "What slow breathing does",
    summary:
      "The effects are real and fairly small. Here is what the studies found.",
    word: "प्राणायाम",
    say: "prāṇāyāma",
    meaning: "lengthening the breath",
    cloth: "taut",
    sources: [studies.russo, studies.zaccaro, studies.fincham, studies.balban],
    next: ["breathing-while-pregnant", "what-meditation-cannot-promise"],
    body: (
      <>
        <p>
          Left to itself, an adult body takes 10 to 20 breaths a minute. Slow
          breathing brings that down to somewhere between four and ten. It is
          the one part of this machinery you can take over by hand whenever you
          like.
        </p>
        <h2>In the body</h2>
        <p>
          Your heart quickens slightly as you breathe in and slows as you
          breathe out. Slow breathing makes that swing larger. A 2018 review
          brought together 15 studies and found this change along with shifts in
          brain rhythms. People also said they felt more relaxed, more alert and
          less anxious.
        </p>
        <h2>In the mood</h2>
        <p>
          In 2023, another team pooled 12 randomised trials with 785 adults.
          People who practised breathing exercises reported less stress than
          those who didn’t. The difference was small to medium, and most of the
          trials had weaknesses. It helps a little, for many people. Anyone who
          promises you more is running ahead of the evidence.
        </p>
        <h2>Which kind?</h2>
        <p>
          A Stanford trial gave people five minutes a day, for a month, of
          either mindfulness meditation or one of three breathing exercises.
          Everyone’s mood improved. It improved most with long, slow breaths
          out. If you can’t face meditating this week, five minutes of that is a
          fair swap.
        </p>
        <h2>How slow?</h2>
        <p>
          A 2017 review suggests six to ten breaths a minute as the best range,
          through the nose and low in the body. Every practice on our breathing
          page falls inside it. If you feel short of air, you’ve gone too slow
          for today.
        </p>
      </>
    ),
  },
  {
    slug: "how-to-sit",
    title: "How to sit when the floor hurts",
    summary: "Patanjali gave sitting one line. It doesn’t mention the lotus.",
    word: "आसन",
    say: "āsana",
    meaning: "a seat",
    cloth: "round",
    sources: [texts.sutras],
    next: ["when-thoughts-come", "why-the-nose"],
    body: (
      <>
        <p>
          Many people give up meditation because of their knees. They needn’t
          have. Here is all that the Yoga Sutras ask of a sitting posture:
        </p>
        <Shloka
          english="Posture is that which is firm and pleasant."
          from="Yoga Sutra 2.46, translated by Swami Vivekananda"
        >
          स्थिरसुखमासनम् ॥
        </Shloka>
        <p>
          Firm enough to stay awake, and pleasant enough to forget. Any seat
          that manages both will do.
        </p>
        <h2>On a chair</h2>
        <p>
          Put both feet flat on the floor, with a book under them if they don’t
          reach. Sit a little forward, so that your back holds itself up. If it
          tires, slide back and put a cushion behind your waist.
        </p>
        <h2>On the floor</h2>
        <p>
          Sit on the edge of a folded blanket, high enough that your hips are
          above your knees. If your knees hang in the air, push a cushion under
          each one. Any way of crossing your legs is fine.
        </p>
        <h2>Against a wall</h2>
        <p>
          Nobody is marking you. Sit with your back against the wall and your
          legs straight out, and put a pillow under your knees.
        </p>
        <h2>Then the rest of you</h2>
        <ul>
          <li>Let your hands lie wherever they’re heavy.</li>
          <li>Drop your shoulders. Then drop them again.</li>
          <li>Tuck your chin in very slightly.</li>
          <li>Unclench your teeth.</li>
        </ul>
        <p>
          If a foot goes to sleep, move it. If a knee hurts, change position. If
          you gave birth recently, sit however your doctor says you may, and the
          feeding chair is as good a seat as any.
        </p>
      </>
    ),
  },
  {
    slug: "breathing-while-pregnant",
    title: "Breathing while you’re pregnant",
    summary:
      "What to practise, what to leave alone, and when to call your doctor.",
    word: "गर्भ",
    say: "garbha",
    meaning: "the womb",
    cloth: "round",
    sources: [guidance.vikaspedia, guidance.nhs, guidance.nhsHelp],
    next: ["how-to-sit", "slow-breathing"],
    body: (
      <>
        <p>
          Ask your doctor before you begin any breathing practice, even a gentle
          one. Every pregnancy is different, and yours may have its own rules.
        </p>
        <h2>What suits most people</h2>
        <p>
          The Government of India’s guidance on yoga in pregnancy recommends the
          slow practices: deep breathing, alternate nostrils,{" "}
          <i lang="sa-Latn">ujjāyī</i> and <i lang="sa-Latn">bhrāmarī</i>. All
          of them are on our breathing page, without any holding of the breath.
        </p>
        <h2>What to leave alone</h2>
        <ul>
          <li>
            Holding your breath, called <i lang="sa-Latn">kumbhaka</i>
          </li>
          <li>
            Fast, forceful breathing, called <i lang="sa-Latn">bhastrikā</i>
          </li>
          <li>
            Pumping the belly, called <i lang="sa-Latn">kapālabhāti</i>
          </li>
        </ul>
        <p>
          The same guidance says to avoid all three. If a video tells you
          otherwise, the video doesn’t know you.
        </p>
        <h2>Make it comfortable</h2>
        <p>
          Sit up, with your back supported. The NHS advises against lying flat
          on your back for more than a few minutes in later pregnancy, because
          it can make you dizzy and isn’t good for the baby. Lie on your side
          instead. Shorten every count until it’s easy: in for three and out for
          four is plenty.
        </p>
        <h2>When to call</h2>
        <p>
          Stop if you feel dizzy, sick or breathless. Call your doctor straight
          away if you have bleeding, chest pain, a severe headache, breathing
          trouble that comes on suddenly, or a baby who is moving less than
          usual. Don’t wait to see if a breathing exercise helps.
        </p>
      </>
    ),
  },
  {
    slug: "what-meditation-cannot-promise",
    title: "What meditation can’t promise",
    summary: "We’d like you to meditate. We’d also like you to trust us.",
    word: "सत्य",
    say: "satya",
    meaning: "truth",
    cloth: "loose",
    sources: [studies.goyal, studies.kral, studies.nccih],
    next: ["slow-breathing", "you-are-not-your-thoughts"],
    body: (
      <>
        <p>
          Most pages about meditation only tell you the good parts. This one has
          the rest.
        </p>
        <h2>It may not change your brain in eight weeks</h2>
        <p>
          You’ve probably read that it does. In 2022, researchers scanned the
          brains of 218 people before and after. Some took a well-known
          eight-week mindfulness course, some took a different course, and some
          only waited. The scans showed no difference in structure between them.
        </p>
        <h2>It can feel bad</h2>
        <p>
          A 2020 review of 83 studies found that about 8% of people had an
          unwanted effect, most often anxiety or low mood. That is close to the
          figure for talking therapies. If sitting makes you feel worse, stop.
          Move your body, and tell someone. If it keeps happening, see a doctor.
        </p>
        <h2>It isn’t medicine</h2>
        <p>
          Don’t use it in place of treatment, and don’t put off an appointment
          because of it. The US health agency that studies these practices says
          the same.
        </p>
        <h2>What it can do</h2>
        <p>
          The most careful review we know of looked at 47 trials with 3,515
          people. It found moderate evidence that mindfulness programmes ease
          anxiety, low mood and pain. The improvement was modest, and no better
          than exercise or other active treatment.
        </p>
        <p>
          So why sit? For the reason no trial has measured. You have spent your
          whole life with one person, and you may never have been alone with
          them. That part you can only find out by closing your eyes.
        </p>
      </>
    ),
  },
];

export const findArticle = (slug: string) =>
  articles.find((article) => article.slug === slug);
