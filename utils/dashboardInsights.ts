export function getDashboardInsight(
  latestScore: number,
  previousScore: number,
  lang: "en" | "ar" = "en"
) {
  const ar = lang === "ar";
  if (previousScore === undefined || previousScore === null)
    return ar ? "اعمل اختبار تاني عشان تشوف التقدم." : "Complete another assessment to see progress.";

  if (latestScore < previousScore)
    return ar ? "تمام! درجتك اتحسنت عن الاختبار اللي قبله." : "Great! Your score improved compared to the last assessment.";

  if (latestScore > previousScore)
    return ar ? "درجتك زادت. يفضل تراجع التوصيات." : "Your score increased. Consider reviewing the recommendations.";

  return ar ? "درجتك ثابتة." : "Your score remained stable.";
}
