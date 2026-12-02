export function getAIDashboardInsight(history: any[], lang: "en" | "ar" = "en") {
    const ar = lang === "ar";
    if (!history.length) {
      return {
        mood: "neutral",
        title: ar ? "ابدأ رحلتك" : "Start Your Journey",
        message: ar ? "اعمل أول اختبار عشان تفهم صحتك النفسية." : "Take your first assessment to understand your mental health.",
        warning: false,
      };
    }
  
    // History is saved newest first, and the score field is called phq.
    const scoreOf = (h: any) => Number(h?.phq ?? h?.score ?? 0);
    const latest = { score: scoreOf(history[0]) };
    const previous = { score: scoreOf(history[1]) };
  
    if (!previous) {
      return {
        mood: "neutral",
        title: ar ? "سجلنا نقطة البداية" : "Baseline Recorded",
        message: ar ? "بنيتابع نقطة البداية بتاعتك." : "We are tracking your mental health baseline.",
        warning: false,
      };
    }
  
    if (latest.score < previous.score) {
      return {
        mood: "positive",
        title: ar ? "فيه تحسن" : "Improving Trend 📈",
        message: ar ? "حالتك بتتحسن. كمّل!" : "Your mental health is improving. Keep going!",
        warning: false,
      };
    }
  
    if (latest.score > previous.score) {
      return {
        mood: "warning",
        title: ar ? "نزلة بسيطة" : "Slight Decline ⚠️",
        message: ar ? "لاحظنا نزلة بسيطة. جرّب تمارين الاسترخاء." : "We noticed a small decline. Consider relaxation exercises.",
        warning: true,
      };
    }
  
    return {
      mood: "stable",
      title: ar ? "ثابت" : "Stable",
      message: ar ? "مفيش تغيير كبير." : "No major changes detected.",
      warning: false,
    };
  }