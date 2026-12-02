"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Download, Phone } from "lucide-react";

import { calculatePhq, calculateGad, phqLevel, gadLevel, levelColor, overallIndex, needsCrisisNotice, isComplete } from "@/utils/score";
import { getInsights, getLift, getSteps } from "@/utils/ailnsights";
import { LEVEL_NAME } from "@/data/insights";
import { getProfile } from "@/lib/auth";
import { generateReport } from "@/utils/generateReport";
import { getSession } from "@/lib/auth";
import { useLang } from "@/lib/i18n";

type Result = { phq: number; gad: number; crisis: boolean };

function Ring({ label, value, max, level, outOf }: { label: string; value: number; max: number; level: string; outOf: string }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const color = levelColor(level);
  return (
    <div className="flex flex-col items-center">
      <div className="relative h-36 w-36">
        <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
          <circle cx="60" cy="60" r={r} fill="none" stroke="#e5e7eb" strokeWidth="10" />
          <motion.circle
            cx="60" cy="60" r={r} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            animate={{ strokeDashoffset: c - (value / max) * c }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-extrabold text-gray-800 dark:text-gray-100">{value}</span>
          <span className="text-xs text-gray-400">{outOf} {max}</span>
        </div>
      </div>
      <p className="mt-3 font-bold text-gray-800 dark:text-gray-100">{label}</p>
      <span className="mt-1 rounded-full px-3 py-0.5 text-sm font-semibold text-white" style={{ background: color }}>{level}</span>
    </div>
  );
}

export default function ResultPage() {
  const { lang, t } = useLang();
  const [res, setRes] = useState<Result | null | "none">(null);

  useEffect(() => {
    const saved = localStorage.getItem("answers");
    const answers = saved ? JSON.parse(saved) : {};
    if (!isComplete(answers)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRes("none");
      return;
    }
    const phq = calculatePhq(answers);
    const gad = calculateGad(answers);
    const crisis = needsCrisisNotice(answers, phq, gad);
    setRes({ phq, gad, crisis });

    const date = new Date().toLocaleDateString();
    const entry = {
      id: Date.now(),
      score: phq,
      phq,
      gad,
      risk: overallIndex(phq, gad),
      level: phqLevel(phq),
      result: phqLevel(phq),
      gadLevel: gadLevel(gad),
      date,
    };
    const old = JSON.parse(localStorage.getItem("history") || "[]");
    const submitted = sessionStorage.getItem("lastSavedAnswers") === saved;
    if (!submitted) {
      localStorage.setItem("history", JSON.stringify([entry, ...old]));
      sessionStorage.setItem("lastSavedAnswers", saved ?? "");
    }
    if (phq <= 4 && gad <= 4) confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
  }, []);

  const tx = (bi: { en: string; ar: string }) => (lang === "ar" ? bi.ar : bi.en);

  if (res === null) return null;

  if (res === "none") {
    return (
      <div className="grid min-h-[calc(100vh-64px)] place-items-center bg-gradient-to-br from-green-50 to-blue-100 p-6 dark:from-[#0f1714] dark:to-[#101b24]">
        <div className="max-w-md rounded-3xl bg-white/80 p-8 text-center shadow-xl dark:bg-[#16211d]">
          <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">{t("r.noResults")}</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">{t("r.noResultsBody")}</p>
          <Link href="/assessment/test" className="mt-6 inline-block rounded-xl bg-[#2f7d6b] px-6 py-3 font-semibold text-white">{t("r.startAssessment")}</Link>
        </div>
      </div>
    );
  }

  const pl = phqLevel(res.phq);
  const gl = gadLevel(res.gad);
  const ins = getInsights(res.phq, res.gad);
  const lift = getLift(res.phq, res.gad);
  let goal = "";
  try { goal = localStorage.getItem("goal") || ""; } catch {}
  const steps = getSteps(res.phq, res.gad, goal);

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 px-4 py-10 dark:from-[#0f1714] dark:via-[#101b1a] dark:to-[#12141f]">
      <div className="mx-auto max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl bg-white/85 p-6 shadow-xl ring-1 ring-black/5 backdrop-blur sm:p-10 dark:bg-[#16211d]/90 dark:ring-white/10">
          <h1 className="text-center text-2xl font-extrabold text-gray-800 dark:text-gray-100">{t("r.title")}</h1>
          <p className="mt-1 text-center text-sm text-gray-500 dark:text-gray-400">{t("r.basedOn")}</p>

          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <Ring label={t("r.depression")} value={res.phq} max={27} level={tx(LEVEL_NAME[pl])} outOf={t("r.outOf")} />
            <Ring label={t("r.anxiety")} value={res.gad} max={21} level={tx(LEVEL_NAME[gl])} outOf={t("r.outOf")} />
          </div>

          {res.crisis && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} role="alert" className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-5 dark:border-red-500/30 dark:bg-red-500/10">
              <div className="flex items-center gap-2 font-bold text-red-700 dark:text-red-300"><Phone size={18} /> {t("r.crisisTitle")}</div>
              <p className="mt-2 text-sm text-red-800 dark:text-red-200">{t("r.crisisBody")}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href="/support" className="inline-flex items-center gap-2 rounded-full border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-700 dark:bg-transparent">{t("r.chatSupport")}</Link>
                <a href="tel:16328" className="inline-flex items-center gap-2 rounded-full border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-700 dark:bg-transparent"><Phone size={16} /> {t("r.call")}</a>
                <a href="tel:123" className="inline-flex items-center gap-2 rounded-full border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-700 dark:bg-transparent"><Phone size={16} /> {t("r.emergency")}</a>
              </div>
            </motion.div>
          )}

          {!res.crisis && (
            <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-300" data-testid="support-line">
              {t("r.supportA")}{" "}
              <Link href="/support" className="font-semibold text-[#1f3a33] underline underline-offset-2 dark:text-[#8fd0b8]">{t("r.chatSupport")}</Link>
              {t("r.supportB")}{" "}
              <a href="tel:16328" className="font-semibold text-[#1f3a33] underline underline-offset-2 dark:text-[#8fd0b8]">16328</a>{" "}
              {t("r.supportC")}
            </p>
          )}

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-8 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 dark:bg-white/5 dark:ring-white/10">
            <h2 className="font-bold text-gray-800 dark:text-gray-100">{tx(ins.title)}</h2>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{tx(ins.message)}</p>
            <p className="mt-2 text-sm font-medium text-[#1f3a33] dark:text-[#8fd0b8]">{tx(ins.action)}</p>
          </motion.div>

          <section className="mt-6" data-testid="next-steps" aria-labelledby="ns-h">
            <h2 id="ns-h" className="font-bold text-gray-800 dark:text-gray-100">{t("r.nextSteps")}</h2>
            <ol className="mt-3 grid gap-3 sm:grid-cols-3">
              {steps.map((st, i) => (
                <li key={i} className="flex flex-col rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 dark:bg-white/5 dark:ring-white/10">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-[#2f7d6b] text-sm font-bold text-white" aria-hidden>{i + 1}</span>
                  <h3 className="mt-2 font-semibold text-gray-800 dark:text-gray-100">{tx(st.title)}</h3>
                  <p className="mt-1 flex-1 text-sm text-gray-600 dark:text-gray-300">{tx(st.text)}</p>
                  <Link href={st.href} data-testid="step-link" className="mt-3 inline-flex text-sm font-semibold text-[#276a5a] underline underline-offset-2 dark:text-[#8fd0b8]">{tx(st.cta)}</Link>
                </li>
              ))}
            </ol>
          </section>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }} className="mt-6 rounded-2xl bg-[#2f7d6b]/10 p-5 ring-1 ring-[#2f7d6b]/15 dark:bg-[#2f7d6b]/15 dark:ring-[#2f7d6b]/30" data-testid="lift-card">
            <h2 className="font-bold text-[#1f3a33] dark:text-[#8fd0b8]">{t("r.liftTitle")}</h2>
            <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">{tx(lift.line)}</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#276a5a] dark:text-[#8fd0b8]">{t("r.habits")}</p>
                <ul className="mt-2 space-y-1.5 text-sm text-gray-700 dark:text-gray-300">
                  {lift.habits.map((h, i) => <li key={i} className="flex gap-2"><span aria-hidden>•</span><span>{tx(h)}</span></li>)}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#276a5a] dark:text-[#8fd0b8]">{t("r.ideas")}</p>
                <ul className="mt-2 space-y-1.5 text-sm text-gray-700 dark:text-gray-300">
                  {lift.ideas.map((h, i) => <li key={i} className="flex gap-2"><span aria-hidden>•</span><span>{tx(h)}</span></li>)}
                </ul>
              </div>
            </div>
            <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">{t("r.liftNote")}</p>
          </motion.div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => { const pr = getProfile(); generateReport({ phq: res.phq, gad: res.gad, phqLevel: pl, gadLevel: gl, recommendation: ins.action.en, name: pr.fullName || getSession()?.name, photo: pr.avatar, avatarId: pr.avatarId }); }}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2f7d6b] px-6 py-3 font-semibold text-white shadow transition hover:bg-[#276a5a]"
            >
              <Download size={18} /> {t("r.pdf")}
            </button>
            <Link href="/history" className="rounded-xl border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50 dark:border-white/15 dark:bg-transparent dark:text-gray-200">{t("r.history")}</Link>
          </div>

          <p className="mt-8 text-center text-xs text-gray-500 dark:text-gray-400">{t("r.disclaimer")}</p>
        </motion.div>
      </div>
    </div>
  );
}
