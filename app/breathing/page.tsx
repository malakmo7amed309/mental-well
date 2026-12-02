"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";

export default function BreathingPage() {
  const [phase, setPhase] = useState<"Inhale" | "Exhale">("Inhale");
  const [count, setCount] = useState(4);
  const [minutes, setMinutes] = useState(1);
  const [session, setSession] = useState(60);
  const total = minutes * 60;

  const [running, setRunning] = useState(true);
  const [sleepMode, setSleepMode] = useState(false);
  const [voiceOn, setVoiceOn] = useState(false);

  const [afterMood, setAfterMood] = useState<string | null>(null);
  const [showMood, setShowMood] = useState(false);

  const [soundOn, setSoundOn] = useState(false);
  const audioCtx = useRef<AudioContext | null>(null);

  const messages = [
    "You are safe right now 🌿",
    "Let your shoulders relax",
    "Nothing to fix in this moment",
    "You are doing enough 💙",
    "Just follow your breath",
  ];

  const [msg, setMsg] = useState(messages[0]);

  // A soft two-note chime at each change, only if the visitor turns it on.
  const chime = (high: boolean) => {
    if (!soundOn) return;
    try {
      const Ctx = window.AudioContext || (window as any).webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx.current) audioCtx.current = new Ctx();
      const ctx = audioCtx.current;
      if (ctx.state === "suspended") ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = high ? 392 : 261.6;
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.9);
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1);
    } catch {
      // sound is a nicety; never break the exercise over it
    }
  };

  // MARK VISIT
  useEffect(() => {
    localStorage.setItem("visitedBreathing", "true");
  }, []);

  // VOICE GUIDE
  const speak = (text: string) => {
    if (!voiceOn || typeof window === "undefined") return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
  };

  // BREATH LOOP
  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      setPhase((prev) => {
        const next = prev === "Inhale" ? "Exhale" : "Inhale";

        chime(next === "Inhale");

        return next;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [running]);

  // COUNTDOWN
  useEffect(() => {
    if (!running) return;
    setCount(4);

    const timer = setInterval(() => {
      setCount((p) => (p > 1 ? p - 1 : 4));
    }, 1000);

    return () => clearInterval(timer);
  }, [phase, running]);

  // SESSION TIMER
  useEffect(() => {
    setSession(minutes * 60);
    setRunning(true);
    setShowMood(false);
    setAfterMood(null);
    const timer = setInterval(() => {
      setSession((s) => (s > 0 ? s - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [minutes]);

  // MESSAGE + VOICE
  useEffect(() => {
    const random = Math.floor(Math.random() * messages.length);
    setMsg(messages[random]);

    if (phase === "Inhale") {
      speak("Inhale slowly through your nose");
    } else {
      speak("Exhale gently through your mouth");
    }
  }, [phase, voiceOn]);

  // SHOW AFTER MOOD
  useEffect(() => {
    if (session === 0) {
      setRunning(false);
      setShowMood(true);

      confetti({
        particleCount:80,
        spread:70,
        origin:{y:0.6},
      });
    }
  }, [session]);

  const percent = (session / total) * 100;

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center px-6 text-center relative overflow-hidden transition-all duration-700
      ${
        sleepMode
          ? "bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white"
          : "bg-gradient-to-br from-green-50 via-blue-50 to-purple-50"
      }`}
    >

      <div className="absolute inset-0 overflow-hidden">
        <motion.div
        animate={{
          x:[0,80,0],
          y:[0,-50,0],
        }}
        transition={{
          duration:20,
          repeat:Infinity,
        }}

        className="absolute top-20 left-20 w-72 h-72 rounded-full bg-200-green/30 blur-3xl"
        />

        <motion.div
        animate={{
          x:[0,-60,0],
          y:[0,60,0],
        }}
        transition={{
          duration:25,
          repeat:Infinity,
        }}

        className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-200-green/30 blur-3xl"
        />
      </div>


      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-1 z-10">
        Breathing Exercise
      </h1>

      <p className="text-gray-500 mb-3 z-10">
        Follow the rhythm. No pressure.
      </p>

      {/* LENGTH */}
      <div className="z-10 mb-4 flex items-center gap-2 rounded-2xl bg-white/70 px-3 py-2 shadow-sm backdrop-blur-md">
        <span className="px-1 text-xs font-semibold uppercase tracking-wide text-gray-400">Length</span>
        {[1, 2, 3].map((m) => (
          <button
            key={m}
            onClick={() => { setMinutes(m); setShowMood(false); }}
            aria-pressed={minutes === m}
            className={`rounded-xl px-4 py-1.5 text-sm font-semibold transition ${
              minutes === m ? "bg-[#518d70] text-white shadow" : "text-[#3d5a4d] hover:bg-white"
            }`}
          >
            {m} min
          </button>
        ))}
      </div>

      {/* CONTROLS */}
      <div className="flex flex-wrap justify-center gap-3 mb-5 z-10">
        <button
          onClick={() => setSleepMode(!sleepMode)}
          className={`px-4 py-2 rounded-xl text-sm shadow ${
            sleepMode ? "bg-white text-black" : "bg-black text-white"
          }`}
        >
          {sleepMode ? "Light Mode☀️ " : "Dark Mode🌙 "}
        </button>
        <button
          onClick={() => setSoundOn(!soundOn)}
          aria-pressed={soundOn}
          className={`px-4 py-2 rounded-xl text-sm shadow ${
            soundOn ? "bg-[#518d70] text-white" : "bg-white text-gray-600"
          }`}
        >
          {soundOn ? "Soft sound on" : "Sound off"}
        </button>
      </div>

      {/* SESSION */}
      <div className="mb-5 bg-white/70 backdrop-blur-md px-5 py-3 rounded-2xl shadow-md z-10">
      <p className="text-sm font-medium text-gray-400">
        Session Time
      </p>

      <p className="text-lg font-bold text-[#518d70]">
        {Math.floor(session/60)}:
        {String(session%60).padStart(2,"0")}
      </p>
      </div>

      
      <br></br>



      {/* BREATHING VISUAL */}
      <div className="relative flex items-center justify-center z-10">

        {/* PROGRESS RING */}
        <svg className="absolute w-64 h-64">
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke={sleepMode ? "#444" : "#e5e7eb"}
            strokeWidth="6"
            fill="none"
          />
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke={sleepMode ? "#60a5fa" : "#10b981"}
            strokeWidth="6"
            fill="none"
            strokeDasharray={754}
            strokeDashoffset={754 - (percent / 100) * 754}
            strokeLinecap="round"
          />
        </svg>

        {/* BREATH CIRCLE */}
        <motion.div
        animate={running ? {
          scale: phase === "Inhale" ? 1.45 : 1.1,
          opacity:phase === "Inhale" ? 0.35 :0.15,
        } : { scale: 1, opacity: 0.1 }}
        transition={{ duration: running ? 4 : 0.6, ease: "easeInOut" }}
        className="absolute w-56 h-56 rounded-full bg-green-300 blur-3xl"
        />

        <motion.div
          animate={running ? {
            scale: phase === "Inhale" ? 1.25 : 0.95,
          } : { scale: 0.85 }}
          transition={{ duration: running ? 4 : 0.6, ease: [0.45,0,0.55,1] }}
          className={`w-52 h-52 rounded-full shadow-xl flex items-center justify-center text-xl font-semibold ${
            sleepMode
              ? "bg-gradient-to-r from-gray-700 to-gray-900 text-white"
              : "bg-gradient-to-r from-green-400 to-blue-500 text-white"
          }`}
        >
          {running ? phase : "Done"}
        </motion.div>
      </div>

      
      <br></br>



      {/* COUNT */}
      {running && (
      <motion.div
      key={count}
      initial={{scale:0.8,opacity:1}}
      animate={{scale:1,opacity:1}}
      transition={{duration:0.3}}
      className="mt-6 z-10"
      >
        <div className="w-16 h-16 rounded-full bg-white/70 backdrop-blur-md shadow-lg grid place-items-center flex-items-center gustify-center text-center">
          <p className="text-2xl font-bold text-[#518d70] leading-none m-o">
            {count}
          </p>
        </div>
      </motion.div>
      )}

      {/* MESSAGE */}
      <motion.p
        key={msg}
        initial={{
           opacity: 0 ,
           y:10,
          }}
        animate={{
           opacity: 1,
           y:0,
           }}
        transition={{
          duration:0.6,
        }}
        className="mt-4 text-sm text-gray-500 italic max-w-sm z-10"
      >
        {msg}
      </motion.p>

      {/* INSTRUCTION */}
      <p className="mt-3 text-gray-600 z-10">
        {!running
          ? "Session complete. Well done for taking the time."
          : phase === "Inhale"
            ? "Inhale slowly through your nose"
            : "Exhale gently through your mouth"}
      </p>

      {/* AFTER MOOD */}
      {showMood && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 z-10 bg-white/70 backdrop-blur-md p-5 rounded-2xl shadow-md"
        >
          <p className="text-sm text-gray-600 mb-3 font-medium">
            How do you feel now?
          </p>

          <div className="flex gap-3 justify-center">
            {[
              { label: "Better 😊", value: "better" },
              { label: "Same 😐", value: "same" },
              { label: "Worse 😔", value: "worse" },
            ].map((m) => (
              <button
                key={m.value}
                onClick={() => {
                  setAfterMood(m.value);
                  localStorage.setItem("lastBreathingMood", m.value);
                  try {
                    const raw = localStorage.getItem("breathingMoodHistory");
                    const list = raw ? JSON.parse(raw) : [];
                    list.push({ mood: m.value, date: new Date().toISOString(), minutes });
                    localStorage.setItem("breathingMoodHistory", JSON.stringify(list.slice(-30)));
                  } catch {}
                }}
                className={`px-4 py-2 rounded-xl text-sm shadow transition ${
                  afterMood === m.value
                    ? "bg-green-500 text-white"
                    : "bg-white"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {afterMood && (
            <p className="mt-3 text-xs text-gray-500">
              Thank you for checking in 💙
            </p>
          )}
        </motion.div>
      )}

      <p className="mt-6 text-xs text-gray-400 z-10">
        Just stay with your breath 💙
      </p>
    </div>
  );
}