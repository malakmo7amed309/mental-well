"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Stethoscope, Send, HeartHandshake } from "lucide-react";
import { getSession } from "@/lib/auth";

type Msg = { from: "bot" | "me"; text: string };

type Topic = { id: string; label: string; reply: string; steps: string[] };

const feelings = ["Good", "Okay", "Low", "Anxious", "Overwhelmed"];

const feelingReply: Record<string, string> = {
  Good: "I'm glad to hear that. It is worth noticing what is helping you today.",
  Okay: "Thank you for checking in. Okay days count too.",
  Low: "I'm sorry it feels heavy right now. Thank you for saying it out loud.",
  Anxious: "That sounds tiring. Anxious feelings are hard, and you are not weak for having them.",
  Overwhelmed: "That is a lot to carry. Let's slow down together, one small step at a time.",
};

const topics: Topic[] = [
  {
    id: "sad",
    label: "Feeling sad or empty",
    reply: "Feeling sad or empty can make everything seem far away. It is more common than people say, and it can ease with support.",
    steps: ["Drink some water and open a window or step outside for 5 minutes.", "Send a short message to one person you trust, even just 'hi'.", "Pick one very small task and do only that."],
  },
  {
    id: "worry",
    label: "Worry or panic",
    reply: "When worry spikes, the body goes into alarm mode. You can tell it to settle.",
    steps: ["Breathe in for 4, hold for 4, out for 6. Repeat 5 times.", "Name 5 things you can see and 4 things you can touch.", "Remind yourself: this feeling will pass, it is not danger."],
  },
  {
    id: "sleep",
    label: "Trouble sleeping",
    reply: "Poor sleep makes everything feel harder. A few gentle habits can help.",
    steps: ["Keep the same wake-up time every day.", "Put the phone away 30 minutes before bed.", "If you cannot sleep after 20 minutes, get up and do something quiet until you feel sleepy."],
  },
  {
    id: "stress",
    label: "Study or work stress",
    reply: "Pressure from study or work is real. You do not need to fix it all today.",
    steps: ["Write down everything on your mind, then pick the one thing for today.", "Work in 25-minute blocks with 5-minute breaks.", "Tell someone what is too much. Sharing the load helps."],
  },
  {
    id: "lonely",
    label: "Feeling lonely",
    reply: "Loneliness hurts, and it does not mean something is wrong with you.",
    steps: ["Reach out to one person today, a call is better than a text if you can.", "Spend a little time somewhere with other people around.", "Consider talking to a professional, they are used to exactly this."],
  },
];

const SAFETY =
  "If you feel you might hurt yourself or are in danger, call ambulance 123 or the mental health hotline 16328 now, or tell someone near you.";

const OPENING: Msg[] = [
  { from: "bot", text: "Hi, I'm the Mental Well support guide. I am not a person or a therapist. I can listen and share simple coping steps." },
  { from: "bot", text: "How are you feeling right now?" },
];

/** The chat is kept per person: the signed in email, or one shared guest slot in this browser. */
function chatKey() {
  const s = getSession();
  return "supportChat:" + (s?.email ? s.email.toLowerCase() : "guest");
}

