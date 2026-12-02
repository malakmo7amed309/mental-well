import { phqLevel, gadLevel } from "./score";

const ACTIONS: Record<string, string> = {
  Minimal: "Keep your routine, stay active and keep checking in with yourself.",
  Mild: "Try improving sleep, moving every day and talking to someone you trust.",
  Moderate: "Talking to a counselor or doctor could help. Try the breathing exercise too.",
  Severe: "Please reach out to a mental health professional soon. You do not have to handle this alone.",
};

export function getInsights(phq: number, gad: number) {
  const p = phqLevel(phq);
  const g = gadLevel(gad);
  const worst = ["Minimal", "Mild", "Moderate", "Severe"];
  const top = worst[Math.max(worst.indexOf(p), worst.indexOf(g))];
  return {
    title: top === "Minimal" ? "Stable mood" : `${top} symptoms`,
    message: `Your answers suggest ${p.toLowerCase()} depression symptoms and ${g.toLowerCase()} anxiety symptoms over the last 2 weeks.`,
    action: ACTIONS[top],
  };
}

// backward compatible name
export const getAIInsights = (score: number) => getInsights(score, 0);

/** Light, kind ideas that go with any result. Not advice and not clinical. */
const LIFT: Record<string, { line: string; habits: string[]; ideas: string[] }> = {
  Minimal: {
    line: "Look at you, checking in on yourself. That is a good habit to keep.",
    habits: ["Take a ten-minute walk after your next meal.", "Write down one thing that went well today.", "Drink a full glass of water before your phone in the morning."],
    ideas: ["Message a friend you have not spoken to in a while.", "Learn one small thing, a word, a recipe, a song on an instrument."],
  },
  Mild: {
    line: "Small, steady steps count. You do not need a big change to feel a bit lighter.",
    habits: ["Keep a regular bedtime for three nights in a row.", "Open a window or step outside for five minutes of daylight.", "Do one two-minute tidy-up of a small space."],
    ideas: ["Make your favourite drink slowly, without a screen.", "Plan one thing this week that you are looking forward to."],
  },
  Moderate: {
    line: "This is a heavy stretch, and being gentle with yourself is allowed. One small thing is enough today.",
    habits: ["Eat something warm and simple at a regular time.", "Try the breathing exercise for one minute.", "Text one person you trust, even just a hello."],
    ideas: ["Break one big task into the smallest first step, and only do that.", "Put on a calm playlist or a podcast while you do something easy."],
  },
  Severe: {
    line: "You took a hard step by answering honestly. You deserve care, and you do not have to carry this alone.",
    habits: ["Drink some water and sit somewhere comfortable for a minute.", "Try the one-minute breathing exercise.", "Tell someone near you how you are feeling, or ask them to sit with you."],
    ideas: ["Look at the Doctors page and pick one person to contact.", "For today, aim for one small kind thing for yourself, nothing more."],
  },
};

export function getLift(phq: number, gad: number) {
  const worst = ["Minimal", "Mild", "Moderate", "Severe"];
  const top = worst[Math.max(worst.indexOf(phqLevel(phq)), worst.indexOf(gadLevel(gad)))];
  return LIFT[top];
}
