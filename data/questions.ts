export type Question = {
  id: number;
  question: string;
  section: "phq" | "gad";
};

// PHQ-9 (depression) and GAD-7 (anxiety). Both questionnaires are free to use.
export const phqQuestions: Question[] = [
  { id: 1, section: "phq", question: "Little interest or pleasure in doing things" },
  { id: 2, section: "phq", question: "Feeling down, depressed, or hopeless" },
  { id: 3, section: "phq", question: "Trouble falling or staying asleep, or sleeping too much" },
  { id: 4, section: "phq", question: "Feeling tired or having little energy" },
  { id: 5, section: "phq", question: "Poor appetite or overeating" },
  { id: 6, section: "phq", question: "Feeling bad about yourself, or that you are a failure or have let yourself or your family down" },
  { id: 7, section: "phq", question: "Trouble concentrating on things, such as reading or watching television" },
  { id: 8, section: "phq", question: "Moving or speaking so slowly that others could notice, or being so fidgety or restless that you move around a lot more than usual" },
  { id: 9, section: "phq", question: "Thoughts that you would be better off dead, or of hurting yourself in some way" },
];

export const gadQuestions: Question[] = [
  { id: 10, section: "gad", question: "Feeling nervous, anxious, or on edge" },
  { id: 11, section: "gad", question: "Not being able to stop or control worrying" },
  { id: 12, section: "gad", question: "Worrying too much about different things" },
  { id: 13, section: "gad", question: "Trouble relaxing" },
  { id: 14, section: "gad", question: "Being so restless that it is hard to sit still" },
  { id: 15, section: "gad", question: "Becoming easily annoyed or irritable" },
  { id: 16, section: "gad", question: "Feeling afraid, as if something awful might happen" },
];

export const allQuestions: Question[] = [...phqQuestions, ...gadQuestions];
