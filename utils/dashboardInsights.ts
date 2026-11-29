export function getDashboardInsight(
    latestScore: number,
    previousScore: number
  ) {
    if (previousScore === undefined || previousScore === null)
      return "Complete another assessment to see progress.";
  
    if (latestScore < previousScore)
      return "Great! Your score improved compared to the last assessment.";
  
    if (latestScore > previousScore)
      return "Your score increased. Consider reviewing the recommendations.";
  
    return "Your score remained stable.";
  }


 