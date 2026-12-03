/**
 * Everything personal lives here. Edit freely.
 * Any value starting with "<TODO" is treated as unset and hidden on the site.
 */
export const profile = {
  name: 'Shreya Sajid',
  firstName: 'shreya',
  /** Used in the hero, under the big line. */
  tagline: 'PhD researcher at TU Eindhoven working on efficient speech & audio language models.',
  /** The big hero line (lowercase on purpose). */
  heroLine: 'I make audio language models',
  heroAccent: 'faster.',
  role: 'phd researcher · tu eindhoven',
  email: 's.sajid@tue.nl',
  location: 'Eindhoven, NL',

  links: {
    cv: '/cv/',
    github: 'https://github.com/ShreyaSajid',
    scholar: '<TODO: SCHOLAR_URL>',
    linkedin: '<TODO: LINKEDIN_URL>',
  },

  /** Spellings of your name to highlight in author lists. */
  authorNames: ['Shreya Sajid', 'S. Sajid', 'Sajid, Shreya'],

  /** Stacked large statements under the hero. */
  manifesto: [
    "big models shouldn't need big compute.",
    'most audio tokens are redundant. I try find the ones that matter.',
    'no retraining required: efficiency that works on the models people already use.',
    'open models, made faster, for everyone.',
  ],

  /** About section. Each string is a paragraph. */
  bio: [
    "I'm a PhD researcher in the AMOR/e Lab at Eindhoven University of Technology, working on speech and audio language models as part of the EU-funded ELLIOT project.",
    'My research asks how to make Large Audio Language Models cheaper and faster at inference time, mostly through training-free token compression: figuring out which of the hundreds of audio tokens a model actually needs, and dropping the rest without retraining anything. The goal is open multimodal foundation models that more people can afford to run.',
    'Before the PhD I did my MSc in Data Science & AI at TU/e, with a thesis at NXP Semiconductors on token reduction for audio transformers, and worked as a data scientist at Dun & Bradstreet. I also TA the Machine Learning Engineering course at TU/e.',
  ],
  photo: '/images/profile.jpeg',
  photoAlt: 'Portrait of Shreya Sajid',

  /** Footer one-liners. */
  currently: 'PhD researcher, AMOR/e Lab, TU Eindhoven',
  previously: 'NXP Semiconductors · Dun & Bradstreet',
};

export type Profile = typeof profile;
