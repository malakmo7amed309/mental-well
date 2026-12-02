"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import type { Bi } from "@/data/supportGuide";

const OFFER: { title: Bi; body: Bi }[] = [
  {
    title: { en: "Mental health check-in", ar: "فحص الصحة النفسية" },
    body: {
      en: "Take a check-in built on the PHQ-9 and GAD-7 questionnaires to understand how you have been feeling.",
      ar: "اعمل فحص مبني على استبيانَي PHQ-9 و GAD-7 عشان تفهم إنت حاسس بإيه.",
    },
  },
  {
    title: { en: "Plain feedback", ar: "ملاحظات واضحة" },
    body: {
      en: "See your level explained in plain words, with a few things you can try next.",
      ar: "شوف مستواك مشروح بكلام بسيط، مع شوية حاجات تقدر تجربها بعد كده.",
    },
  },
  {
    title: { en: "Tracking over time", ar: "متابعة مع الوقت" },
    body: {
      en: "Your results and mood check-ins stay on your device so you can see how the weeks change.",
      ar: "نتايجك وتسجيل مزاجك بيفضلوا على جهازك عشان تشوف الأسابيع بتتغير إزاي.",
    },
  },
];

const STEPS: { title: Bi; body: Bi }[] = [
  {
    title: { en: "Take the check-in", ar: "اعمل الفحص" },
    body: {
      en: "Answer 16 short questions about the last two weeks, one at a time.",
      ar: "جاوب 16 سؤال قصير عن الأسبوعين اللي فاتوا، سؤال في المرة.",
    },
  },
  {
    title: { en: "Understand the result", ar: "افهم النتيجة" },
    body: {
      en: "Get your level, what it means, and three clear next steps.",
      ar: "اعرف مستواك، معناه إيه، وتلات خطوات واضحة بعد كده.",
    },
  },
  {
    title: { en: "Keep going", ar: "خليك مكمل" },
    body: {
      en: "Use the breathing exercise, the journal and the support guide whenever you need them.",
      ar: "استخدم تمرين التنفّس واليوميات ودليل الدعم وقت ما تحتاجهم.",
    },
  },
];

const WHY: Bi[] = [
  { en: "Easy to use", ar: "سهل الاستخدام" },
  { en: "Private by default", ar: "خاص من الأول" },
  { en: "Plain explanations", ar: "شرح بسيط" },
  { en: "Free", ar: "مجاني" },
];

export default function AboutPage() {
  const { lang } = useLang();
  const tx = (bi: Bi) => (lang === "ar" ? bi.ar : bi.en);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0f1714]">
      {/* Hero */}
      <section className="bg-white px-6 py-20 text-center dark:bg-[#16211d]">
        <h1 className="mb-4 text-5xl font-bold text-[rgba(81,141,112,1)]">MentalWell</h1>

        <p className="mx-auto max-w-2xl text-lg text-gray-600 dark:text-gray-300">
          {lang === "ar"
            ? "بنحاول نساعد الناس تفهم صحتها النفسية وتحسّنها، بفحص سهل ومعلومات واضحة."
            : "We are dedicated to helping people understand and improve their mental well-being through accessible assessments and clear information."}
        </p>

        <Link href="/assessment">
          <button className="mt-6 rounded-full bg-[rgba(81,141,112,1)] px-6 py-3 text-white transition hover:opacity-90">
            {lang === "ar" ? "ابدأ الاختبار" : "Start Assessment"}
          </button>
        </Link>
      </section>

      {/* Mission */}
      <section className="px-6 py-16 text-center">
        <h2 className="mb-4 text-3xl font-bold">{lang === "ar" ? "رسالتنا" : "Our Mission"}</h2>

        <div className="mx-auto max-w-3xl rounded-xl bg-white p-6 shadow dark:bg-[#16211d]">
          <p className="text-gray-600 dark:text-gray-300">
            {lang === "ar"
              ? "هدفنا إن دعم الصحة النفسية يبقى أقرب للناس: أداة فحص سهلة، وملاحظات على قد حالة كل واحد، ومصادر تفهم منها أكتر."
              : "Our goal is to make mental health support more accessible by providing easy-to-use assessment tools, clear feedback, and educational resources."}
          </p>
        </div>
      </section>

      {/* Vision */}
      <section className="bg-white px-6 py-16 dark:bg-[#16211d]">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-3xl font-bold">{lang === "ar" ? "رؤيتنا" : "Our Vision"}</h2>

          <p className="text-lg leading-8 text-gray-600 dark:text-gray-300">
            {lang === "ar"
              ? "بنتمنى مستقبل يكون فيه الدعم النفسي متاح للكل، من غير وصمة، ومن غير تعقيد. عشان كده بنحاول نخلي الأدوات بسيطة والكلام واضح، وتقدر تبدأ من غير حساب."
              : "We envision a future where mental health support is accessible, stigma-free, and available to everyone. That is why the tools stay simple, the wording stays plain, and you can start without an account."}
          </p>
        </div>
      </section>

      {/* What we offer */}
      <section className="px-6 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold">{lang === "ar" ? "بنقدم إيه" : "What We Offer"}</h2>

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {OFFER.map((card, i) => (
            <div key={i} className="rounded-xl bg-white p-6 shadow transition hover:shadow-lg dark:bg-[#16211d]">
              <h3 className="mb-2 text-xl font-bold">{tx(card.title)}</h3>
              <p className="text-gray-600 dark:text-gray-300">{tx(card.body)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white px-6 py-16 dark:bg-[#16211d]">
        <h2 className="mb-12 text-center text-3xl font-bold">{lang === "ar" ? "بيشتغل إزاي" : "How It Works"}</h2>

        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <div key={i} className="p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#518d70] text-2xl font-bold text-white">
                {i + 1}
              </div>
              <h3 className="mb-2 text-xl font-semibold">{tx(step.title)}</h3>
              <p className="text-gray-600 dark:text-gray-300">{tx(step.body)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-white px-6 pb-20 dark:bg-[#16211d]">
        <h2 className="mb-10 text-center text-3xl font-bold">{lang === "ar" ? "ليه Mental Well" : "Why Choose Us"}</h2>

        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 text-center md:grid-cols-4">
          {WHY.map((w, i) => (
            <div key={i} className="rounded-xl bg-[rgba(81,141,112,0.1)] p-4 dark:bg-[rgba(81,141,112,0.18)]">
              {tx(w)}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