export default function SupportPage() {
  const [msgs, setMsgs] = useState<Msg[]>(OPENING);
  const [stage, setStage] = useState<"feeling" | "topic" | "steps" | "done">("feeling");
  const [thinking, setThinking] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const keyRef = useRef<string>("supportChat:guest");

  // Bring back the conversation this person left, so nothing they wrote is lost.
  useEffect(() => {
    keyRef.current = chatKey();
    try {
      const raw = localStorage.getItem(keyRef.current);
      if (raw) {
        const saved = JSON.parse(raw);
        if (Array.isArray(saved?.msgs) && saved.msgs.length) setMsgs(saved.msgs);
        if (["feeling", "topic", "steps", "done"].includes(saved?.stage)) setStage(saved.stage);
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(keyRef.current, JSON.stringify({ msgs, stage, savedAt: new Date().toISOString() }));
    } catch {}
  }, [msgs, stage, loaded]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [msgs, thinking]);

  const say = (me: string, bots: string[], next: typeof stage) => {
    setMsgs((m) => [...m, { from: "me", text: me }]);
    setStage("done");
    setThinking(true);
    bots.forEach((b, i) => {
      setTimeout(() => {
        setMsgs((m) => [...m, { from: "bot", text: b }]);
        if (i === bots.length - 1) {
          setThinking(false);
          setStage(next);
        }
      }, 700 * (i + 1));
    });
  };

  const pickFeeling = (f: string) =>
    say(f, [feelingReply[f], "What is bothering you most? Pick the closest one."], "topic");

  const pickTopic = (t: Topic) =>
    say(t.label, [t.reply, "Here are a few small things you can try:\n\n" + t.steps.map((s, i) => `${i + 1}. ${s}`).join("\n"), "Would you like to talk to a professional, or go through another topic?"], "steps");

  const another = () => say("Another topic", ["Okay. What else is on your mind?"], "topic");

  const restart = () => {
    try { localStorage.removeItem(keyRef.current); } catch {}
    setMsgs([{ from: "bot", text: "Let's start again. How are you feeling right now?" }]);
    setStage("feeling");
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-2xl flex-col px-4 py-6">
      <div className="mb-3 flex items-center gap-2 text-[#1f3a33]">
        <HeartHandshake size={22} />
        <h1 className="text-xl font-bold">Support guide</h1>
      </div>

      <div role="note" className="mb-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">
        <p>{SAFETY}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <a href="tel:123" className="inline-flex items-center gap-1 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white"><Phone size={12} /> Emergency 123</a>
          <a href="tel:16328" className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-red-700 ring-1 ring-red-300"><Phone size={12} /> Hotline 16328</a>
          <Link href="/doctors" className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#1f3a33] ring-1 ring-[#2f7d6b]/40"><Stethoscope size={12} /> Doctors</Link>
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5" aria-live="polite">
        <AnimatePresence initial={false}>
          {msgs.map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2 text-sm leading-relaxed ${m.from === "me" ? "bg-[#2f7d6b] text-white" : "bg-[#eef4f0] text-gray-800"}`}>{m.text}</div>
            </motion.div>
          ))}
        </AnimatePresence>
        {thinking && (
          <div className="flex gap-1 px-2" aria-label="typing">
            {[0, 1, 2].map((d) => (
              <motion.span key={d} className="h-2 w-2 rounded-full bg-[#2f7d6b]/60" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: d * 0.15 }} />
            ))}
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {stage === "feeling" && feelings.map((f) => (
          <button key={f} onClick={() => pickFeeling(f)} className="rounded-full border border-[#2f7d6b] bg-white px-4 py-2 text-sm font-medium text-[#1f3a33] transition hover:bg-[#2f7d6b] hover:text-white">{f}</button>
        ))}
        {stage === "topic" && topics.map((t) => (
          <button key={t.id} onClick={() => pickTopic(t)} className="rounded-full border border-[#2f7d6b] bg-white px-4 py-2 text-sm font-medium text-[#1f3a33] transition hover:bg-[#2f7d6b] hover:text-white">{t.label}</button>
        ))}
        {stage === "steps" && (
          <>
            <Link href="/doctors" className="inline-flex items-center gap-2 rounded-full bg-[#2f7d6b] px-4 py-2 text-sm font-semibold text-white"><Stethoscope size={16} /> Talk to a professional</Link>
            <button onClick={another} className="inline-flex items-center gap-2 rounded-full border border-[#2f7d6b] bg-white px-4 py-2 text-sm font-medium text-[#1f3a33]"><Send size={14} /> Another topic</button>
            <Link href="/breathing" className="rounded-full border border-[#2f7d6b] bg-white px-4 py-2 text-sm font-medium text-[#1f3a33]">Breathing exercise</Link>
            <button onClick={restart} className="rounded-full px-4 py-2 text-sm text-gray-500 underline">Start over</button>
          </>
        )}
      </div>

      <p className="mt-4 text-center text-xs text-gray-500">
        This guide uses pre-written replies. It is not a replacement for a professional and it cannot diagnose anything.
      </p>
    </div>
  );
}
