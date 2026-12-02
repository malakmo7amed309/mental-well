"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, ShieldCheck, Heart } from "lucide-react";
import { useLang } from "@/lib/i18n";

const GOALS = [
  { id: "sleep", label: "ai.g1", hint: "ai.g1h" },
  { id: "stress", label: "ai.g2", hint: "ai.g2h" },
  { id: "mood", label: "ai.g3", hint: "ai.g3h" },
] as const;

export default function AssessmentIntro() {
  const { t } = useLang();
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
        <h1 className="text-center text-2xl font-extrabold text-gray-800">{t("ai.title")}</h1>
        <p className="mt-2 text-center text-sm text-gray-600">{t("ai.sub")}</p>

        <ul className="mt-6 space-y-3 text-sm text-gray-700">
          <li className="flex items-start gap-3"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#276a5a]" /><span>{t("ai.p1")}</span></li>
          <li className="flex items-start gap-3"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#276a5a]" /><span>{t("ai.p2")}</span></li>
          <li className="flex items-start gap-3"><Heart className="mt-0.5 h-5 w-5 shrink-0 text-[#276a5a]" /><span>{t("ai.p3")}</span></li>
        </ul>

        <fieldset className="mt-7">
          <legend className="text-sm font-bold text-gray-800">{t("ai.goalQ")} <span className="font-normal text-gray-500">{t("ai.optional")}</span></legend>
          <div className="mt-3 grid gap-1.5 sm:grid-cols-3 sm:gap-2" role="radiogroup">
            {GOALS.map((g) => (
              <button
                key={g.id}
                type="button"
                role="radio"
                aria-checked={goal === g.id}
                onClick={() => pick(goal === g.id ? "" : g.id)}
                className={`rounded-xl border px-3 py-2 text-start text-sm transition sm:py-3 ${goal === g.id ? "border-[#2f7d6b] bg-[#2f7d6b]/10 ring-1 ring-[#2f7d6b]" : "border-gray-200 bg-white hover:border-[#2f7d6b]/50"}`}
              >
                <span className="block font-semibold text-gray-800">{t(g.label)}</span>
                <span className="hidden text-xs text-gray-500 sm:block">{t(g.hint)}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-8 text-center">
          <Link href="/assessment/test" className="inline-block rounded-xl bg-[#2f7d6b] px-8 py-3 font-semibold text-white shadow transition hover:bg-[#276a5a]">{t("ai.begin")}</Link>
          <p className="mt-3 text-xs text-gray-500">{t("ai.danger")}</p>
        </div>
      </div>
    </div>
  );
}
