export function getAIExplanation(score: number) {
    if (score <= 4) {
      return "Your emotional state is stable. Keep maintaining your routine.";
    }
  
    if (score <= 9) {
      return "You may be experiencing mild stress. Focus on rest and balance.";
    }
  
    if (score <= 14) {
      return "Moderate symptoms detected. Self-care and support are recommended.";
    }
  
    return "High distress detected. Professional support is strongly advised.";
  }