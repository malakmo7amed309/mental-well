export function calculateScore(answers: Record<number, string>) {
  const map: Record<string, number> = {
    "Not at all": 0,
    "Several days": 1,
    "More than half the days": 2,
    "Nearly every day": 3,
  };

  return Object.values(answers).reduce((total, value) => {
    return total + (map[value] ?? 0);
  }, 0);
}