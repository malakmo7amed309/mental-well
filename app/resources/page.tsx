"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { RESOURCES, SOURCES, type ResItem } from "@/data/resources";

type Level = "stable" | "mild" | "moderate" | "severe";

export default function Resources() {
  const { lang, t } = useLang();
  const [moodLevel, setMoodLevel] = useState<Level>("stable");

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

  const data = RESOURCES[moodLevel];
  const tx = (bi: { en: string; ar: string }) => (lang === "ar" ? bi.ar : bi.en);

  const Card = ({ item, cta }: { item: ResItem; cta: string }) => (
    <div className="rounded-xl border bg-gray-50 p-4 dark:border-white/10 dark:bg-white/5">
      <h4 className="font-semibold">{tx(item.title)}</h4>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{tx(item.desc)}</p>
      <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-[#276a5a] dark:text-[#8fd0b8]">{item.source}</p>
      <Link
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block rounded-lg bg-[#2f7d6b] px-4 py-2 text-sm text-white transition hover:bg-[#3f6f59]"
      >
        {cta}
      </Link>
    </div>
  );

  return (
    <div className="mt-10 space-y-8">
      {/* TITLE */}
      <div className="rounded-2xl bg-white p-6 shadow dark:bg-[#16211d]">
        <h2 className="text-xl font-bold">{tx(data.title)}</h2>
        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">{t("res.note")}</p>
        <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
          {t("res.sources")} {SOURCES}
        </p>
      </div>

      {/* ARTICLES */}
      <div className="rounded-2xl bg-white p-6 shadow dark:bg-[#16211d]">
        <h3 className="mb-4 font-bold">{t("res.articles")}</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {data.articles.map((item, i) => (
            <Card key={i} item={item} cta={t("res.open")} />
          ))}
        </div>
      </div>

      {/* BOOKS */}
      {data.books && data.books.length > 0 && (
        <div className="rounded-2xl bg-white p-6 shadow dark:bg-[#16211d]">
          <h3 className="mb-4 font-bold">{t("res.books")}</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {data.books.map((book, i) => (
              <Card key={i} item={book} cta={t("res.open")} />
            ))}
          </div>
        </div>
      )}

      {/* EXERCISE */}
      {data.exercise && (
        <div className="rounded-2xl bg-white p-6 shadow dark:bg-[#16211d]">
          <h3 className="mb-4 font-bold">{t("res.exercise")}</h3>
          <Card item={data.exercise} cta={t("res.open")} />
        </div>
      )}

      {/* VIDEOS */}
      <div className="rounded-2xl bg-white p-6 shadow dark:bg-[#16211d]">
        <h3 className="mb-4 font-bold">{t("res.videos")}</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {data.videos.map((video, i) => (
            <Card key={i} item={video} cta={video.link.includes("youtube.com") ? t("res.watch") : t("res.listen")} />
          ))}
        </div>
      </div>

      {/* BREATHING CTA */}
      {moodLevel === "severe" && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-5 dark:border-red-500/30 dark:bg-red-500/10">
          <h3 className="font-bold">{t("res.ctaTitle")}</h3>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{t("res.ctaBody")}</p>
          <Link href="/breathing" className="mt-3 inline-block rounded-lg bg-red-600 px-4 py-2 text-white">
            {t("res.cta")}
          </Link>
        </div>
      )}
    </div>
  );
}
