"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

/**
 * A small plant that grows with the care someone has already given themselves.
 * It never wilts and never asks for anything. Growth is counted from things the
 * person actually did on this device: check-ins, mood taps and journal entries.
 */

const STAGES = [
  { name: "A seed", line: "It is waiting in the soil. One check-in is enough to start it." },
  { name: "First leaves", line: "It came up. That is all it had to do today." },
  { name: "A small plant", line: "Growing quietly, at its own pace." },
  { name: "A young plant", line: "It does not count the days you were away." },
  { name: "In flower", line: "Still here, still slow. Nothing is expected of you." },
];

function readCount(key: string) {
  try {
    const raw = localStorage.getItem(key);
    const v = raw ? JSON.parse(raw) : [];
    return Array.isArray(v) ? v.length : 0;
  } catch {
    return 0;
  }
}

function lastSeen() {
  try {
    const list: any[] = [];
    for (const key of ["history", "moodHistory", "journal"]) {
      try {
        const raw = localStorage.getItem(key);
        const parsed = raw ? JSON.parse(raw) : [];
        if (Array.isArray(parsed)) list.push(...parsed);
      } catch {
        /* skip a broken key */
      }
    }
    if (list.length === 0) return null;
    // Only real timestamps count. Short labels like "2 Dec" carry no year, so
    // reading them as dates would invent a long absence.
    const stamps = list
      .map((e: any) => e?.at)
      .filter((d: any) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}T/.test(d))
      .map((d: string) => new Date(d).getTime())
      .filter((n: number) => !isNaN(n));
    if (!stamps.length) return null;
    return new Date(Math.max(...stamps));
  } catch {
    return null;
  }
}

function stageFor(n: number) {
  if (n <= 0) return 0;
  if (n <= 2) return 1;
  if (n <= 5) return 2;
  if (n <= 9) return 3;
  return 4;
}

export default function Companion() {
  const [count, setCount] = useState(0);
  const [last, setLast] = useState<Date | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const n =
      readCount("history") + readCount("moodHistory") + readCount("journal");
    setCount(n);
    setLast(lastSeen());
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const stage = stageFor(count);
  const info = STAGES[stage];
  const daysAway = last ? Math.floor((Date.now() - last.getTime()) / 86400000) : 0;
  const quiet = daysAway >= 7;

  return (
    <div
      data-testid="companion"
      className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-[#2f7d6b]/15 sm:p-6"
    >
      <div className="flex items-center gap-4">
        <div className="shrink-0">
          <svg width="96" height="112" viewBox="0 0 96 112" role="img" aria-label={`Your plant: ${info.name.toLowerCase()}`}>
            <ellipse cx="48" cy="104" rx="26" ry="4" className="fill-black/10 dark:fill-black/30" />
            <path d="M26 80h44l-6 22H32z" className="fill-[#c98f6f] dark:fill-[#a9714f]" />
            <rect x="22" y="73" width="52" height="10" rx="3.5" className="fill-[#dda98c] dark:fill-[#bd8158]" />
            <ellipse cx="48" cy="78" rx="19" ry="3.6" className="fill-[#8a5b3f] dark:fill-[#6d452e]" />

            <motion.g
              style={{ transformOrigin: "48px 76px" }}
              animate={{ rotate: [-1.2, 1.2, -1.2] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            >
              {stage === 0 && (
                <>
                  <ellipse cx="48" cy="74" rx="4" ry="3" className="fill-[#8a5b3f] dark:fill-[#c8a184]" />
                  <ellipse cx="44" cy="73" rx="1.2" ry="1" className="fill-[#b58a68] dark:fill-[#e0c3ac]" />
                </>
              )}

              {stage >= 1 && (
                <>
                  <path
                    d={stage === 1 ? "M48 76 C 48 68 47 64 47 60" : stage === 2 ? "M48 76 C 49 66 47 58 47 50" : stage === 3 ? "M48 76 C 50 64 46 52 47 40" : "M48 76 C 50 62 46 48 47 34"}
                    className="stroke-[#2f7d6b] dark:stroke-[#7fd1b9]"
                    strokeWidth="2.8"
                    fill="none"
                    strokeLinecap="round"
                  />

                  <path d="M47 62 C 40 62 34 58 33 52 C 40 51 46 55 47 60 Z" className="fill-[#4f9a7e] dark:fill-[#8fd8c2]" />
                  <path d="M47 62 C 54 62 60 58 61 52 C 54 51 48 55 47 60 Z" className="fill-[#3f8a6e] dark:fill-[#7fd1b9]" />

                  {stage >= 2 && (
                    <>
                      <path d="M47 52 C 40 52 34 47 33 41 C 40 40 46 45 47 50 Z" className="fill-[#4f9a7e] dark:fill-[#8fd8c2]" />
                      <path d="M47 52 C 54 52 60 47 61 41 C 54 40 48 45 47 50 Z" className="fill-[#3f8a6e] dark:fill-[#7fd1b9]" />
                    </>
                  )}
                  {stage >= 3 && (
                    <>
                      <path d="M47 42 C 41 42 36 37 35 32 C 41 31 46 35 47 40 Z" className="fill-[#4f9a7e] dark:fill-[#8fd8c2]" />
                      <path d="M47 42 C 53 42 58 37 59 32 C 53 31 48 35 47 40 Z" className="fill-[#3f8a6e] dark:fill-[#7fd1b9]" />
                    </>
                  )}

                  {stage === 4 && (
                    <>
                      <path d="M47 36 C 47 30 47 26 47 22" className="stroke-[#2f7d6b] dark:stroke-[#7fd1b9]" strokeWidth="2" fill="none" strokeLinecap="round" />
                      <circle cx="47" cy="18" r="5" className="fill-[#c98fb0] dark:fill-[#e0aec9]" />
                      <circle cx="40" cy="24" r="3.8" className="fill-[#d8a7c4] dark:fill-[#eec3d9]" />
                      <circle cx="54" cy="24" r="3.8" className="fill-[#d8a7c4] dark:fill-[#eec3d9]" />
                      <circle cx="47" cy="18" r="1.8" className="fill-[#f6e7bd] dark:fill-[#f8efc9]" />
                    </>
                  )}
                </>
              )}
            </motion.g>
          </svg>
        </div>

        <div className="min-w-0">
          <p className="text-sm font-semibold text-gray-700" data-testid="companion-stage">
            {info.name}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-gray-600">{info.line}</p>
          <p className="mt-1.5 text-xs text-gray-400">
            {count === 0
              ? "Nothing counted yet. There is no rush."
              : `Grown from ${count} ${count === 1 ? "thing" : "things"} you did here.`}
            {quiet ? " It kept your place while you were away." : ""}
          </p>
        </div>
      </div>

      {stage < 4 && (
        <p className="mt-3 border-t border-black/5 pt-3 text-xs text-gray-400">
          It grows with check-ins, moods and journal entries, and it never wilts.{" "}
          <Link href="/assessment" className="font-semibold text-[#2f7d6b] underline underline-offset-4">
            Take a check-in
          </Link>
        </p>
      )}
    </div>
  );
}
