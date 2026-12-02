"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { LEVEL_NAME } from "@/data/insights";

type HistoryItem = {
  id: number;
  result?: string;
  phq?: number;
  gad?: number;
  risk?: number;
  score?: number;
  date?: string;
};

const LEVELS = ["Minimal", "Mild", "Moderate", "Severe"] as const;

export default function HistoryPage() {
  const { lang, t } = useLang();
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);

  const tx = (bi: { en: string; ar: string }) => (lang === "ar" ? bi.ar : bi.en);

  useEffect(() => {
    const stored = localStorage.getItem("history");
    if (stored) {
      try {
        setHistory(JSON.parse(stored));
      } catch {
        setHistory([]);
      }
    }
  }, []);

  const filteredHistory = !selectedLevel
    ? history
    : history.filter(
        (item) => item?.result && item.result.toLowerCase() === selectedLevel.toLowerCase()
      );

  return (
    <div className="mx-auto max-w-5xl p-6">
      <h1 className="mb-6 text-2xl font-extrabold text-gray-800 dark:text-gray-100">{t("h.title")}</h1>

      {/* LEVEL CARDS */}
      <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-4">
        {LEVELS.map((level) => (
          <div
            key={level}
            onClick={() => setSelectedLevel(level === selectedLevel ? null : level)}
            className={`cursor-pointer rounded-2xl border bg-white p-6 text-center shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-[#16211d] ${
              selectedLevel === level ? "bg-gray-50 dark:bg-white/10" : ""
            }`}
          >
            <h2 className="text-lg font-bold">{tx(LEVEL_NAME[level])}</h2>
          </div>
        ))}
      </div>

      {/* RESET */}
      {selectedLevel && (
        <button onClick={() => setSelectedLevel(null)} className="mb-5 text-sm text-blue-500 underline">
          {t("h.showAll")}
        </button>
      )}

      {/* HISTORY LIST */}
      <div className="space-y-4">
        {filteredHistory.length === 0 ? (
          <p className="text-center text-gray-400">{t("h.empty")}</p>
        ) : (
          filteredHistory.map((item, i) => (
            <div
              key={item.id ?? i}
              className="flex items-center justify-between rounded-xl border bg-white p-4 shadow-sm dark:border-white/10 dark:bg-[#16211d]"
            >
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-gray-100">
                  {item?.result ? tx(LEVEL_NAME[item.result]) ?? item.result : t("h.unknown")}
                </h3>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {t("h.mood")}: {item?.phq ?? item?.score ?? 0} {t("h.of")} 27
                  <span className="mx-1.5" aria-hidden>·</span>
                  {t("h.anxiety")}: {item?.gad ?? "-"} {t("h.of")} 21
                </p>
              </div>

              <span className="text-xs text-gray-400">{item?.date ?? ""}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
