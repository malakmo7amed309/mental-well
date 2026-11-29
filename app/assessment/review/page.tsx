"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { phqQuestions } from "@/data/questions";

export default function ReviewPage() {
  const router = useRouter();

  const [answers] = useState(() => {
    const saved = localStorage.getItem("answers");
    return saved ? JSON.parse(saved) : {};
  });

  const allAnswered = phqQuestions.every(
    (q) => answers[q.id]
  );

  const handleSubmit = () => {
    if (!allAnswered) return;

    const score = Object.values(answers).length * 2; // temporary if no calc util

    router.push(`/assessment/result?score=${score}`);
  };

  const goToQuestion = (index: number) => {
    router.push(`/assessment/test?go=${index}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      <h1 className="text-2xl font-bold mb-6">
        Review Your Answers
      </h1>

      <div className="space-y-4">
        {phqQuestions.map((q, index) => (
          <div
            key={q.id}
            onClick={() => goToQuestion(index)}
            className={`p-4 rounded-xl border cursor-pointer transition
              ${
                answers[q.id]
                  ? "bg-white border-gray-200"
                  : "bg-red-50 border-red-400"
              }
            `}
          >
            <p className="font-semibold">
              {q.question}
            </p>

            <p className="text-sm text-gray-500 mt-1">
              {answers[q.id] || "Not answered ❌"}
            </p>
          </div>
        ))}
      </div>

      <button
        onClick={handleSubmit}
        disabled={!allAnswered}
        className={`mt-8 w-full p-3 rounded-xl text-white font-semibold
          ${
            allAnswered
              ? "bg-green-500 hover:bg-green-600"
              : "bg-gray-400 cursor-not-allowed"
          }
        `}
      >
        Submit Assessment
      </button>

    </div>
  );
}