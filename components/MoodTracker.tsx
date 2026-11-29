"use client";

import { useState } from "react";

const moods = [
  { emoji: "😊", label: "Great" },
  { emoji: "🙂", label: "Good" },
  { emoji: "😐", label: "Okay" },
  { emoji: "☹️", label: "Bad" },
  { emoji: "😞", label: "Very Bad" },
];

export default function MoodTracker() {
  const [selectedMood, setSelectedMood] = useState("");

  const saveMood = (mood: string) => {
    setSelectedMood(mood);

    const today = new Date().toLocaleDateString();


    

    // Today's mood
    localStorage.setItem(
      "todayMood",
      JSON.stringify({
        mood,
        date: today,
      })
    );


    window.dispatchEvent(new Event("moodUpdated"));

    // Mood History
    const existingHistory = JSON.parse(
      localStorage.getItem("moodHistory") || "[]"
    );

    const alreadyExists = existingHistory.find(
      (item: any) => item.date === today
    );

    if (!alreadyExists) {
      existingHistory.push({
        mood,
        date: today,
      });

      localStorage.setItem(
        "moodHistory",
        JSON.stringify(existingHistory)
      );
    }
  };


 

  return (
    <div className="bg-white rounded-2xl p-5 shadow">
      <h2 className="font-bold mb-4">
        How are you feeling today?
      </h2>

      <div className="flex gap-3 flex-wrap">
        {moods.map((m) => (
          <button
            key={m.label}
            onClick={() => saveMood(m.label)}
            className={`p-3 rounded-xl border transition hover:scale-105 ${
              selectedMood === m.label
                ? "border-[#518d70] bg-[#518d7015]"
                : ""
            }`}
          >
            <div className="text-2xl">{m.emoji}</div>
            <div className="text-sm">{m.label}</div>
          </button>
        ))}
      </div>

      {selectedMood && (
        <p className="mt-3 text-[#518d70] font-medium">
          Mood saved: {selectedMood} ✓
        </p>
      )}
    </div>
  );
}