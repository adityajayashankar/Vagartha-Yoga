# Meditation, breathing and reading: sources

The pages at `/meditation`, `/breathing` and `/reading` are written in the site's own unsigned voice. The argument on `/meditation` is the owner's. The Sanskrit was checked against Sanskrit Wikisource and Swami Vivekananda's *Raja Yoga* on 26 December 2026. English versions of verses are our own unless a translator is named.

**Girija should read all of it before it goes live**, the practice steps and the pregnancy article above all. No clinician has reviewed it.

## Where the words live

| What | File |
| --- | --- |
| Eight meditations and six breaths, with their steps and cautions | `src/content/practices.ts` |
| Articles | `src/content/articles.tsx` |
| Books, studies and guidance, with links and licences | `src/content/library.ts` |

To add an article, add an entry to `articles`. It appears on `/reading`, gets its own page and joins the sitemap. Its `word` is woven into the cloth at the top.

## What each statement rests on

| Statement | Source |
| --- | --- |
| “When you want nothing, everything wants you.” | The owner's line, set beside Yoga Sutra 2.37 and Vivekananda's note on it. |
| “Born again, dead again”; “who are you?” | Bhaja Govindam, verses 21 and 23. |
| Breath within the nostrils; the tip of the nose | Bhagavad Gita 5.27 and 6.13. |
| The mind is as hard to hold as the wind; bring it back | Bhagavad Gita 6.34, 6.35 and 6.26. |
| “I am not the mind” | Nirvana Shatkam, verse 1. Its author is given by tradition. |
| 21,600 breaths; haṁsa | Goraksha Shataka 42 and 43. |
| “You are that” | Chandogya Upanishad 6. |
| Steady gaze; humming; alternate nostrils | Hatha Yoga Pradipika 2.31, 2.68 and 2.7 to 2.10. The text holds the breath; the site does not. |
| Minds wander 46.9% of the time | Killingsworth and Gilbert, 2010. |
| Breath counting reduces wandering | Levinson and others, 2014. |
| Nasal breathing and brain rhythms | Zelano and others, 2016. A few epilepsy patients, not meditators. |
| Slow breathing: body, mood, best range | Zaccaro 2018, Fincham 2023, Balban 2023, Russo 2017. |
| No change in brain structure after eight weeks | Kral and others, 2022. |
| About 8% of people have an unwanted effect | A 2020 review, as reported by the US NCCIH. |
| Modest help with anxiety, low mood and pain | Goyal and others, 2014. |
| Pregnancy: slow breathing, no retention, bhastrika or kapalabhati | Government of India, Vikaspedia. |
| Pregnancy: not flat on the back for long; warning signs | NHS. |

Studies are described in our own words and linked. None of their text is copied, since several licences do not allow adapted copies.

## The sitting

The bell is made in the browser by `src/lib/bell.ts`; there is no sound file. It is set in the audio clock when the sitting starts, so a background tab still rings on time. The page asks the phone to keep its screen on. If the phone sleeps anyway, the bell rings when it wakes. An iPhone on silent will not ring.
