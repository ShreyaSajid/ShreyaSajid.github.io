export interface Role {
  role: string;
  org: string;
  place: string;
  dates: string;
  line: string;
}

/** Newest first. */
export const experience: Role[] = [
  {
    role: 'PhD Researcher',
    org: 'Eindhoven University of Technology, AMOR/e Lab',
    place: 'Eindhoven, NL',
    dates: 'Oct 2025 – present',
    line: 'Efficient inference for speech & audio language models in the EU ELLIOT project.',
  },
  {
    role: 'Master Thesis Intern',
    org: 'NXP Semiconductors',
    place: 'Eindhoven, NL',
    dates: 'Nov 2024 – Jul 2025',
    line: 'Token pruning and merging for audio transformers: up to 50% less compute with <2% performance loss.',
  },
  {
    role: 'Data Scientist I',
    org: 'Dun & Bradstreet',
    place: 'Chennai, IN',
    dates: 'Aug 2022 – Mar 2023',
    line: 'Credit-risk scorecard models with PySpark and MySQL; +5–8% bads capture rate.',
  },
  {
    role: 'Research Intern, ML',
    org: 'Woosong University',
    place: 'Daejeon, KR',
    dates: 'Jul – Oct 2021',
    line: 'Hybrid ARIMA–LSTM short-term wind-speed forecasting (published).',
  },
  {
    role: 'Data Science Intern',
    org: 'Nuclei Technologies',
    place: 'Mumbai, IN',
    dates: 'Jun – Aug 2020',
    line: 'Patient risk prediction (93% accuracy, 0.89 AUC).',
  },
];

export const teaching = [
  {
    role: 'Teaching Assistant',
    org: 'Machine Learning Engineering (MLE), TU Eindhoven',
    line: 'Assignments and lab sessions.',
  },
];
