"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, HeartHandshake, Wind, RotateCcw, MessageCircle, ShieldAlert } from "lucide-react";
import { getSession } from "@/lib/auth";
import { useLang } from "@/lib/i18n";
import {
  FEELINGS,
  FEELING_REPLY,
  TOPICS,
  jokes,
  CRISIS_MESSAGE,
  OPENING,
  ASK_TOPIC,
  AFTER_STEPS,
  ANOTHER,
  RESTART,
  type Bi,
  type GuideTopic,
} from "@/data/supportGuide";

type Msg = { from: "bot" | "me"; bi?: Bi; steps?: { en: string[]; ar: string[] } };

type Stage = "feeling" | "topic" | "steps" | "crisis" | "wait";

const STAGES: Stage[] = ["feeling", "topic", "steps", "crisis", "wait"];

const STEPS_INTRO: Bi = { en: "Here are a few small things you can try:", ar: "دي شوية حاجات صغيرة تقدر تجربها:" };
const ANOTHER_ME: Bi = { en: "Another topic", ar: "موضوع تاني" };

/** The chat is kept per person: the signed in email, or one shared guest slot in this browser. */
function chatKey() {
  const s = getSession();
  return "supportChat2:" + (s?.email ? s.email.toLowerCase() : "guest");
}

const opening = (): Msg[] => OPENING.map((bi) => ({ from: "bot" as const, bi }));

