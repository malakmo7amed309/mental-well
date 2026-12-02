import { phqLevel, gadLevel } from "./score";
import {
  ACTIONS,
  INSIGHT_TITLE,
  insightMessage,
  LIFT,
  GOAL_STEP,
  RECHECK_STEP,
  PRO_STEP,
  OWN_STEP,
  LEARN_STEP,
  KEEP_STEP,
  type Lift,
  type StepBi,
} from "@/data/insights";
import type { Bi } from "@/data/supportGuide";

const ORDER = ["Minimal", "Mild", "Moderate", "Severe"];

const worstOf = (phq: number, gad: number) =>
  ORDER[Math.max(ORDER.indexOf(phqLevel(phq)), ORDER.indexOf(gadLevel(gad)))];

export function getInsights(phq: number, gad: number): { title: Bi; message: Bi; action: Bi } {
  const top = worstOf(phq, gad);
  return {
    title: INSIGHT_TITLE[top],
    message: insightMessage(phqLevel(phq), gadLevel(gad)),
    action: ACTIONS[top],
  };
}

export function getLift(phq: number, gad: number): Lift {
  return LIFT[worstOf(phq, gad)];
}

/** Three clear next steps, not a long list. Shaped by the level and the goal she picked. */
export function getSteps(phq: number, gad: number, goal?: string): StepBi[] {
  const top = worstOf(phq, gad);
  const pro = PRO_STEP(top === "Severe");
  const own = (goal && GOAL_STEP[goal]) || OWN_STEP;

  if (top === "Severe") return [pro, own, RECHECK_STEP];
  if (top === "Moderate") return [own, pro, RECHECK_STEP];
  if (top === "Mild") {
    const learn = own.href === "/resources" ? OWN_STEP : LEARN_STEP;
    return [own, learn, RECHECK_STEP];
  }
  return [own, KEEP_STEP, RECHECK_STEP];
}
