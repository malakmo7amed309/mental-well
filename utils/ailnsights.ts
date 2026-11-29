import { phqLevel, gadLevel } from "./score";

const ACTIONS: Record<string, string> = {
  Minimal: "Keep your routine, stay active and keep checking in with yourself.",
  Mild: "Try improving sleep, moving every day and talking to someone you trust.",
  Moderate: "Talking to a counselor or doctor could help. Try the breathing exercise too.",
  "Moderately Severe": "Professional support is recommended. Please consider booking an appointment soon.",
  Severe: "Please reach out to a mental health professional soon. You do not have to handle this alone.",
};

export function getInsights(phq: number, gad: number) {
  const p = phqLevel(phq);
  const g = gadLevel(gad);
  const worst = ["Minimal", "Mild", "Moderate", "Moderately Severe", "Severe"];
  const top = worst[Math.max(worst.indexOf(p), worst.indexOf(g))];
  return {
    title: top === "Minimal" ? "Stable mood" : `${top} symptoms`,
    message: `Your answers suggest ${p.toLowerCase()} depression symptoms and ${g.toLowerCase()} anxiety symptoms over the last 2 weeks.`,
    action: ACTIONS[top],
  };
}

// backward compatible name
export const getAIInsights = (score: number) => getInsights(score, 0);
