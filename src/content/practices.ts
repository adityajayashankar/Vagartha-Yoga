/** The free practices on /meditation and /breathing. Sources are in docs/sources.md. */
export type Way = {
  id: string;
  word: string;
  say: string;
  meaning: string;
  title: string;
  when: string;
  steps: readonly string[];
  care?: string;
};

export const meditations: readonly (Way & { time: string })[] = [
  {
    id: "nose",
    word: "नासाग्र",
    say: "nāsāgra",
    meaning: "the tip of the nose",
    title: "Watch the breath at the nose",
    time: "20 minutes",
    when: "Start with this one. It needs nothing but a nose.",
    steps: [
      "Sit with your back upright and your hands at rest. A chair is fine.",
      "Close your eyes and breathe through your nose. Leave the breath as it is.",
      "Find the spot where you feel the air most. It is usually the rim of the nostrils, or just above the lip.",
      "Stay at that spot. Feel the air come in cool and go out warm.",
      "When you notice you’ve been thinking, come back for the next breath. That return is the practice.",
    ],
  },
  {
    id: "counting",
    word: "गणना",
    say: "gaṇanā",
    meaning: "counting",
    title: "Count the breath to nine",
    time: "10 minutes",
    when: "For a busy head that wants a job to do.",
    steps: [
      "Breathe as you normally would, with your eyes closed.",
      "Count one at the end of the first breath out, two at the end of the next, and so on up to nine.",
      "Start again from one.",
      "If you lose count, or find yourself at fourteen, go back to one.",
    ],
  },
  {
    id: "soham",
    word: "सोऽहम्",
    say: "so’ham",
    meaning: "I am that",
    title: "Listen for so’ham",
    time: "10 minutes",
    when: "For anyone who finds a sound easier to follow than a feeling.",
    steps: [
      "Sit quietly and listen to your own breath.",
      "As it comes in, hear the sound so. As it goes out, hear ham.",
      "Don’t say it aloud, and don’t hurry the breath to fit it.",
      "After a while, stop supplying the words and just listen.",
    ],
  },
  {
    id: "trataka",
    word: "त्राटक",
    say: "trāṭaka",
    meaning: "a steady gaze",
    title: "Look at a flame",
    time: "5 minutes",
    when: "For evenings, and for eyes tired of screens.",
    steps: [
      "Set a lamp at eye level, a little more than an arm’s length away and out of any draught.",
      "Rest your eyes on the tip of the flame. Blink whenever you need to.",
      "After a minute or two, close your eyes and watch the light that stays behind.",
      "When it fades, open your eyes and begin again. Three rounds are enough.",
    ],
    care: "Take out contact lenses first. Leave this one out if you have glaucoma or another eye condition, epilepsy, or migraines that light sets off. Never leave the flame alone.",
  },
  {
    id: "witness",
    word: "साक्षी",
    say: "sākṣī",
    meaning: "the witness",
    title: "Let the thoughts pass",
    time: "10 minutes",
    when: "For when you’ve sat for a few weeks and the breath feels familiar.",
    steps: [
      "Spend the first minute or two with your breath.",
      "Then let go of it, and wait for the next thought.",
      "When one arrives, name it in a single word: planning, remembering, worrying.",
      "Let it leave when it likes. Notice who was watching it.",
    ],
    care: "If a memory frightens you, open your eyes, feel your feet on the floor and stop. You can return another day, or not at all.",
  },
  {
    id: "maitri",
    word: "मैत्री",
    say: "maitrī",
    meaning: "friendliness",
    title: "Wish someone well",
    time: "10 minutes",
    when: "For the days you are angry, most of all with yourself.",
    steps: [
      "Bring to mind someone who is easy to love.",
      "Say to them silently: may you be well, may you be safe, may you be at peace.",
      "Say the same to yourself.",
      "Say it to someone you barely know, like the man at the corner shop.",
      "When you are ready, and only then, say it to someone you find difficult.",
    ],
  },
  {
    id: "nidra",
    word: "योगनिद्रा",
    say: "yoga-nidrā",
    meaning: "the sleep of yoga",
    title: "Lie down and travel the body",
    time: "20 minutes",
    when: "For when you’re too tired to sit.",
    steps: [
      "Lie on your back under a light sheet, with a pillow wherever you want one.",
      "Take your attention to your right thumb, then each finger, the palm, the wrist, the elbow, the shoulder.",
      "Go down the right side to the toes. Then travel the left side the same way.",
      "Move through your back, your belly, your chest and your face.",
      "Keep the body still and the mind moving. If you fall asleep, you needed to.",
    ],
    care: "In later pregnancy, lie on your side instead of flat on your back.",
  },
  {
    id: "walking",
    word: "चङ्क्रमण",
    say: "caṅkramaṇa",
    meaning: "walking to and fro",
    title: "Walk very slowly",
    time: "10 minutes",
    when: "For when sitting still feels impossible.",
    steps: [
      "Choose a clear path of ten or fifteen steps. Go barefoot if it’s safe.",
      "Walk at half your usual speed. Feel the heel land, then the sole, then the toes.",
      "At the end, stand still for one breath, then turn.",
      "When your mind goes somewhere else, stop. Start again with the next step.",
    ],
  },
];

