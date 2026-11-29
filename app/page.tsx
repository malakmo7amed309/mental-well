"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";


export default function Landing() {
  const router = useRouter();





  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">

      {/* HERO */}
      <div className="flex flex-col items-center justify-center text-center px-6 pt-24">

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-gray-800"
        >
          Understand Your Mental Health
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-gray-600 max-w-xl"
        >
          A smart assessment system that analyzes your mental well-being
          and gives you personalized insights instantly.
        </motion.p>

        {/* CTA */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => router.push("/assessment/test")}
          className="mt-8 px-6 py-3 bg-[#518d70]  text-white rounded-xl shadow-lg"
        >
          Start Assessment
        </motion.button>
      </div>

      {/* FEATURES */}
      <div className="mt-20 grid md:grid-cols-3 gap-6 px-10">

        {[
          {
            title: "Smart Analysis",
            desc: "AI-powered scoring system based on PHQ & GAD models.",
          },
          {
            title: "Instant Results",
            desc: "Get your mental health insights immediately after test.",
          },
          {
            title: "Progress Tracking",
            desc: "Track your emotional trends over time easily.",
          },
        ].map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow"
          >
            <h3 className="font-bold text-lg mb-2">{f.title}</h3>
            <p className="text-gray-600 text-sm">{f.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* FOOTER */}
      <div className="text-center mt-20 text-gray-400 text-sm pb-10">
        Mental Health Assessment System © 2026
      </div>

    </div>
  );
}