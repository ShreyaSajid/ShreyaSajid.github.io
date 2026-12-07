export interface Degree {
  degree: string;
  school: string;
  dates: string;
  note?: string;
}

/** Newest first. */
export const education: Degree[] = [
  {
    degree: 'Doctor of Philosophy, Artificial Intelligence',
    school: 'Eindhoven University of Technology, AMOR/e Lab',
    dates: 'Oct 2025 – present',
  },
  {
    degree: 'Master of Science, Data Science & Artificial Intelligence',
    school: 'Eindhoven University of Technology',
    dates: '2023 – 2025',
    note: 'Thesis with NXP Semiconductors, grade 9.5/10',
  },
  {
    degree: 'Bachelor of Engineering, Computer Science & Engineering',
    school: 'Anna University (Loyola-ICAM College of Engineering and Technology), Chennai',
    dates: '2018 – 2022',
    note: 'Thesis 10/10 · Best Graduating Student Award, CSE 2022',
  },
];
