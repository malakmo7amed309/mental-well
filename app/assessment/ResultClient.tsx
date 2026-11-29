"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { getRecommendation } from "@/utils/recommendation";
import { levelTheme } from "@/utils/theme";

export default function ResultClient() {
  const params = useSearchParams();

  const score = Number(params.get("score") || 0);
  const level = (params.get("level") || "standard") as keyof typeof levelTheme;

  const { severity, message } = getRecommendation(score, level);
  const theme = levelTheme[level];


  const [animatedScore, setAnimatedScore] = useState(0);

      useEffect(() => {
      let i = 0;
  const interval = setInterval(() => {
    i++;
    setAnimatedScore(i);
    if (i >= score) clearInterval(interval);
  }, 20);

  return () => clearInterval(interval);
}, [score]);




  return (
    <div
      className={`min-h-screen flex items-center justify-center bg-gradient-to-br ${theme.bg} p-6`}
    >
      {/* Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-xl bg-white/70 backdrop-blur-xl rounded-3xl p-6 shadow-xl"
      >
        {/* Title */}
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-2xl font-bold text-center"
        >
          Your Mental Health Result
        </motion.h1>

        {/* SCORE CIRCLE */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center my-6"
        >
          <div
            className="w-32 h-32 rounded-full flex items-center justify-center border-8"
            style={{ borderColor: theme.accent }}
          >
            <span className="text-2xl font-bold">{score}</span>
          </div>
        </motion.div>

        {/* Severity Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <span
            className="px-4 py-1 rounded-full text-white font-semibold"
            style={{ backgroundColor: theme.accent }}
          >
            {severity}
          </span>
        </motion.div>

        {/* Message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-center text-gray-700"
        >
          {message}
        </motion.p>

        {/* Recommendation Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6 p-4 rounded-2xl bg-white shadow-md"
        >
          <h3 className="font-semibold mb-2">Recommendations</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>✔ Maintain healthy sleep routine</li>
            <li>✔ Practice breathing exercises</li>
            <li>✔ Talk to someone you trust</li>
          </ul>
        </motion.div>
      </motion.div>
    </div>
  );
}