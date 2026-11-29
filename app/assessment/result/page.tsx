"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { calculateScore } from "@/utils/score";
import { getAIInsights } from "../../../utils/ailnsights";
import { generateReport } from "@/utils/generateReport";

export default function ResultPage() {
  const [phqScore, setPhqScore] = useState(0);
  const [gadScore, setGadScore] = useState(0);
  const [animatedScore, setAnimatedScore] = useState(0);

  const [level, setLevel] = useState("Minimal");
  const [risk, setRisk] = useState(0);



  

  const savedRef = useState(false)[0];

  useEffect(() => {
    if (typeof window === "undefined") return;
  
    const saved = localStorage.getItem("answers");
    const answers = saved ? JSON.parse(saved) : {};
  
    const phq = calculateScore(answers);
    const gad = Math.floor(phq * 0.6);
  
    const computedLevel = getLevel(phq);
    const computedRisk = Math.round(((phq + gad) / 54) * 100);
  
    setPhqScore(phq);
    setGadScore(gad);
    setLevel(computedLevel);
    setRisk(computedRisk);
  
    // animation
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setAnimatedScore(i);
      if (i >= phq) clearInterval(interval);
    }, 20);
  
    // 🔥 HISTORY SAVE (FIXED)
    const newEntry = {
      id: Date.now(),
      score: phq,
      phq,
      gad,
      risk: computedRisk,
      level: computedLevel,
      date: new Date().toLocaleDateString(),
    };
  
    const old = JSON.parse(localStorage.getItem("history") || "[]");
  
    // منع التكرار (مهم جدًا)
    const alreadyExists = old.some(
      (item: any) =>
        item.score === newEntry.score &&
        item.date === newEntry.date
    );
  
    if (!alreadyExists) {
      localStorage.setItem(
        "history",
        JSON.stringify([newEntry, ...old])
      );
    }
  
    return () => clearInterval(interval);
  }, []);

  const getLevel = (score: number) => {
    if (score <= 4) return "Minimal";
    if (score <= 9) return "Mild";
    if (score <= 14) return "Moderate";
    return "Severe";
  };

  const getColor = () => {
    if (phqScore <= 4) return "#22c55e";
    if (phqScore <= 9) return "#3b82f6";
    if (phqScore <= 14) return "#f59e0b";
    return "#ef4444";
  };

  const normalizedScore = Math.round((phqScore / 27) * 100);
  const riskPercentage = Math.round(((phqScore + gadScore) / 54) * 100);

  const ai = getAIInsights(phqScore, riskPercentage);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-blue-100 p-6">

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/70 backdrop-blur-xl p-8 rounded-3xl shadow-xl w-full max-w-md text-center"
      >

        <h1 className="text-xl font-bold">
          Mental Health Result
        </h1>

        {/* SCORE */}
        <div className="mt-6 flex justify-center">
          <div
            className="w-32 h-32 rounded-full border-8 flex items-center justify-center"
            style={{ borderColor: getColor() }}
          >
            <span className="text-3xl font-bold">
              {animatedScore}
            </span>
          </div>
        </div>

        <p className="mt-4 text-lg font-semibold">
          {level}
        </p>

        {/* METRICS */}
        <div className="mt-6 space-y-2 text-sm text-gray-700">

          <div className="flex justify-between">
            <span>PHQ Score</span>
            <span className="font-bold">{phqScore}</span>
          </div>

          <div className="flex justify-between">
            <span>GAD Score</span>
            <span className="font-bold">{gadScore}</span>
          </div>

          <div className="flex justify-between">
            <span>Normalized</span>
            <span className="font-bold">{normalizedScore}%</span>
          </div>

          <div className="flex justify-between">
            <span>Risk</span>
            <span className="font-bold text-red-500">
              {riskPercentage}%
            </span>
          </div>

        </div>

        {/* AI INSIGHTS */}
        <div className="mt-6 p-4 bg-white rounded-xl shadow text-left">
          <h3 className="font-bold text-sm">{ai.title}</h3>
          <p className="text-xs text-gray-600 mt-1">{ai.message}</p>
          <p className="text-xs text-green-600 mt-2">{ai.action}</p>
        </div>

        {/* PDF BUTTON */}
        <button
          onClick={() =>
            generateReport({
              score: phqScore,
              level,
              risk,
              recommendation: ai.action,
            })
          }
          className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
        >
          Download PDF Report
        </button>

      </motion.div>

    </div>
  );
}