export type Breath = Way & {
  pace: { inhale: number; exhale: number; breaths: number };
  /** What to do on each breath in and out. Two cues alternate, breath by breath. */
  cues: { in: readonly string[]; out: readonly string[] };
};

export const breaths: readonly Breath[] = [
  {
    id: "long",
    word: "रेचक",
    say: "recaka",
    meaning: "the breath out",
    title: "Longer out than in",
    when: "Before sleep, or after a hard conversation.",
    pace: { inhale: 4, exhale: 6, breaths: 6 },
    cues: { in: ["Breathe in"], out: ["Breathe out"] },
    steps: [
      "Breathe in through the nose while you count to four.",
      "Breathe out through the nose while you count to six.",
      "If six feels long, use three and four. The out-breath only has to be the longer one.",
    ],
  },
  {
    id: "even",
    word: "समवृत्ति",
    say: "sama-vṛtti",
    meaning: "even movement",
    title: "Even breath",
    when: "When you feel scattered and have work to do.",
    pace: { inhale: 4, exhale: 4, breaths: 8 },
    cues: { in: ["Breathe in"], out: ["Breathe out"] },
    steps: [
      "Breathe in through the nose while you count to four.",
      "Breathe out for the same count.",
      "Make the two halves alike: the same length, the same softness.",
    ],
  },
  {
    id: "full",
    word: "दीर्घ",
    say: "dīrgha",
    meaning: "long",
    title: "Three-part breath",
    when: "When you’ve been hunched over a desk or a baby.",
    pace: { inhale: 5, exhale: 5, breaths: 6 },
    cues: { in: ["Belly, ribs, chest"], out: ["Let it all go"] },
    steps: [
      "Rest one hand on your belly and one on your chest.",
      "Breathe in so the belly fills first, then the ribs, then the top of the chest.",
      "Breathe out from the top down. The belly empties last.",
    ],
  },
  {
    id: "ujjayi",
    word: "उज्जायी",
    say: "ujjāyī",
    meaning: "the victorious one",
    title: "Breath with a soft sound",
    when: "When the mind needs something to listen to.",
    pace: { inhale: 5, exhale: 5, breaths: 6 },
    cues: { in: ["In, with a whisper"], out: ["Out, like a far-off sea"] },
    steps: [
      "Open your mouth and breathe out as if to fog a mirror. Notice the back of your throat.",
      "Close your mouth and keep that same soft narrowing.",
      "Breathe in and out through the nose, just loud enough for you to hear.",
    ],
  },
  {
    id: "nadi",
    word: "नाडीशोधन",
    say: "nāḍī-śodhana",
    meaning: "clearing the channels",
    title: "One nostril at a time",
    when: "Before you sit to meditate.",
    pace: { inhale: 4, exhale: 6, breaths: 6 },
    cues: {
      in: ["In, left side", "In, right side"],
      out: ["Out, right side", "Out, left side"],
    },
    steps: [
      "Bring your right hand to your nose. The thumb closes the right side, the ring finger closes the left.",
      "Close the right. Breathe in through the left.",
      "Close the left. Breathe out through the right, then in through the right.",
      "Close the right. Breathe out through the left. That is one round.",
    ],
    care: "The old texts hold the breath between sides. We leave that out here. Skip this practice if your nose is blocked.",
  },
  {
    id: "bhramari",
    word: "भ्रामरी",
    say: "bhrāmarī",
    meaning: "the bee",
    title: "Hum like a bee",
    when: "When your thoughts are louder than the room.",
    pace: { inhale: 4, exhale: 6, breaths: 6 },
    cues: { in: ["Breathe in"], out: ["Hum"] },
    steps: [
      "Close your eyes and keep your lips together, with the teeth just apart.",
      "Breathe in through the nose.",
      "Hum on one low, easy note for the whole breath out. Feel it in your face.",
      "Stay quiet for a moment at the end before you breathe in again.",
    ],
  },
];
