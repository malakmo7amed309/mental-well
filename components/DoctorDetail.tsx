"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Languages, Stethoscope } from "lucide-react";
import { useLang } from "@/lib/i18n";

type Doctor = {
  id: number;
  name: string;
  specialty: string;
  experience: string;
  image: string;
  bio: string[];
  languages: string;
  availability: string;
  ar: { specialty: string; experience: string; bio: string[]; languages: string; availability: string };
};

export default function DoctorDetail({ doctor }: { doctor: Doctor }) {
  const { t, lang } = useLang();
  const a = lang === "ar" ? doctor.ar : doctor;

  const facts = [
    { icon: Stethoscope, label: t("dd.experience"), value: a.experience },
    { icon: Languages, label: t("dd.languages"), value: a.languages },
    { icon: CalendarDays, label: t("dd.availability"), value: a.availability },
  ];

  return (
    <div className="min-h-screen bg-[#f5f8f6] px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <Link href="/doctors" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#276a5a] hover:underline">
          <ArrowLeft size={16} className="rtl:rotate-180" /> {t("dd.back")}
        </Link>

        <div className="overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-black/5">
          <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[240px_1fr]">
            <div className="mx-auto w-full max-w-[240px]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gray-100">
                <Image src={doctor.image} alt={doctor.name} fill sizes="240px" className="object-cover object-top" />
              </div>
            </div>

            <div>
              <h1 className="text-2xl font-extrabold text-gray-800">{doctor.name.trim()}</h1>
              <p className="mt-1 text-lg font-semibold text-[#276a5a]">{a.specialty}</p>

              <dl className="mt-5 space-y-3 border-t border-gray-100 pt-5">
                {facts.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3 text-sm">
                    <Icon size={16} className="mt-0.5 shrink-0 text-[#276a5a]" />
                    <dt className="w-24 shrink-0 font-semibold text-gray-500">{label}</dt>
                    <dd className="text-gray-800">{value}</dd>
                  </div>
                ))}
              </dl>

              <h2 className="mt-7 text-base font-bold text-gray-800">{t("dd.about")}</h2>
              <ul className="mt-2 space-y-2">
                {a.bio.map((line, i) => (
                  <li key={i} className="flex gap-2 text-sm leading-6 text-gray-600">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2f7d6b]/60" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-100 bg-[#fafbfa] px-6 py-4 text-center text-xs text-gray-500 sm:px-8">
            {t("dd.note")}
          </div>
        </div>
      </div>
    </div>
  );
}
