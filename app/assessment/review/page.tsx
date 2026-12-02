"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { allQuestions } from "@/data/questions";
import { isComplete } from "@/utils/score";
import { useLang } from "@/lib/i18n";

export default function ReviewPage() {
  const router = useRouter();
  const { t, lang } = useLang();
  const [answers, setAnswers] = useState<Record<number, string>>({});

  useEffect(() => {
    const saved = localStorage.getItem("answers");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAnswers(saved ? JSON.parse(saved) : {});
  }, []);

  const allAnswered = isComplete(answers);

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-gray-50 via-green-50 to-blue-50 px-4 py-8 dark:from-[#0f1714] dark:via-[#101b1a] dark:to-[#12141f]">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-1 text-2xl font-extrabold text-gray-800 dark:text-gray-100">{t("rv.title")}</h1>
        <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">{t("rv.hint")}</p>

        <div className="space-y-3">
          {allQuestions.map((q, index) => (
            <motion.button
              key={q.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(index * 0.02, 0.3) }}
              onClick={() => router.push(`/assessment/test?go=${index}`)}
              className={`w-full rounded-xl border p-4 text-start transition hover:shadow ${answers[q.id] ? "border-gray-200 bg-white dark:border-white/10 dark:bg-[#16211d]" : "border-red-400 bg-red-50 dark:bg-red-500/10"}`}
            >
              <p dir="auto" className="text-sm font-semibold text-gray-800 dark:text-gray-100">{index + 1}. {lang === "ar" ? q.ar : q.question}</p>
              <p dir="auto" className={`mt-1 text-sm ${answers[q.id] ? "text-[#276a5a] dark:text-[#8fd0b8]" : "text-red-500"}`}>
                {answers[q.id] || t("rv.notAnswered")}
              </p>
            </motion.button>
          ))}
        </div>

        <button
          onClick={() => allAnswered && router.push("/assessment/result")}
          disabled={!allAnswered}
          className="mt-8 w-full rounded-xl bg-[#2f7d6b] p-3.5 font-semibold text-white shadow transition hover:bg-[#276a5a] disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          {t("rv.see")}
        </button>
      </div>
    </div>
  );
}
