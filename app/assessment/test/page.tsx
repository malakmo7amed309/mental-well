"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

import { phqQuestions } from "@/data/questions";
import { options } from "@/data/options";
import { shuffle } from "@/utils/shuffle";
import ProgressBar from "@/components/ProgressBar";
import OptionButton from "@/components/OptionButton";

export default function TestPage() {
  const router = useRouter();

  const [questions, setQuestions] = useState<typeof phqQuestions>([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [mounted, setMounted] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    setQuestions(shuffle(phqQuestions));
    setMounted(true);
  }, []);

  if (!mounted || questions.length === 0) return null;

  const currentQuestion = questions[current];

  const handleAnswer = (value: string) => {
    const updated = {
      ...answers,
      [currentQuestion.id]: value,
    };

    setAnswers(updated);
    localStorage.setItem("answers", JSON.stringify(updated));
    setError(false);
  };

  const handleNext = () => {
    if (!answers[currentQuestion.id]) {
      setError(true);
      return;
    }

    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      router.push("/assessment/result");
    }
  };

  const handleBack = () => {
    if (current > 0) setCurrent(current - 1);
  };

  const progress = ((current + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6 flex flex-col justify-center">

      {/* HEADER */}
      <div className="text-center mb-4">
        <h1 className="text-xl font-bold">
          Mental Health Assessment
        </h1>
        <p className="text-sm text-gray-500">
          Please answer all questions
        </p>
      </div>

      <ProgressBar value={progress} />

      <p className="mt-6 text-sm text-gray-500">
        Question {current + 1} of {questions.length}
      </p>

      {/* QUESTION */}
      <AnimatePresence mode="wait">
        <motion.h2
          key={currentQuestion.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="mt-2 text-xl font-bold text-gray-800"
        >
          {currentQuestion.question}
        </motion.h2>
      </AnimatePresence>

      {/* OPTIONS */}
      <div className="mt-6 space-y-3">
        {options.map((opt) => (
          <OptionButton
            key={opt}
            text={opt}
            onClick={() => handleAnswer(opt)}
            selected={answers[currentQuestion.id] === opt}
          />
        ))}
      </div>

      {/* ERROR */}
      {error && (
        <p className="text-red-500 mt-4 text-sm">
          Please answer before continuing
        </p>
      )}

      {/* NAVIGATION */}
      <div className="flex justify-between mt-8">
        <button
          onClick={handleBack}
          disabled={current === 0}
          className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50"
        >
          Back
        </button>

        <button
          onClick={handleNext}
          className="px-4 py-2 bg-[#518d70]  text-white rounded-lg"
        >
          {current === questions.length - 1 ? "Submit" : "Next"}
        </button>
      </div>

    </div>
  );
}