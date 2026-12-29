/** Every source the articles rest on. Each link was opened on 26 December 2026. */
export type Source = {
  title: string;
  by: string;
  href: string;
  /** How it may be read or reused. */
  terms: string;
};

export const texts = {
  gita: {
    title: "The Song Celestial, or Bhagavad-Gita",
    by: "Translated by Edwin Arnold, 1885",
    href: "https://www.gutenberg.org/ebooks/2388",
    terms: "Public domain",
  },
  sutras: {
    title: "Raja Yoga, with Patanjali’s Yoga Sutras",
    by: "Swami Vivekananda, 1896",
    href: "https://en.wikisource.org/wiki/The_Complete_Works_of_Swami_Vivekananda/Volume_1/Raja-Yoga",
    terms: "Public domain",
  },
  hatha: {
    title: "Hatha Yoga Pradipika",
    by: "Svatmarama, translated by Pancham Sinh, 1914",
    href: "https://sacred-texts.com/book/hatha-yoga-pradipika",
    terms: "Public domain",
  },
  bhaja: {
    title: "Bhaja Govindam",
    by: "Adi Shankara, in Sanskrit",
    href: "https://sa.wikisource.org/wiki/भजगोविन्दम्",
    terms: "Public domain",
  },
  nirvana: {
    title: "Nirvana Shatkam",
    by: "Adi Shankara, in Sanskrit",
    href: "https://sa.wikisource.org/wiki/निर्वाणषट्कम्_(बृहत्स्तोत्ररत्नाकरान्तर्गतम्)",
    terms: "Public domain",
  },
  goraksha: {
    title: "Goraksha Shataka",
    by: "Attributed to Gorakhnath, in Sanskrit",
    href: "https://sa.wikisource.org/wiki/गोरक्षशतकम्_(हठयोगगोरक्षशतकम्)",
    terms: "Public domain",
  },
  chandogya: {
    title: "Chandogya Upanishad, chapter 6",
    by: "In Sanskrit",
    href: "https://sa.wikisource.org/wiki/छान्दोग्योपनिषद्/अध्यायः_६",
    terms: "Public domain",
  },
  anapanasati: {
    title: "Anapanasati Sutta: Mindfulness of Breathing",
    by: "Translated by Thanissaro Bhikkhu",
    href: "https://www.accesstoinsight.org/tipitaka/mn/mn.118.than.html",
    terms: "Free to read",
  },
} satisfies Record<string, Source>;

export const studies = {
  zaccaro: {
    title: "How Breath-Control Can Change Your Life",
    by: "Zaccaro and others, Frontiers in Human Neuroscience, 2018",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6137615/",
    terms: "Open access, CC BY",
  },
  russo: {
    title: "The Physiological Effects of Slow Breathing in the Healthy Human",
    by: "Russo and others, Breathe, 2017",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5709795/",
    terms: "Open access, CC BY-NC",
  },
  fincham: {
    title: "Effect of Breathwork on Stress and Mental Health",
    by: "Fincham and others, Scientific Reports, 2023",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9828383/",
    terms: "Open access, CC BY",
  },
  balban: {
    title: "Brief Structured Respiration Practices Enhance Mood",
    by: "Balban and others, Cell Reports Medicine, 2023",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9873947/",
    terms: "Open access, CC BY-NC-ND",
  },
  levinson: {
    title: "A Mind You Can Count On",
    by: "Levinson and others, Frontiers in Psychology, 2014",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4208398/",
    terms: "Open access, CC BY",
  },
  zelano: {
    title: "Nasal Respiration Entrains Human Limbic Oscillations",
    by: "Zelano and others, Journal of Neuroscience, 2016",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5148230/",
    terms: "Free to read",
  },
  killingsworth: {
    title: "A Wandering Mind Is an Unhappy Mind",
    by: "Killingsworth and Gilbert, Science, 2010",
    href: "https://dash.harvard.edu/handle/1/33431727",
    terms: "Free copy at Harvard",
  },
  kral: {
    title:
      "Absence of Structural Brain Changes from Mindfulness-Based Stress Reduction",
    by: "Kral and others, Science Advances, 2022",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9122316/",
    terms: "Open access, CC BY-NC",
  },
  goyal: {
    title: "Meditation Programs for Psychological Stress and Well-being",
    by: "Goyal and others, JAMA Internal Medicine, 2014",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4142584/",
    terms: "Free to read",
  },
  nccih: {
    title: "Meditation and Mindfulness: Effectiveness and Safety",
    by: "US National Center for Complementary and Integrative Health",
    href: "https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety",
    terms: "Public information",
  },
  nidra: {
    title: "Effects of Yoga Nidra on Stress, Anxiety, and Depression",
    by: "Ghai and others, Annals of the New York Academy of Sciences, 2026",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12917937/",
    terms: "Open access, CC BY",
  },
  bhramari: {
    title: "Effects of Bhramari Pranayama on Health",
    by: "Kuppusamy and others, Journal of Traditional and Complementary Medicine, 2018",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5755957/",
    terms: "Open access, CC BY-NC-ND",
  },
} satisfies Record<string, Source>;

export const guidance = {
  vikaspedia: {
    title: "Yoga for Pregnant Women",
    by: "Vikaspedia, Government of India",
    href: "https://en.vikaspedia.in/viewcontent/health/ayush/yoga-1/yoga-for-pregnant-women?lgn=en",
    terms: "Public information",
  },
  nhsHelp: {
    title: "Pregnancy Symptoms You Need to Get Help For",
    by: "NHS, United Kingdom",
    href: "https://www.nhs.uk/pregnancy/common-symptoms/pregnancy-symptoms-you-need-to-get-help-for/",
    terms: "Public information",
  },
  nhs: {
    title: "Exercise in Pregnancy",
    by: "NHS, United Kingdom",
    href: "https://www.nhs.uk/pregnancy/keeping-well/exercise/",
    terms: "Public information",
  },
} satisfies Record<string, Source>;
