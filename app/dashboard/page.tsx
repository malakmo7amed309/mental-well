"use client";
import { useEffect, useState } from "react";
import MoodTracker from "@/components/MoodTracker";
import { mentalHealthTips } from "@/data/tips";
import { motivationalQuotes } from "@/data/quotes";
import { getDashboardInsight } from "@/utils/dashboardInsights";
import { getAIDashboardInsight } from "../../utils/aiDashboard";
import { moodTrendLine, scoreTrendLine } from "@/utils/trendLine";
import Link from "next/link";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import Companion from "@/components/Companion";
import { useLang } from "@/lib/i18n";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function Dashboard() {
  const { t, lang } = useLang();
  const [history, setHistory] = useState<any[]>([]);
  const [randomTip, setRandomTip] = useState("");
  const [randomQuote, setRandomQuote] = useState("");
  const [mounted, setMounted] = useState(false);
  const [lastBreathingMood,setLastBreathingMood]=useState<string | null>(null);
  const [breathingHistory,setBreathingHistory]=useState<any[]>([]);
  const [visitedBreathing, setVisitedBreathing] = useState(false);
  const [visitedResources, setVisitedResources] = useState(false);
  const [streak, setStreak] = useState(0);
  const [aiInsight, setAiInsight] = useState<any>(null);
  const [moodHistory,setMoodHistory] = useState<any[]>([]);
  const [hasMood,setHasMood] = useState<boolean>(false);
  const [journalCount, setJournalCount] = useState(0);


 

 

  
  useEffect(() => {
    
    const mood = localStorage.getItem("lastBreathingMood");
    setLastBreathingMood(mood);
    try {
      const rawBh = localStorage.getItem("breathingMoodHistory");
      setBreathingHistory(rawBh ? JSON.parse(rawBh) : []);
    } catch { setBreathingHistory([]); }


    const savedMoodHistory = localStorage.getItem("moodHistory");
    if (savedMoodHistory) {
    setMoodHistory(JSON.parse(savedMoodHistory));
    }

    try {
      const rawJournal = localStorage.getItem("journal");
      const list = rawJournal ? JSON.parse(rawJournal) : [];
      setJournalCount(Array.isArray(list) ? list.length : 0);
    } catch { setJournalCount(0); }
    

    // LOAD DATA
    const saved = localStorage.getItem("history");
    const parsed = saved ? JSON.parse(saved) : [];

    setHistory(parsed);

    setRandomTip(
      mentalHealthTips[Math.floor(Math.random() * mentalHealthTips.length)]
    );

    setRandomQuote(
      motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]
    );

    setHasMood(!!localStorage.getItem("todayMood"));
    setVisitedBreathing(localStorage.getItem("visitedBreathing") === "true");
    setVisitedResources(localStorage.getItem("visitedResources") === "true");

    const lastVisit = localStorage.getItem("lastVisit");
    const today = new Date().toDateString();

    let savedStreak = Number(localStorage.getItem("streak") || "0");

    if (lastVisit !== today) {
      savedStreak += 1;
      localStorage.setItem("streak", String(savedStreak));
      localStorage.setItem("lastVisit", today);
    }

    setStreak(savedStreak);
    setMounted(true);
  }, []);



  // SMART INSIGHT
  useEffect(() => {
    if (history.length > 0) {
      setAiInsight(getAIDashboardInsight(history, lang));
    }
  }, [history]);



  // CONFETTI
  useEffect(() => {
    if (!mounted || !aiInsight) return;

    if (aiInsight?.mood === "positive") {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  }, [mounted, aiInsight]);

  if (!mounted) return null;

  const safeHistory = history ?? [];
  // New results are saved to the front of the list, so read the trend oldest first.
  const ordered = [...safeHistory].reverse();
  const scoreOf = (h: any) => Number(h?.phq ?? h?.score ?? 0);

  const avg =
    ordered.reduce((acc, h) => acc + scoreOf(h), 0) /
    (ordered.length || 1);

  const latest = ordered[ordered.length - 1];
  const previous = ordered[ordered.length - 2];

  const insight = getDashboardInsight(scoreOf(latest), scoreOf(previous), lang);

  

  
  //  DYNAMIC STATUS CARD
  const getStatus = (score: number) => {
    if (score <= 4) {
      return {
        key: "minimal",
        label: lang === "ar" ? "بسيط" : "Minimal",
        message: lang === "ar" ? "انت كويس، كمّل تسجيل حالتك 💙" : "You’re doing okay, keep checking in 💙",
        color: "border-green-500",
        bg: "bg-green-50",
      };
    }

    if (score <= 9) {
      return {
        key: "mild",
        label: lang === "ar" ? "خفيف" : "Mild",
        message: lang === "ar" ? "بتتحسن، والخطوات الصغيرة بتفرق 🌱" : "You’re improving, small steps matter 🌱",
        color: "border-blue-500",
        bg: "bg-blue-50",
      };
    }

    if (score <= 14) {
      return {
        key: "moderate",
        label: lang === "ar" ? "متوسط" : "Moderate",
        message: lang === "ar" ? "خد بالك من نفسك، انت مش لوحدك 🤍" : "Take care of yourself, you’re not alone 🤍",
        color: "border-yellow-500",
        bg: "bg-yellow-50",
      };
    }

    return {
      key: "severe",
      label: lang === "ar" ? "شديد" : "Severe",
      message: lang === "ar" ? "انت تستاهل دعم. جرّب التنفّس أو اتكلم مع حد 🫂" : "You deserve support. Try breathing or talk to someone 🫂",
      color: "border-red-500",
      bg: "bg-red-50",
    };
  };



  const status = getStatus(scoreOf(latest));


  const moodCounts = moodHistory.reduce(
    (acc: any, item: any) => {
      acc[item.mood] = (acc[item.mood] || 0) + 1;
      return acc;
    },
    {}
  );
  
  const moodValueMap: any = {
    "Very Bad": 1,
    Bad: 2,
    Okay: 3,
    Good: 4,
    Great: 5,
  };
  

  const moodChartData = moodHistory.map((item: any) => ({
    date: item.date,
    mood: moodValueMap[item.mood] || 3,
  }));

  const moodLine = moodTrendLine(moodChartData.map((d: any) => d.mood), lang);
  const scoreLine = scoreTrendLine(ordered.map((h: any) => scoreOf(h)), lang);

  
  const lastMood =
    moodHistory.length > 0
      ? moodHistory[moodHistory.length - 1].mood
      : t("d.noMood");
  


  const mostCommonMood =
    Object.keys(moodCounts).length > 0
      ? Object.keys(moodCounts).reduce((a, b) =>
          moodCounts[a] > moodCounts[b] ? a : b
        )
      : t("d.noData");




      const moodColors: any = {
        Great: "bg-green-100 text-green-700",
        Good: "bg-emerald-100 text-emerald-700",
        Okay: "bg-yellow-100 text-yellow-700",
        Bad: "bg-orange-100 text-orange-700",
        "Very Bad": "bg-red-100 text-red-700",
      };
      
      const moodEmoji: any = {
        Great: "😊",
        Good: "🙂",
        Okay: "😐",
        Bad: "☹️",
        "Very Bad": "😞",
      };
      
      const currentMoodColor =
        moodColors[lastMood] || "bg-gray-100 text-gray-700";



        const moodBgMap: any = {
          Great: "bg-gradient-to-r from-green-50 to-emerald-100",
          Good: "bg-gradient-to-r from-emerald-50 to-green-100",
          Okay: "bg-gradient-to-r from-yellow-50 to-orange-100",
          Bad: "bg-gradient-to-r from-orange-50 to-red-100",
          "Very Bad": "bg-gradient-to-r from-red-50 to-rose-100",
        };




       


        const baseCard = "bg-white p-4 rounded-xl shadow border-l-4 border-green-400"



        


    
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-5xl">

      {/* TITLE */}
      <motion.h1 className="text-2xl font-bold mb-6">
        {t("d.title")}
      </motion.h1>

      {/* STREAK */}
      <div className="bg-[#2f7d6b1A] p-4 rounded-2xl shadow mb-6">
        <p className="font-bold">
          {t("d.streak")}: {streak} {streak === 1 ? t("d.day") : t("d.days")}
        </p>
        <p className="text-sm text-gray-600">
          {t("d.noUndo")}
        </p>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow">
          <p>{t("d.total")}</p>
          <p className="text-2xl font-bold">{safeHistory.length}</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p>{t("d.avg")}</p>
          <p className="text-2xl font-bold">{avg.toFixed(1)}</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p>{t("d.latest")}</p>
          <p className="text-2xl font-bold">{ordered.length ? scoreOf(latest) : 0}</p>
        </div>
      </div>

      




      {/* COMPANION */}
      <div className="mb-6">
        <Companion />
      </div>

      {/*  DYNAMIC STATUS CARD */}
      {safeHistory.length === 0 ? (
        <div className="p-5 rounded-2xl shadow mb-6 border-l-4 border-[#2f7d6b] bg-white">
          <h2 className="font-bold">{t("d.noResult")}</h2>
          <p className="text-sm text-gray-700 mt-1">
            Take the short check-in and your score, level and history will appear here.
          </p>
          <Link
            href="/assessment"
            className="inline-block mt-3 text-[#276a5a] underline text-sm"
          >
            Start the check-in →
          </Link>
        </div>
      ) : (
      <div className={`p-5 rounded-2xl shadow mb-6 border-l-4 ${status.color} ${status.bg}`}>
        <h2 className="font-bold">{status.label}</h2>
        <p className="text-sm text-gray-700 mt-1">{status.message}</p>

        {status.key === "severe" && (
          <Link
            href="/breathing"
            className="inline-block mt-3 text-[#276a5a] underline text-sm"
          >
            {t("d.breathingLink")} →
          </Link>
        )}
      </div>
      )}

      {/* SMART INSIGHT */}
      {safeHistory.length > 0 && (
      <div className="bg-white p-5 rounded-2xl shadow mb-6">
        <h2 className="font-bold">
          {aiInsight?.title || "Smart insight"}
        </h2>
        <p className="text-sm text-gray-600 mt-1">
          {aiInsight?.message || "Keep going💙"}
        </p>
      </div>
      )}



      {/* QUOTE + TIP */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white p-5 rounded-2xl shadow">
          <h2>{t("d.quote")}</h2>
          <p className="italic text-gray-600">"{randomQuote}"</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <h2>{t("d.tip")}</h2>
          <p>{randomTip}</p>
        </div>
      </div>

      {/* BREATHING */}
      <div className="bg-white p-5 rounded-2xl shadow mb-6">
        <h2>{t("d.relax")}</h2>

        <Link
          href="/breathing"
          className="inline-block mt-2 px-5 py-2 bg-[#2f7d6b] text-white rounded-xl"
        >
          {t("d.startBreathing")}
        </Link>
      </div>



       
      {lastBreathingMood && (() => {
        const value: Record<string, number> = { better: 2, same: 1, worse: 0 };
        const last = breathingHistory[breathingHistory.length - 1];
        const prev = breathingHistory[breathingHistory.length - 2];
        const now = value[lastBreathingMood] ?? 1;
        const before = prev ? value[prev.mood] ?? 1 : null;
        const trend = before === null ? null : now - before;
        const label = lastBreathingMood === "better" ? "Better" : lastBreathingMood === "same" ? "Same" : "Worse";
        const nameOf = (m?: string) => (m === "better" ? "Better" : m === "worse" ? "Worse" : "Same");
        const prevName = prev ? nameOf(prev.mood) : "";
        const tone = lastBreathingMood === "better"
          ? "border-green-400 bg-green-50/60 text-green-800"
          : lastBreathingMood === "worse"
            ? "border-red-300 bg-red-50/60 text-red-800"
            : "border-gray-300 bg-gray-50 text-gray-700";
        return (
          <div className={`rounded-xl border-l-4 p-4 shadow ${tone}`}>
            <p className="text-sm opacity-70">{t("d.afterBreathing")}</p>
            <div className="mt-1 flex items-center gap-2">
              <p className="text-2xl font-bold">{label}</p>
              {trend !== null && (
                <span className="flex items-center gap-1 rounded-full bg-white/70 px-2 py-0.5 text-sm font-semibold" aria-label={trend > 0 ? `Up from ${prevName} last session` : trend < 0 ? `Down from ${prevName} last session` : "Same as last session"}>
                  {trend > 0 ? "↑" : trend < 0 ? "↓" : "→"}
                  <span className="text-xs font-medium">
                    {trend > 0 ? `up from ${prevName}` : trend < 0 ? `down from ${prevName}` : "same as last session"}
                  </span>
                </span>
              )}
            </div>
            <p className="mt-1 text-xs opacity-60">
              {last?.date
                ? `Last session on ${new Date(last.date).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}${last.minutes ? `, ${last.minutes} min` : ""}`
                : "Based on your last session"}
              {breathingHistory.length > 1 ? ` · ${breathingHistory.length} sessions recorded` : ""}
            </p>
          </div>
        );
      })()}

<br></br>





      {/* INSIGHT */}
      {safeHistory.length > 1 && (
      <div className="bg-white p-5 rounded-2xl shadow mb-6">
        <h2 className="text-lg font-semibold text-gray-700">{t("d.insight")}</h2>
        <p>{insight}</p>
      </div>
      )}


     {/* CHARTS */}
<div className="space-y-6">


{/* Anxiety Over Time */}
<div className="bg-white p-6 rounded-[30px] shadow-md">
  <h2 className="text-xl font-semibold mb-4 text-gray-700">
    {t("d.chartScore")}
  </h2>

  {safeHistory.length === 0 ? (
    <EmptyChart text={t("d.emptyScores")} />
  ) : (
  <ResponsiveContainer width="100%" height={280}>
    <AreaChart data={ordered}>
      <defs>
        <linearGradient id="energyGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#3f7f8c" stopOpacity={0.6} />
          <stop offset="95%" stopColor="#3f7f8c" stopOpacity={0} />
        </linearGradient>
      </defs>

      <CartesianGrid stroke="#f1f5f9" />

      <XAxis
        dataKey="date"
        tick={{ fontSize: 12 }}
      />

      <YAxis domain={[0, 27]} tick={{ fontSize: 12 }} width={28} />

      <Tooltip />

      <Area
        type="monotone"
        dataKey="phq"
        name={t("d.phq")}
        stroke="#2f7d6b"
        strokeWidth={3}
        fill="url(#energyGradient)"
      />
      <Area
        type="monotone"
        dataKey="gad"
        name={t("d.gad")}
        stroke="#6b8ccf"
        strokeWidth={3}
        fillOpacity={0}
      />
    </AreaChart>
  </ResponsiveContainer>
  )}

  {scoreLine && (
    <p className="mt-4 rounded-xl bg-[#2f7d6b]/10 px-4 py-3 text-sm text-gray-700 dark:text-[#e6f0ec]" data-testid="score-insight">
      {scoreLine}
    </p>
  )}
</div>



{/* mood journey */}
<div className="bg-white p-6 rounded-[30px] shadow-md mt-6">

  <h2 className="text-xl font-semibold mb-4 text-gray-700">
    {t("d.chartMood")}
  </h2>

  {moodChartData.length === 0 ? (
    <EmptyChart text={t("d.emptyMoods")} />
  ) : (
  <ResponsiveContainer width="100%" height={280}>
    <AreaChart data={moodChartData}>
      <defs>
        <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#3f7f8c" stopOpacity={0.6} />
          <stop offset="95%" stopColor="#3f7f8c" stopOpacity={0} />
        </linearGradient>
      </defs>

      <CartesianGrid stroke="#f1f5f9" />
      <XAxis dataKey="date" />
      <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tick={{ fontSize: 12 }} width={28} />
      <Tooltip />

      <Area
        type="monotone"
        dataKey="mood"
        stroke="#3f7f8c"
        strokeWidth={3}
        fill="url(#moodGradient)"
      />
    </AreaChart>
  </ResponsiveContainer>
  )}

  {moodLine && (
    <p className="mt-4 rounded-xl bg-[#2f7d6b]/10 px-4 py-3 text-sm text-gray-700 dark:text-[#e6f0ec]" data-testid="mood-insight">
      {moodLine}
    </p>
  )}

  {/* CARDS ONLY (CLEAN INSIGHT) */}
  <div className="grid grid-cols-2 gap-4 mt-5">

    {/* LAST MOOD */}
    <motion.div
      whileHover={{ scale: 1.03, y: -3 }}
      transition={{ type: "spring", stiffness: 200 }}
      className={`p-4 rounded-xl shadow bg-white ${currentMoodColor}`}
    >
      <p className="text-sm opacity-70">{t("d.lastMood")}</p>
      <p className="font-bold text-lg flex items-center gap-2">
        {moodEmoji[lastMood]} {lastMood}
      </p>
    </motion.div>

    {/* MOST COMMON MOOD */}
    <motion.div
      whileHover={{ scale: 1.03, y: -3 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="p-4 rounded-xl shadow bg-white"
    >
      <p className="text-sm text-gray-500">{t("d.commonMood")}</p>
      <p className="font-bold text-lg flex items-center gap-2">
        {moodEmoji[mostCommonMood]} {mostCommonMood}
      </p>
    </motion.div>

  </div>

</div>

<br></br>

</div>
      <div className="mb-6 mt-6 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5" data-testid="journal-card">
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-700">
              <Lock size={16} /> {t("d.journalTitle")}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {journalCount > 0
                ? `${journalCount} ${lang === "ar" ? t("j.many") : journalCount === 1 ? "entry" : "entries"} ${lang === "ar" ? "" : "saved on this device. Only you can read it."}`
                : t("d.journalEmpty")}
            </p>
          </div>
          <Link href="/journal" className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#2f7d6b] px-5 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#457a60]">
            {journalCount > 0 ? t("d.journalOpen") : t("d.journalWrite")}
          </Link>
        </div>
      </div>

      <div className="mt-6">
        <MoodTracker />
      </div>
      </div>
    </div>
  );
}
function EmptyChart({ text }: { text: string }) {
  return (
    <div className="flex h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-50/60 px-6 text-center">
      <p className="text-sm text-gray-500">{text}</p>
    </div>
  );
}
