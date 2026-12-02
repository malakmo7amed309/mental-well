"use client";

import Image from "next/image";
import Link from "next/link";
import { doctors } from "@/data/doctors";
import { useLang } from "@/lib/i18n";

export default function DoctorsPage() {
  const { t, lang } = useLang();
  return (
    <div className="min-h-screen bg-[#f5f8f6] px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-center text-3xl font-extrabold text-[#276a5a] sm:text-4xl">{t("dr.title")}</h1>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm text-gray-600">
          {t("dr.note")}
        </p>

        <p className="mt-6 text-center">
          <Link href="/support" className="inline-block rounded-full bg-[#2f7d6b] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#457a60]">
            {t("dr.supportCta")}
          </Link>
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <article key={doctor.id} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition hover:shadow-lg">
              <div className="relative h-64 w-full overflow-hidden bg-gray-100">
                <Image src={doctor.image} alt={doctor.name} fill sizes="(max-width: 640px) 100vw, 360px" className="object-cover object-top" />
              </div>

              <div className="flex flex-1 flex-col p-5 text-center">
                <h2 className="text-lg font-bold text-gray-800">{doctor.name.trim()}</h2>
                <p className="mt-1 text-sm font-semibold text-[#276a5a]">{lang === "ar" ? doctor.ar.specialty : doctor.specialty}</p>
                <p className="mt-1 text-xs text-gray-500">{lang === "ar" ? doctor.ar.experience : doctor.experience}</p>

                <Link
                  href={`/doctors/${doctor.id}`}
                  className="mt-4 inline-block rounded-xl bg-[#2f7d6b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#457a60]"
                >
                  {t("dr.view")}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
