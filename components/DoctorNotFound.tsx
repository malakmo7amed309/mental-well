"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";

/** Shown when a doctor id does not exist. Kept apart so the page can stay a server component. */
export default function DoctorNotFound() {
  const { t } = useLang();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#f5f8f6] px-6 text-center dark:bg-[#0f1714]">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">{t("dr.notFound")}</h1>
      <p className="text-sm text-gray-600 dark:text-gray-300">{t("dr.notFoundBody")}</p>
      <Link href="/doctors" className="rounded-xl bg-[#2f7d6b] px-5 py-2 font-semibold text-white">
        {t("nav.doctors")}
      </Link>
    </div>
  );
}
