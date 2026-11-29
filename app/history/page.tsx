"use client";

import { useEffect, useState } from "react";

type HistoryItem = {
  id: number;
  result?: string;
  phq?: number;
  gad?: number;
  risk?: number;
  score?: number;
  date?: string;
};

export default function HistoryPage() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);

  const levels: string[] = ["Minimal", "Mild", "Moderate", "Moderately Severe", "Severe"];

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
        (item) =>
          item?.result &&
          item.result.toLowerCase() === selectedLevel.toLowerCase()
      );

  return (
    <div className="max-w-5xl mx-auto p-6">

      {/* LEVEL CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {levels.map((level) => (
          <div
            key={level}
            onClick={() =>
              setSelectedLevel(level === selectedLevel ? null : level)
            }
            className={`cursor-pointer p-6 rounded-2xl border bg-white text-center shadow-sm hover:shadow-md transition ${
              selectedLevel === level ? "bg-gray-50" : ""
            }`}
          >
            <h2 className="font-bold text-lg">{level}</h2>
          </div>
        ))}
      </div>

      {/* RESET */}
      {selectedLevel && (
        <button
          onClick={() => setSelectedLevel(null)}
          className="mb-5 text-sm text-blue-500 underline"
        >
          Show All
        </button>
      )}

      {/* HISTORY LIST */}
      <div className="space-y-4">
        {filteredHistory.length === 0 ? (
          <p className="text-center text-gray-400">
            No history yet
          </p>
        ) : (
          filteredHistory.map((item) => (
            <div
              key={item.id ?? Math.random()}
              className="bg-white border rounded-xl p-4 shadow-sm flex justify-between items-center"
            >
              <div>
                <h3 className="font-semibold text-gray-800">
                  {item?.result ?? "Unknown"}
                </h3>

                <p className="text-sm text-gray-500">
                  Mood (PHQ-9): {item?.phq ?? item?.score ?? 0}/27, Anxiety (GAD-7): {item?.gad ?? "-"}/21
                </p>
              </div>

              <span className="text-xs text-gray-400">
                {item?.date ?? ""}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}