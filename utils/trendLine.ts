/** One gentle sentence about a trend, from real logged data only. No advice, no labels. */
export function moodTrendLine(values: number[]): string {
  if (values.length < 2) return "";
  const recent = values.slice(-5);
  const n = recent.length;
  const first = recent.slice(0, Math.ceil(n / 2));
  const last = recent.slice(Math.floor(n / 2));
  const before = first.reduce((a, b) => a + b, 0) / first.length;
  const now = last.reduce((a, b) => a + b, 0) / last.length;
  const diff = now - before;
  if (diff >= 0.6) return `Your last ${n} check-ins feel a little lighter than the ones before them.`;
  if (diff <= -0.6) return `Your last ${n} check-ins feel a little heavier than the ones before them. Worth noticing, not judging.`;
  if (now >= 4) return `Your last ${n} check-ins have been mostly good, and fairly steady.`;
  if (now < 3) return `Your last ${n} check-ins have been heavy, and fairly steady. That is a lot to carry.`;
  return `Your last ${n} check-ins have been fairly steady. Steady is a fine place to be.`;
}

export function scoreTrendLine(scores: number[]): string {
  if (scores.length < 2) return "";
  const prev = scores[scores.length - 2];
  const now = scores[scores.length - 1];
  const d = now - prev;
  if (d === 0) return "Your latest score is the same as the one before it.";
  if (d < 0) return `Your latest score is ${Math.abs(d)} point${Math.abs(d) === 1 ? "" : "s"} lower than the one before it.`;
  return `Your latest score is ${d} point${d === 1 ? "" : "s"} higher than the one before it. One score is a snapshot, not a trend.`;
}
