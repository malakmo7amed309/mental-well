export function getXP(score: number) {
    if (score <= 4) return 10;
    if (score <= 9) return 25;
    if (score <= 14) return 50;
    return 80;
  }
  
  export function getUserLevel(xp: number) {
    if (xp < 50) return "Beginner";
    if (xp < 120) return "Growing";
    if (xp < 200) return "Stable";
    return "Strong Mind";
  }