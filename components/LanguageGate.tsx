"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { applyLang } from "@/lib/i18n";

/**
 * First visit: the language is asked before anything else, because someone who
 * does not read English should not have to hunt for a switch. The choice is
 * stored on the device and never asked again.
 */
export default function LanguageGate() {
  const [ask, setAsk] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem("lang");
    } catch {
      stored = null;
    }
    if (stored !== "ar" && stored !== "en") {
      // Nothing chosen yet: Arabic is the default, so the question itself is in Arabic.
      document.documentElement.lang = "ar";
      document.documentElement.dir = "rtl";
      setAsk(true);
    }
  }, []);

  if (!ask) return null;

  const choose = (l: "ar" | "en") => {
    applyLang(l);
    setAsk(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Choose your language"
      data-testid="lang-gate"
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#0e1512]/60 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl ring-1 ring-black/5 sm:p-9">
        <div className="flex items-center gap-3">
          <Image src="/logo/icon.jpeg" alt="Mental Well logo" width={44} height={44} className="rounded-full object-contain" />
          <div>
            <p className="text-lg font-extrabold text-gray-800">Mental Well</p>
            <p className="text-sm text-gray-500" dir="ltr">منتال ويل</p>
          </div>
        </div>

        <h2 className="mt-6 text-2xl font-extrabold leading-snug text-[#1f3a33]" dir="rtl">
          اختر لغتك
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-gray-600" dir="rtl">
          الموقع كله هيتكلم لغتك، من أول صفحة لحد التقرير.
        </p>
        <p className="mt-1 text-sm text-gray-400" dir="ltr">
          Choose your language. The whole site will use it.
        </p>

        <div className="mt-6 space-y-3">
          <button
            type="button"
            onClick={() => choose("ar")}
            data-testid="lang-gate-ar"
            className="w-full rounded-2xl bg-[#2f7d6b] px-5 py-4 text-lg font-bold text-white transition hover:bg-[#276a5a] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#2f7d6b]/30"
          >
            العربية
          </button>
          <button
            type="button"
            onClick={() => choose("en")}
            data-testid="lang-gate-en"
            className="w-full rounded-2xl border border-[#2f7d6b]/30 bg-white px-5 py-4 text-lg font-bold text-[#276a5a] transition hover:bg-[#2f7d6b]/8 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#2f7d6b]/20"
          >
            English
          </button>
        </div>

        <p className="mt-5 text-center text-xs text-gray-400" dir="rtl">
          تقدر تغيّرها في أي وقت من الشريط اللي فوق.
        </p>
      </div>
    </div>
  );
}
