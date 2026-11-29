"use client";

import { useEffect,useState } from "react";
import { phqQuestions } from "../../data/questions";
import { options } from "@/data/options";
import { shuffle } from "@/utils/shuffle";
import ProgressBar from "@/components/ProgressBar";
import OptionButton from "@/components/OptionButton";
import { calculateScore } from "@/utils/score";
import { useRouter } from "next/navigation";

export default function AssessmentPage() {
const router = useRouter();
const [questions, setQuestions] = useState(phqQuestions);
const [mounted, setMounted] = useState(false);

useEffect(() => {
  setQuestions(shuffle(phqQuestions));
  setMounted(true);
}, []);


  
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  

  const handleAnswer = (value: string) => {
    const qId = questions[current].id;

    const newAnswers = { ...answers, [qId]: value };
    setAnswers(newAnswers);

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      const score = calculateScore(newAnswers);

      router.push(
        `/assessment/result?score=${score}`
      );
    }
  };

  if (!mounted) return null;

  const progress = ((current + 1) / questions.length) * 100;

  return (
    <div className="p-6">
      <ProgressBar value={progress} />

      <h2 className="mt-6">
        Question {current + 1} of {questions.length}
      </h2>

      <p className="mt-4 text-lg font-semibold">
        {questions[current].question}
      </p>

      <div className="mt-6 space-y-3">
        {options.map((opt) => (
          <OptionButton
            key={opt}
            text={opt}
            onClick={() => handleAnswer(opt)}
          />
        ))}
      </div>
    </div>
  );
}