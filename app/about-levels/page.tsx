"use client";

import LevelCard from "@/components/LevelCard";
import { useLang } from "@/lib/i18n";
import "@/styles/levels.css";

const CARDS = [
  {
    title: { en: "Assessment Overview", ar: "نظرة عامة على الفحص" },
    bestFor: { en: "Anyone who wants to understand their current mental well-being", ar: "أي حد عايز يفهم حالته النفسية دلوقتي" },
    description: {
      en: ["Complete questionnaire", "Covers stress, anxiety, and mood", "Easy and straightforward questions"],
      ar: ["استبيان كامل", "بيغطي الضغط والقلق والمزاج", "أسئلة سهلة ومباشرة"],
    },
  },
  {
    title: { en: "Accurate Evaluation", ar: "تقييم دقيق" },
    bestFor: { en: "Getting reliable results.", ar: "نتايج تقدر تعتمد عليها." },
    description: {
      en: ["Responses are carefully analyzed", "Based on validated assessment methods", "Designed to provide meaningful insights"],
      ar: ["الإجابات بتتحلل بعناية", "مبني على طرق تقييم معتمدة", "مصمم يديك صورة مفهومة"],
    },
  },
  {
    title: { en: "Automatic Level Detection", ar: "تحديد المستوى تلقائياً" },
    bestFor: { en: "Understanding your current status.", ar: "تعرف وضعك الحالي." },
    description: {
      en: ["No need to choose a level", "Your score determines your level automatically", "Reflects your overall assessment results"],
      ar: ["مش محتاج تختار مستوى", "درجتك هي اللي بتحدد مستواك", "بيعكس نتيجة الفحص ككل"],
    },
  },
  {
    title: { en: "Personalized Feedback", ar: "ملاحظات مخصصة ليك" },
    bestFor: { en: "Learning what to do next.", ar: "تعرف تعمل إيه بعد كده." },
    description: {
      en: ["Clear explanation of results", "Helpful recommendations", "Guidance based on your responses"],
      ar: ["شرح واضح للنتيجة", "توصيات مفيدة", "إرشاد مبني على إجاباتك"],
    },
  },
];

export default function AboutLevelsPage() {
  const { lang } = useLang();
  const tx = (bi: { en: string; ar: string }) => (lang === "ar" ? bi.ar : bi.en);

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-4xl">
        <div className="container">
          <h1 className="title">{lang === "ar" ? "قبل ما نبدأ" : "Before We Begin"}</h1>

          <p className="subtitle">
            {lang === "ar"
              ? "جاوب على الأسئلة بصدق عشان تاخد فحص وملاحظات على قد حالتك."
              : "Answer the questions honestly to receive a personalized assessment and feedback."}
          </p>

          <div className="levels-wrapper">
            {CARDS.map((card, i) => (
              <LevelCard
                key={i}
                icon=""
                title={tx(card.title)}
                bestFor={tx(card.bestFor)}
                description={lang === "ar" ? card.description.ar : card.description.en}
                bestForLabel={lang === "ar" ? "الأنسب لـ:" : "Best for:"}
                descLabel={lang === "ar" ? "الوصف:" : "Description:"}
                delay={i * 0.2}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
