"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Resources() {
  const [moodLevel, setMoodLevel] = useState("stable");

  useEffect(() => {
    const saved = localStorage.getItem("history");
    const history = saved ? JSON.parse(saved) : [];

    const latest = history[history.length - 1];

    if (!latest) return;

    const score = latest.score;

    if (score <= 4) setMoodLevel("stable");
    else if (score <= 9) setMoodLevel("mild");
    else if (score <= 14) setMoodLevel("moderate");
    else setMoodLevel("severe");
  }, []);

  const content: any = {
    stable: {
      title: " You're doing well — keep maintaining your balance🌿",
      articles: [
        {
          title: "Healthy Daily Routine",
          desc: "Small habits that keep your mind stable and calm.",
          link: "https://www.helpguide.org/mental-health/wellbeing",
        },
        {
          title: "Mindfulness Basics",
          desc: "Learn how to stay present and reduce stress.",
          link: "https://www.mindful.org/what-is-mindfulness/",
        },
      ],
      videos: [
        {
          title: "Calm Mind Meditation",
          link: "https://www.youtube.com/watch?v=ZToicYcHIOU",
        },
      ],
    },

    mild: {
      title: "You're improving — keep going🌱 ",
      articles: [
        {
          title: "Managing Stress",
          desc: "Practical ways to reduce daily stress.",
          link: "https://www.helpguide.org/mental-health/stress-management",
        },
        {
          title: "Positive Thinking",
          desc: "Train your brain to focus on the good.",
          link: "https://www.verywellmind.com/positive-thinking-2794767",
        },
      ],
      videos: [
        {
          title: "Breathing Exercise",
          link: "https://www.youtube.com/watch?v=ZToicYcHIOU",
        },
      ],
    },

    moderate: {
      title: "Take care of yourself — you're not alone💛 ",
      articles: [
        {
          title: "Anxiety Relief Techniques",
          desc: "Breathing and grounding exercises.",
          link: "https://www.nhs.uk/mental-health/",
        },
        {
          title: "Self Care Guide",
          desc: "How to support your emotional health.",
          link: "https://www.healthline.com/health/self-care",
        },
      ],
      videos: [
        {
          title: "Calming Anxiety Music",
          link: "https://www.youtube.com/watch?v=1ZYbU82GVz4",
        },
      ],
    },

    severe: {
      title: " You are not alone — Iam here🧡",
      articles: [
        {
          title: "Coping with Stress",
          desc: "Immediate techniques to calm your mind.",
          link: "https://www.helpguide.org/mental-health/anxiety",
        },
        {
          title: "When to Seek Help",
          desc: "Understanding when to reach out for support.",
          link: "https://www.who.int/news-room/fact-sheets/detail/mental-disorders",
        },
      ],
      videos: [
        {
          title: "Guided Relaxation",
          link: "https://www.youtube.com/watch?v=ZToicYcHIOU",
        },
      ],
      extra: true,
    },
  };

  const data = content[moodLevel];

  return (
    <div className="mt-10 space-y-8">

      {/* TITLE */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="text-xl font-bold">{data.title}</h2>
      </div>

      {/* ARTICLES */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <h3 className="font-bold mb-4">📚 Articles</h3>

        <div className="grid md:grid-cols-2 gap-4">
          {data.articles.map((item: any, i: number) => (
            <div key={i} className="p-4 rounded-xl bg-gray-50 border">
              <h4 className="font-semibold">{item.title}</h4>
              <p className="text-sm text-gray-600 mt-1">{item.desc}</p>

              <Link
                href={item.link}
                target="_blank"
                className="inline-block mt-3 px-4 py-2 bg-[#518d70] text-white rounded-lg text-sm hover:bg-[#3f6f59]  transition"
              >
                Open Article
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* VIDEOS */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <h3 className="font-bold mb-4">🎥 Helpful Videos</h3>

        <div className="grid md:grid-cols-2 gap-4">
          {data.videos.map((video: any, i: number) => (
            <div key={i} className="p-4 rounded-xl bg-gray-50 border">
              <h4 className="font-semibold">{video.title}</h4>

              <Link
                href={video.link}
                target="_blank"
                className="inline-block mt-3 px-4 py-2 bg-[#518d70] text-white rounded-lg text-sm hover:bg-[#3f6f59]  transition"
              >
                Watch Video
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* BREATHING CTA (IMPORTANT FOR SEVERE CASE) */}
      {moodLevel === "severe" && (
        <div className="p-5 rounded-2xl bg-red-50 border">
          <h3 className="font-bold">Need help calming down?</h3>
          <p className="text-sm text-gray-600 mt-1">
            Try a guided breathing exercise right now.
          </p>

          <Link
            href="/breathing"
            className="inline-block mt-3 px-4 py-2 bg-red-600 text-white rounded-lg"
          >
            Start Breathing
          </Link>
        </div>
      )}

<br></br>

    </div>
  );
}