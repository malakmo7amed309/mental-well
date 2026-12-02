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
          title: "5 steps to mental wellbeing",
          desc: "NHS guidance on the everyday things that support mood: connection, movement, sleep, learning and giving.",
          link: "https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/five-steps-to-mental-wellbeing/",
          source: "NHS",
        },
        {
          title: "What is mindfulness?",
          desc: "A plain explanation of paying attention to the present moment, and how to start.",
          link: "https://www.mindful.org/what-is-mindfulness/",
          source: "Mindful.org",
        },
      ],
      videos: [
        {
          title: "Daily Calm: 10-minute mindfulness meditation",
          desc: "A guided ten minutes on being present. Headphones help.",
          link: "https://www.youtube.com/watch?v=ZToicYcHIOU",
          source: "Calm (YouTube)",
        },
      ],
    },

    mild: {
      title: "You're improving — keep going🌱 ",
      articles: [
        {
          title: "Stress management: techniques and strategies",
          desc: "Practical, evidence-informed ways to lower everyday stress and keep it lower.",
          link: "https://www.helpguide.org/mental-health/stress-management",
          source: "HelpGuide",
        },
        {
          title: "Benefits of positive thinking",
          desc: "What positive thinking does and does not do, without the hype.",
          link: "https://www.verywellmind.com/positive-thinking-2794767",
          source: "Verywell Mind",
        },
      ],
      videos: [
        {
          title: "Relaxation: breathing techniques",
          desc: "An NHS relaxation video that shows slow breathing in real time.",
          link: "https://www.youtube.com/watch?v=GqfrbGtorBE",
          source: "NHS (YouTube)",
        },
      ],
    },

    moderate: {
      title: "Take care of yourself — you're not alone💛 ",
      articles: [
        {
          title: "Get help with anxiety, fear or panic",
          desc: "NHS guidance on anxiety: what it feels like, what helps, and when to ask for more support.",
          link: "https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/anxiety-fear-panic/",
          source: "NHS",
        },
        {
          title: "Self-help for mental health",
          desc: "NHS self-help hub: breathing, sleep, low mood and anxiety tools you can start today.",
          link: "https://www.nhs.uk/mental-health/self-help/",
          source: "NHS",
        },
      ],
      videos: [
        {
          title: "How to cope with anxiety: a relaxation technique",
          desc: "An NHS video walking through a short relaxation you can use when anxiety rises.",
          link: "https://www.youtube.com/watch?v=3cXGt2d1RyQ",
          source: "NHS (YouTube)",
        },
      ],
    },

    severe: {
      title: " You are not alone — Iam here🧡",
      articles: [
        {
          title: "Breathing exercises for stress",
          desc: "NHS exercises you can do right now to steady your breathing and your body.",
          link: "https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/",
          source: "NHS",
        },
        {
          title: "When to seek help: mental disorders",
          desc: "The World Health Organization on what mental disorders are and when professional help matters.",
          link: "https://www.who.int/news-room/fact-sheets/detail/mental-disorders",
          source: "WHO",
        },
      ],
      videos: [
        {
          title: "Mental wellbeing audio guides",
          desc: "NHS audio guides on low mood, anxiety, sleep and more. Listen with headphones.",
          link: "https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/mental-wellbeing-audio-guides/",
          source: "NHS",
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
        <p className="mt-2 text-xs text-gray-500">
          Every resource here comes from a named health source (NHS, WHO, HelpGuide, Mindful.org, Verywell Mind, Calm) and each link was opened and checked. They are reading and listening, not treatment.
        </p>
      </div>

      {/* ARTICLES */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <h3 className="font-bold mb-4">📚 Articles</h3>

        <div className="grid md:grid-cols-2 gap-4">
          {data.articles.map((item: any, i: number) => (
            <div key={i} className="p-4 rounded-xl bg-gray-50 border">
              <h4 className="font-semibold">{item.title}</h4>
              <p className="text-sm text-gray-600 mt-1">{item.desc}</p>
              {item.source && <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-[#518D70]">{item.source}</p>}

              <Link
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 px-4 py-2 bg-[#518d70] text-white rounded-lg text-sm hover:bg-[#3f6f59]  transition"
              >
                Read on {item.source || "the source"}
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
              {video.desc && <p className="text-sm text-gray-600 mt-1">{video.desc}</p>}
              {video.source && <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-[#518D70]">{video.source}</p>}

              <Link
                href={video.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 px-4 py-2 bg-[#518d70] text-white rounded-lg text-sm hover:bg-[#3f6f59]  transition"
              >
                {video.link.includes("youtube.com") ? "Watch video" : "Listen on " + (video.source || "the source")}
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