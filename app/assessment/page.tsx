"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, ShieldCheck, Heart } from "lucide-react";

const GOALS = [
  { id: "sleep", label: "Sleep better", hint: "Rest and winding down" },
  { id: "stress", label: "Feel less stressed", hint: "Worry and tension" },
  { id: "mood", label: "Lift my mood", hint: "Energy and interest" },
] as const;

export default function AssessmentIntro() {
  const [goal, setGoal] = useState<string>(() => {
    if (typeof window === "undefined") return "";
    try { return localStorage.getItem("goal") || ""; } catch { return ""; }
  });

  const pick = (id: string) => {
    setGoal(id);
    try { localStorage.setItem("goal", id); } catch {}
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-gray-50 via-green-50 to-blue-50 px-4 pb-10 pt-10">
      <div className="mx-auto max-w-xl rounded-3xl bg-white/85 p-7 shadow-xl ring-1 ring-black/5 sm:p-9">
        <h1 className="text-center text-2xl font-extrabold text-gray-800">Before we begin</h1>
        <p className="mt-2 text-center text-sm text-gray-600">A calm, private check-in on how the last two weeks have felt.</p>

        <ul className="mt-6 space-y-3 text-sm text-gray-700">
          <li className="flex items-start gap-3"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#276a5a]" /><span>It takes about 3 minutes. 16 short questions, one at a time. You can go back.</span></li>
          <li className="flex items-start gap-3"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#276a5a]" /><span>It is a screening aid, not a diagnosis. Only a qualified professional can diagnose a condition.</span></li>
          <li className="flex items-start gap-3"><Heart className="mt-0.5 h-5 w-5 shrink-0 text-[#276a5a]" /><span>There are no right or wrong answers. Answer how it has really been.</span></li>
        </ul>

        <fieldset className="mt-7">
          <legend className="text-sm font-bold text-gray-800">What would you like to focus on? <span className="font-normal text-gray-500">(optional)</span></legend>
          <div className="mt-3 grid gap-1.5 sm:grid-cols-3 sm:gap-2" role="radiogroup">
            {GOALS.map((g) => (
              <button
                key={g.id}
                type="button"
                role="radio"
                aria-checked={goal === g.id}
                onClick={() => pick(goal === g.id ? "" : g.id)}
                className={`rounded-xl border px-3 py-2 text-left text-sm transition sm:py-3 ${goal === g.id ? "border-[#2f7d6b] bg-[#2f7d6b]/10 ring-1 ring-[#2f7d6b]" : "border-gray-200 bg-white hover:border-[#2f7d6b]/50"}`}
              >
                <span className="block font-semibold text-gray-800">{g.label}</span>
                <span className="hidden text-xs text-gray-500 sm:block">{g.hint}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-8 text-center">
          <Link href="/assessment/test" className="inline-block rounded-xl bg-[#2f7d6b] px-8 py-3 font-semibold text-white shadow transition hover:bg-[#276a5a]">Begin the check-in</Link>
          <p className="mt-3 text-xs text-gray-500">If you are in danger right now, call 123, or the mental health hotline 16328.</p>
        </div>
      </div>
    </div>
  );
}