export default function SupportPage() {
  const { lang, t } = useLang();
  const [msgs, setMsgs] = useState<Msg[]>(opening);
  const [stage, setStage] = useState<Stage>("feeling");
  const [thinking, setThinking] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const keyRef = useRef<string>("supportChat2:guest");

  // Bring back the conversation this person left, so nothing they read is lost.
  useEffect(() => {
    keyRef.current = chatKey();
    try {
      const raw = localStorage.getItem(keyRef.current);
      if (raw) {
        const saved = JSON.parse(raw);
        if (Array.isArray(saved?.msgs) && saved.msgs.length) setMsgs(saved.msgs);
        if (STAGES.includes(saved?.stage)) setStage(saved.stage);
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

  /** Push the person's choice, then the guide's replies one after another. */
  const say = (mine: Bi, bots: Msg[], next: Stage) => {
    setMsgs((m) => [...m, { from: "me", bi: mine }]);
    setStage("wait");
    setThinking(true);
    bots.forEach((b, i) => {
      setTimeout(() => {
        setMsgs((m) => [...m, b]);
        if (i === bots.length - 1) {
          setThinking(false);
          setStage(next);
        }
      }, 650 * (i + 1));
    });
  };

  const pickFeeling = (id: string) => {
    const f = FEELINGS.find((x) => x.id === id);
    if (!f) return;
    say(f.label, [{ from: "bot", bi: FEELING_REPLY[f.id] }, { from: "bot", bi: ASK_TOPIC }], "topic");
  };

  const pickTopic = (topic: GuideTopic) => {
    const replies: Msg[] = [{ from: "bot", bi: topic.reply }];

    // The light branch may show one of Malak's jokes. Nothing funny ever
    // appears on the crisis path, which is handled separately below.
    if (topic.light && jokes.length) {
      replies.push({ from: "bot", bi: jokes[Math.floor(Math.random() * jokes.length)] });
    }

    replies.push({ from: "bot", bi: STEPS_INTRO });
    replies.push({ from: "bot", steps: topic.steps });
    replies.push({ from: "bot", bi: AFTER_STEPS });

    say(topic.label, replies, "steps");
  };

  const another = () => say(ANOTHER_ME, [{ from: "bot", bi: ANOTHER }], "topic");

  const restart = () => {
    try { localStorage.removeItem(keyRef.current); } catch {}
    setMsgs([{ from: "bot", bi: RESTART }]);
    setStage("feeling");
  };

  /**
   * The crisis path. One message, the two numbers, no topics, no jokes and no
   * branching. It is reachable from every stage of the chat.
   */
  const unsafe = () => {
    setMsgs((m) => [
      ...m,
      { from: "me", bi: { en: "I feel unsafe right now", ar: "حاسس إني مش في أمان دلوقتي" } },
      { from: "bot", bi: CRISIS_MESSAGE },
    ]);
    setThinking(false);
    setStage("crisis");
  };

  const text = (bi?: Bi) => (bi ? (lang === "ar" ? bi.ar : bi.en) : "");

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-2xl flex-col px-4 py-6">
      <div className="mb-3 flex items-center gap-2 text-[#1f3a33]">
        <HeartHandshake size={22} />
        <h1 className="text-xl font-bold">{t("sup.title")}</h1>
      </div>

      <div role="note" className="mb-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">
        <p>{t("sup.safety")}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <a href="tel:123" className="inline-flex items-center gap-1 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white"><Phone size={12} /> {t("sup.emergency")}</a>
          <a href="tel:16328" className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-red-700 ring-1 ring-red-300"><Phone size={12} /> {t("sup.hotline")}</a>
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5" aria-live="polite">
        <AnimatePresence initial={false}>
          {msgs.map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2 text-sm leading-relaxed ${m.from === "me" ? "bg-[#2f7d6b] text-white" : "bg-[#eef4f0] text-gray-800"}`}>
                {m.steps ? (
                  <div className="space-y-1.5">
                    {(lang === "ar" ? m.steps.ar : m.steps.en).map((s, k) => (
                      <div key={k}>
                        <span className="font-semibold tabular-nums">{k + 1}.</span> {s}
                      </div>
                    ))}
                  </div>
                ) : (
                  text(m.bi)
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {thinking && (
          <div className="flex gap-1 px-2" aria-label={t("sup.typing")}>
            {[0, 1, 2].map((d) => (
              <motion.span key={d} className="h-2 w-2 rounded-full bg-[#2f7d6b]/60" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: d * 0.15 }} />
            ))}
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {stage === "feeling" && FEELINGS.map((f) => (
          <button key={f.id} onClick={() => pickFeeling(f.id)} className="rounded-full border border-[#2f7d6b] bg-white px-4 py-2 text-sm font-medium text-[#1f3a33] transition hover:bg-[#2f7d6b] hover:text-white">{text(f.label)}</button>
        ))}

        {stage === "topic" && TOPICS.map((topic) => (
          <button key={topic.id} onClick={() => pickTopic(topic)} className="rounded-full border border-[#2f7d6b] bg-white px-4 py-2 text-sm font-medium text-[#1f3a33] transition hover:bg-[#2f7d6b] hover:text-white">{text(topic.label)}</button>
        ))}

        {stage === "steps" && (
          <>
            <a href="tel:16328" className="inline-flex items-center gap-2 rounded-full bg-[#2f7d6b] px-4 py-2 text-sm font-semibold text-white"><Phone size={16} /> {t("sup.talk")}</a>
            <Link href="/breathing" className="inline-flex items-center gap-2 rounded-full border border-[#2f7d6b] bg-white px-4 py-2 text-sm font-medium text-[#1f3a33]"><Wind size={14} /> {t("sup.breathing")}</Link>
            <button onClick={another} className="inline-flex items-center gap-2 rounded-full border border-[#2f7d6b] bg-white px-4 py-2 text-sm font-medium text-[#1f3a33]"><MessageCircle size={14} /> {t("sup.another")}</button>
            <button onClick={restart} className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-gray-500 underline"><RotateCcw size={14} /> {t("sup.startOver")}</button>
          </>
        )}

        {stage !== "crisis" && (
          <button onClick={unsafe} className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-red-300 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100 sm:w-auto">
            <ShieldAlert size={14} /> {t("sup.unsafe")}
          </button>
        )}
      </div>

      <p className="mt-4 text-center text-xs text-gray-500">{t("sup.disclaimer")}</p>
    </div>
  );
}
