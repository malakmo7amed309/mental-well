export function getAchievements(
    assessments: number,
    hasMood: boolean,
    visitedBreathing: boolean,
    visitedResources: boolean,
    improved: boolean
  ) {
    const achievements = [];
  
    if (assessments >= 1)
      achievements.push("🥇 First Assessment");
  
    if (assessments >= 3)
      achievements.push("🥈 Completed 3 Assessments");
  
    if (assessments >= 5)
      achievements.push("🥉 Completed 5 Assessments");
  
    if (assessments >= 10)
      achievements.push("🏆 Mental Health Explorer");
  
    if (hasMood)
      achievements.push("😊 Mood Tracker User");
  
    if (visitedBreathing)
      achievements.push("🫁 Relaxation Explorer");
  
    if (visitedResources)
      achievements.push("📚 Resource Reader");
  
    if (improved)
      achievements.push("📈 Improvement Detected");
  
    return achievements;
  }