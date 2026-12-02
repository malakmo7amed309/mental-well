/**
 * The four answers, in the order the instruments print them.
 * The English value is what gets stored and scored; `ar` is what Arabic reads.
 */
export const options = [
  "Not at all",
  "Several days",
  "More than half the days",
  "Nearly every day",
];

export const OPTION_AR: Record<string, string> = {
  "Not at all": "ولا مرة",
  "Several days": "عدة أيام",
  "More than half the days": "أكثر من نصف الأيام",
  "Nearly every day": "تقريباً كل يوم",
};
