import { phqQuestions, gadQuestions } from "@/data/questions";

export const OPTION_POINTS: Record<string, number> = {
  "Not at all": 0,
  "Several days": 1,
  "More than half the days": 2,
  "Nearly every day": 3,
};

type Answers = Record<number, string>;

const sum = (answers: Answers, ids: number[]) =>
  ids.reduce((total, id) => total + (OPTION_POINTS[answers[id]] ?? 0), 0);

export const calculatePhq = (answers: Answers) => sum(answers, phqQuestions.map((q) => q.id));
export const calculateGad = (answers: Answers) => sum(answers, gadQuestions.map((q) => q.id));

// kept for older callers: the depression (PHQ-9) score
export const calculateScore = calculatePhq;

// Four levels for both tests: Minimal 0-4, Mild 5-9, Moderate 10-14, Severe 15 and above
export const phqLevel = (s: number) =>
  s <= 4 ? "Minimal" : s <= 9 ? "Mild" : s <= 14 ? "Moderate" : "Severe";

export const gadLevel = (s: number) =>
  s <= 4 ? "Minimal" : s <= 9 ? "Mild" : s <= 14 ? "Moderate" : "Severe";

export const levelColor = (level: string) =>
  ({ Minimal: "#22c55e", Mild: "#3b82f6", Moderate: "#f59e0b", Severe: "#ef4444" } as Record<string, string>)[level] ?? "#518D70";

// 0 to 100 combined severity of both questionnaires (not a clinical risk probability)
export const overallIndex = (phq: number, gad: number) =>
  Math.round(((phq / 27 + gad / 21) / 2) * 100);

export const needsCrisisNotice = (answers: Answers, phq: number, gad: number) =>
  (OPTION_POINTS[answers[9]] ?? 0) > 0 || phq >= 20 || gad >= 15;

export const isComplete = (answers: Answers) =>
  [...phqQuestions, ...gadQuestions].every((q) => answers[q.id]);
