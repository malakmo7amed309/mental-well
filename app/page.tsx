"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ClipboardCheck, LineChart, Wind, HeartHandshake } from "lucide-react";

const features = [
  { icon: ClipboardCheck, title: "Guided Assessment", desc: "Nine short questions based on the PHQ-9 screening questionnaire, one at a time, with a review step before you submit." },
  { icon: LineChart, title: "Clear Results", desc: "See your score, your level and simple next steps right after the test, and keep your history on your own device." },
  { icon: Wind, title: "Breathing Exercise", desc: "A calm guided breathing timer you can use any time you feel overwhelmed." },
  { icon: HeartHandshake, title: "Support & Resources", desc: "Helpful articles, videos and a list of mental health professionals when you want to talk to someone." },
];

const steps = [
  { n: "1", title: "Answer", desc: "Take the short questionnaire in about two minutes." },
  { n: "2", title: "Understand", desc: "Get your level with a plain explanation." },
  { n: "3", title: "Improve", desc: "Follow tips, breathe, and track your progress." },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 pt-14 md:grid-cols-2 md:pt-20">
        <div className="text-center md:text-left">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-3 inline-block rounded-full bg-[#2f7d6b]/10 px-4 py-1 text-sm font-semibold text-[#276a5a]">
            Free and private
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-extrabold leading-tight text-gray-800 md:text-5xl">
            Understand your mental health, one step at a time
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-4 max-w-xl text-lg text-gray-600 md:mx-0">
            A simple screening tool that helps you check in with yourself, understand your results and find support.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            <Link href="/assessment" className="rounded-xl bg-[#2f7d6b] px-7 py-3 font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-[#276a5a]">
              Start Assessment
            </Link>
            <Link href="/about" className="rounded-xl border border-[#2f7d6b]/40 bg-white/70 px-7 py-3 font-semibold text-[#276a5a] transition hover:bg-white">
              Learn more
            </Link>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="mx-auto w-full max-w-sm">
          <div className="breathe-soft rounded-[2rem] bg-white p-6 shadow-xl ring-1 ring-black/5">
            <Image src="/logo/icon.jpeg" alt="Mental Well illustration" width={670} height={690} priority className="h-auto w-full mix-blend-multiply" />
          </div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-6xl px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="rounded-2xl bg-white/80 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur">
              <f.icon className="mb-3 h-7 w-7 text-[#276a5a]" />
              <h3 className="mb-1 text-lg font-bold text-gray-800">{f.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16">
        <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">How it works</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="text-center">
              <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-[#2f7d6b] text-lg font-bold text-white">{s.n}</div>
              <h3 className="font-bold text-gray-800">{s.title}</h3>
              <p className="mt-1 text-sm text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mx-auto max-w-3xl px-6 pb-12 text-center text-sm text-gray-500">
        <p className="rounded-xl bg-white/70 p-4 ring-1 ring-black/5">
          Mental Well is a screening aid, not a medical diagnosis. If you feel unsafe or in crisis, contact local emergency services or a mental health professional right away.
        </p>
        <p className="mt-6">Mental Well © 2026</p>
      </footer>
    </div>
  );
}
