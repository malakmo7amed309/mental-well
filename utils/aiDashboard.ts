export function getAIDashboardInsight(history: any[]) {
    if (!history.length) {
      return {
        mood: "neutral",
        title: "Start Your Journey",
        message: "Take your first assessment to understand your mental health.",
        warning: false,
      };
    }
  
    const latest = history[history.length - 1];
    const previous = history[history.length - 2];
  
    if (!previous) {
      return {
        mood: "neutral",
        title: "Baseline Recorded",
        message: "We are tracking your mental health baseline.",
        warning: false,
      };
    }
  
    if (latest.score < previous.score) {
      return {
        mood: "positive",
        title: "Improving Trend 📈",
        message: "Your mental health is improving. Keep going!",
        warning: false,
      };
    }
  
    if (latest.score > previous.score) {
      return {
        mood: "warning",
        title: "Slight Decline ⚠️",
        message: "We noticed a small decline. Consider relaxation exercises.",
        warning: true,
      };
    }
  
    return {
      mood: "stable",
      title: "Stable",
      message: "No major changes detected.",
      warning: false,
    };
  }