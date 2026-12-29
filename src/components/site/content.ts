export const contact = {
  name: "Girija Jayashankar",
  email: "vagarthayoga@gmail.com",
  phone: "+91 89712 97242",
  phoneDigits: "918971297242",
  instagram: "https://www.instagram.com/yogawithgirija/",
  website: "https://vagarthayoga.com",
};

export const navigation = [
  { label: "Practices", href: "/#practices" },
  { label: "Meditation", href: "/meditation" },
  { label: "Breathing", href: "/breathing" },
  { label: "Reading", href: "/reading" },
  { label: "Girija", href: "/#girija" },
  { label: "Questions", href: "/#questions" },
];

/** Raghuvamsha 1.1, word by word. `phrase` is that word's part of the English. */
export const verse = [
  [
    {
      word: "वागर्थाविव",
      say: "vāgarthāv iva",
      phrase: "like a word and its meaning",
    },
    { word: "सम्पृक्तौ", say: "sampṛktau", phrase: "who are joined" },
    {
      word: "वागर्थप्रतिपत्तये",
      say: "vāgartha-pratipattaye",
      phrase: "so that I may understand both",
    },
  ],
  [
    { word: "जगतः", say: "jagataḥ", phrase: "of the world" },
    { word: "पितरौ", say: "pitarau", phrase: "the parents" },
    { word: "वन्दे", say: "vande", phrase: "I bow to" },
    {
      word: "पार्वतीपरमेश्वरौ",
      say: "pārvatī-parameśvarau",
      phrase: "Parvati and Shiva",
    },
  ],
] as const;

/** The order in which the phrases read as an English sentence. */
export const verseEnglish = [
  "I bow to",
  "Parvati and Shiva",
  "the parents",
  "of the world",
  "who are joined",
  "like a word and its meaning",
  "so that I may understand both",
] as const;

export const practices = [
  {
    id: "regular",
    cloth: "taut",
    word: "अभ्यास",
    say: "abhyāsa",
    meaning: "steady practice",
    when: "New to yoga, or coming back",
    title: "Regular yoga",
    copy: "You may be new to yoga, or coming back after years away. Girija starts with what your body can do today and builds from there, one class at a time.",
    note: "You don’t need to know a single posture before you start.",
  },
  {
    id: "prenatal",
    cloth: "round",
    word: "गर्भ",
    say: "garbha",
    meaning: "the womb",
    when: "Expecting a baby",
    title: "Prenatal yoga",
    copy: "The cloth makes room, and so does the practice. Each class is shaped around how far along you are and how you feel that day.",
    note: "Speak to your doctor before you begin, and tell Girija what they advised.",
  },
  {
    id: "postnatal",
    cloth: "cradle",
    word: "सूतिका",
    say: "sūtikā",
    meaning: "a new mother",
    when: "Recovering after birth",
    title: "Postnatal yoga",
    copy: "In many Indian homes, a baby’s first cradle is a sari hung from the ceiling. This practice is for the one who rocks it. You return to movement slowly, at a pace your recovery allows.",
    note: "Begin only when your doctor says you are ready.",
  },
] as const;

export const steps = [
  {
    title: "Send a message",
    copy: "Choose a practice and a time that suits you. WhatsApp opens with the message already written.",
  },
  {
    title: "Take a free class",
    copy: "Meet Girija online, try the practice and ask anything you like. See if it feels right.",
  },
  {
    title: "Agree what comes next",
    copy: "If you’d like to continue, settle the days, times and fees together before you go on.",
  },
] as const;

/**
 * Real students only. Add a reply here once the student has agreed to be quoted.
 * The section stays off the page while this list is empty.
 */
export const testimonials: {
  words: string;
  name: string;
  city: string;
  practice: string;
}[] = [];

export const faqs = [
  {
    question: "Can I join if I’ve never done yoga?",
    answer:
      "Yes. Tell Girija you’re new, and your first class will start from the beginning.",
  },
  {
    question: "What does it cost?",
    answer:
      "The first class is free. Message Girija for the fees after that, and agree them before you continue.",
  },
  {
    question: "Is it really one to one?",
    answer:
      "Yes. Vagartha is personal training, so you are the only student in your class.",
  },
  {
    question: "I live outside India. Will the times work?",
    answer:
      "Girija teaches students in India, the UAE, Canada and the USA. When you book, choose where you live and the site works out the time in India for you.",
  },
  {
    question: "Can I practise while I’m pregnant?",
    answer:
      "Ask your doctor first, because every pregnancy is different. Then share their advice with Girija before your first class.",
  },
  {
    question: "Does sending a message book the class?",
    answer:
      "Not yet. Your message starts the conversation. The class is booked once you and Girija have agreed on a time.",
  },
];
