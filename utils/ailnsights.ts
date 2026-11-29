export function getAIInsights(score: number, risk: number) {
    if (score <= 4) {
      return {
        title: "Stable Mental State",
        message: "Your responses show healthy emotional balance.",
        action: "Keep your routine and stay active.",
      };
    }
  
    if (score <= 9) {
      return {
        title: "Mild Stress Detected",
        message: "You may be under mild psychological pressure.",
        action: "Try improving sleep and reducing stress.",
      };
    }
  
    if (score <= 14) {
      return {
        title: "Moderate Concern",
        message: "Symptoms suggest noticeable emotional strain.",
        action: "Talking to someone may help significantly.",
      };
    }
  
    return {
      title: "High Risk Detected",
      message: "Your responses indicate strong distress signals.",
      action: "Professional support is strongly recommended.",
    };
  }