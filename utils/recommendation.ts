import { getSeverity } from "./severity";

export const getRecommendation = (score: number, level: string) => {
  const severity = getSeverity(score);

  const messages: any = {
    Minimal: "You're doing well. Keep healthy habits.",
    Mild: "Try self-care and monitor your mood.",
    Moderate: "Consider talking to a professional.",
    "Moderately Severe": "Professional help is recommended.",
    Severe: "Please seek help immediately.",
  };

  return {
    severity,
    message: messages[severity],
  };
};