"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import { motion, AnimatePresence } from "framer-motion";

import { allQuestions } from "@/data/questions";
import { options } from "@/data/options";
import ProgressBar from "@/components/ProgressBar";
import OptionButton from "@/components/OptionButton";

const SECTION_TITLE = {
  phq: "Part 1 of 2: Mood (PHQ-9)",
  gad: "Part 2 of 2: Worry and anxiety (GAD-7)",
} as const;

export default function TestPage() {
  const router = useRouter();

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [mounted, setMounted] = useState(false);
  const [error, setError] = useState(false);
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const go = params.get("go");
    if (go !== null) {
      // coming back from the review page: keep the saved answers
      const saved = localStorage.getItem("answers");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setAnswers(JSON.parse(saved));
      const idx = Number(go);
      if (Number.isInteger(idx) && idx >= 0 && idx < allQuestions.length) setCurrent(idx);
    } else {
      localStorage.removeItem("answers");
    }
    setSignedIn(!!getSession());
    setMounted(true);
  }, []);

  if (!mounted) return null;

  if (!signedIn) {
    const next = encodeURIComponent("/assessment/test");
    return (
      <div className="grid min-h-[calc(100vh-64px)] place-items-center bg-gradient-to-br from-gray-50 via-green-50 to-blue-50 px-4 py-10">
        <div className="max-w-md rounded-3xl bg-white/85 p-8 text-center shadow-xl ring-1 ring-black/5">
          <h1 className="text-xl font-extrabold text-gray-800">Sign in to take the check-in</h1>
          <p className="mt-2 text-sm text-gray-600">
            The check-in is saved to your account so your results, your history and your report carry your name.
            Everything else in Mental Well stays open to you without an account.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href={`/login?next=${next}`} className="rounded-xl bg-[#2f7d6b] px-6 py-3 font-semibold text-white shadow transition hover:bg-[#276a5a]">Sign in</Link>
            <Link href={`/register?next=${next}`} className="rounded-xl border border-[#2f7d6b]/40 bg-white px-6 py-3 font-semibold text-[#276a5a] transition hover:bg-gray-50">Create an account</Link>
          </div>
          <p className="mt-5 text-xs text-gray-500">You will come straight back here after signing in.</p>
        </div>
      </div>
    );
  }

  const q = allQuestions[current];
  const total = allQuestions.length;

  const handleAnswer = (value: string) => {
    const updated = { ...answers, [q.id]: value };
    setAnswers(updated);
    localStorage.setItem("answers", JSON.stringify(updated));
    setError(false);
  };

  const handleNext = () => {
    if (!answers[q.id]) {
      setError(true);
      return;
    }
    if (current < total - 1) setCurrent(current + 1);
    else router.push("/assessment/review");
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-gray-50 via-green-50 to-blue-50 px-4 py-8">
      <div className="mx-auto max-w-xl">
        <div className="mb-5 text-center">
          <h1 className="text-2xl font-extrabold text-gray-800">Mental Health Check-in</h1>
          <p className="mt-1 text-sm text-gray-500">
            Over the <strong>last 2 weeks</strong>, how often have you been bothered by the following?
          </p>
        </div>

        <ProgressBar value={((current + 1) / total) * 100} />

        <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
          <span className="font-semibold text-[#276a5a]">{SECTION_TITLE[q.section]}</span>
          <span>Question {current + 1} of {total}</span>
        </div>

        <div className="mt-4 rounded-3xl bg-white/80 p-6 shadow-lg ring-1 ring-black/5 backdrop-blur">
          <AnimatePresence mode="wait">
            <motion.div
              key={q.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.2 }}
            >
              <h2 className="text-xl font-bold leading-snug text-gray-800">{q.question}</h2>
              <div className="mt-6 space-y-3">
                {options.map((opt) => (
                  <OptionButton key={opt} text={opt} onClick={() => handleAnswer(opt)} selected={answers[q.id] === opt} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {error && (
            <p role="alert" className="mt-4 animate-shake text-sm text-red-500">
              Please choose an answer before continuing
            </p>
          )}

          <div className="mt-8 flex justify-between">
            <button
              onClick={() => setCurrent(current - 1)}
              disabled={current === 0}
              className="rounded-xl bg-gray-100 px-5 py-2.5 font-medium text-gray-700 transition hover:bg-gray-200 disabled:opacity-40"
            >
              Back
            </button>
            <button onClick={handleNext} className="rounded-xl bg-[#2f7d6b] px-6 py-2.5 font-semibold text-white shadow transition hover:bg-[#276a5a]">
              {current === total - 1 ? "Review answers" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
