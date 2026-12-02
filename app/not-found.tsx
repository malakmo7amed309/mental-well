"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";

export default function NotFound() {
  const { lang } = useLang();
  const ar = lang === "ar";
  return (
    <div className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-3xl font-extrabold text-gray-800 dark:text-gray-100">
        {ar ? "الصفحة دي مش موجودة" : "This page does not exist"}
      </h1>
      <p className="max-w-sm text-sm text-gray-600 dark:text-gray-300">
        {ar ? "يمكن اللينك قديم أو فيه غلطة. تقدر ترجع للبيت أو تبدأ الفحص." : "The link may be old or mistyped. You can go back home or start the check-in."}
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-xl bg-[#2f7d6b] px-5 py-2.5 font-semibold text-white">
          {ar ? "الرئيسية" : "Home"}
        </Link>
        <Link href="/assessment" className="rounded-xl border border-[#2f7d6b]/40 px-5 py-2.5 font-semibold text-[#276a5a] dark:text-[#8fd0b8]">
          {ar ? "ابدأ الاختبار" : "Start the check-in"}
        </Link>
      </div>
    </div>
  );
}
