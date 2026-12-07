export interface Role {
  role: string;
  org: string;
  place: string;
  dates: string;
  /** Bullet points (from the CV). */
  points: string[];
  /** Optional related link shown under the bullets, e.g. a publication. */
  link?: { label: string; href: string };
}

/** Newest first. */
export const experience: Role[] = [
  {
    role: 'PhD Researcher',
    org: 'Eindhoven University of Technology, AMOR/e Lab',
    place: 'Eindhoven, Netherlands',
    dates: 'Oct 2025 – present',
    points: [
      'Exploring Speech & Audio Language Models and developing efficient inference techniques to advance open Multimodal Generalist Foundation Models (MGFMs) within the EU-funded ELLIOT project.',
    ],
  },
  {
    role: 'Master Thesis Intern',
    org: 'NXP Semiconductors',
    place: 'Eindhoven, Netherlands',
    dates: 'Nov 2024 – Jul 2025',
    points: [
      'Worked on optimization of audio transformer-based models for speed and efficiency by token reduction. Designed and evaluated token pruning, merging, and novel hybrid methods for multiple models to reduce computation cost while maintaining performance.',
      'Achieved up to 50% reduction in compute with less than 2% performance loss, demonstrating scalable potential for optimizing large models (LMs).',
    ],
  },
  {
    role: 'Data Scientist I',
    org: 'Dun & Bradstreet Technologies & Data Services',
    place: 'Chennai, India',
    dates: 'Aug 2022 – Mar 2023',
    points: [
      'Engineered credit risk models to identify customers likely to default on loans. Applied regression and gradient boosting techniques for scorecard modeling, and analyzed large datasets using PySpark and MySQL.',
      'Improved bads capture rate by 5–8% through advanced modeling approaches.',
    ],
  },
  {
    role: 'Research Intern in Machine Learning',
    org: 'Woosong University',
    place: 'South Korea',
    dates: 'Jul – Oct 2021',
    points: [
      'Built a model to make wind-speed predictions more accurate over short time periods. Designed a hybrid model that captures both linear (ARIMA) and non-linear (LSTM) patterns in the data.',
      'Reduced forecasting error by up to 50% (MAPE) for short-term predictions compared to standalone models.',
    ],
    link: { label: 'Publication: Taylor & Francis, 2022', href: '/research/wind-forecasting/' },
  },
  {
    role: 'Data Science Intern',
    org: 'Nuclei Technologies',
    place: 'Mumbai, India',
    dates: 'Jun – Aug 2020',
    points: [
      'Analyzed medical records to find patterns that help predict patient health risks. Engineered features and explored the data using Pandas, NumPy, and Seaborn to guide model development.',
      'Built and tuned classification models (Logistic Regression, Random Forest, XGBoost), achieving 93% accuracy and 0.89 AUC-ROC in patient risk prediction.',
    ],
  },
];

export const teaching = [
  {
    role: 'Teaching Assistant',
    org: 'Machine Learning Engineering (master level), Eindhoven University of Technology',
    points: ['Assignments and lab sessions.'],
  },
];
