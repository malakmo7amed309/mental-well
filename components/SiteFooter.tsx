"use client";

import { useLang } from "@/lib/i18n";

export default function SiteFooter() {
  const { t } = useLang();
  return (
    <footer className="border-t border-black/5 bg-white/60 px-4 py-4 text-center text-xs text-gray-600">
      {t("footer.crisis")}{" "}
      <a href="tel:16328" className="font-semibold text-[#1f3a33] underline">16328</a>.{" "}
      {t("footer.emergency")}{" "}
      <a href="tel:123" className="font-semibold text-[#1f3a33] underline">123</a>.
    </footer>
  );
}
