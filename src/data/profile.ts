/**
 * Everything personal lives here. Edit freely.
 * Any value starting with "<TODO" is treated as unset and hidden on the site.
 */
export const profile = {
  name: 'Shreya Sajid',
  /** Used for the page description and social previews. */
  tagline: 'PhD candidate at TU Eindhoven working on efficient speech & audio language models.',
  /** Shown under your name at the top of the page. */
  role: 'Doctoral Researcher · AMOR/e Lab, Eindhoven University of Technology',
  email: 's.sajid@tue.nl',
  location: 'Eindhoven, NL',

  links: {
    github: 'https://github.com/ShreyaSajid',
    scholar: 'https://scholar.google.com/citations?user=S4cxGtsAAAAJ&hl=en',
    linkedin: 'https://www.linkedin.com/in/shreya-sajid/',
  },

  /** Spellings of your name to highlight in author lists. */
  authorNames: ['Shreya Sajid', 'S. Sajid', 'Sajid, Shreya'],

  /** Intro at the top of the page. Each string is a paragraph; write links as [text](url). */
  bio: [
    "Hi, I'm Shreya, a PhD researcher in the [AMOR/e Lab](https://amore-labs.github.io/website/) at Eindhoven University of Technology, supervised by [Joaquin Vanschoren](https://joaquinvanschoren.github.io/home/). I'm also affiliated with the [ELLIOT project](https://elliot-ai.eu/), a European research consortium working on multimodal foundation models.",
    "My research is about making large multimodal models faster and cheaper to run. These models are powerful, but they're expensive at inference time, largely because they process very long sequences of tokens. I develop methods that cut this cost while keeping performance intact. Right now I'm focusing on speech and audio language models, which handle tasks like understanding, describing and generating audio.",
    'Before my PhD I did my MSc in Data Science & AI at TU/e, with a thesis at NXP Semiconductors on token reduction for audio transformers, and worked as a data scientist at Dun & Bradstreet. I also TA the Machine Learning Engineering (master level) course at TU/e.',
  ],
  /** Web copy of profile-new.jpeg (same proportions), made by scripts/make-assets.mjs. */
  photo: '/images/profile-web.jpg',
  photoAlt: 'Portrait of Shreya Sajid',

  /** Footer one-liners. */
  currently: 'Doctoral Researcher, AMOR/e Lab, TU Eindhoven',
  previously: 'NXP Semiconductors · Dun & Bradstreet',
};

export type Profile = typeof profile;
