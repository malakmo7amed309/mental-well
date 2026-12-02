export type Question = {
  id: number;
  question: string;
  /** The published Arabic wording. */
  ar: string;
  section: "phq" | "gad";
};

// PHQ-9 (depression) and GAD-7 (anxiety). Both questionnaires are free to use.
// The Arabic is the published Arabic translation of each instrument, not a
// translation of our own; see data/options.ts for the matching response scale.
export const phqQuestions: Question[] = [
  { id: 1, section: "phq", question: "Little interest or pleasure in doing things", ar: "التقليل من الاهتمام أو المتعة في القيام بالأشياء" },
  { id: 2, section: "phq", question: "Feeling down, depressed, or hopeless", ar: "الشعور بالإحباط أو الاكتئاب أو اليأس" },
  { id: 3, section: "phq", question: "Trouble falling or staying asleep, or sleeping too much", ar: "صعوبة في النوم أو الاستمرار في النوم أو النوم كثيراً" },
  { id: 4, section: "phq", question: "Feeling tired or having little energy", ar: "الشعور بالتعب أو قلة الطاقة" },
  { id: 5, section: "phq", question: "Poor appetite or overeating", ar: "ضعف الشهية أو الإفراط في تناول الطعام" },
  { id: 6, section: "phq", question: "Feeling bad about yourself, or that you are a failure or have let yourself or your family down", ar: "الشعور بالسوء تجاه نفسك، أو أنك فاشل أو خذلت نفسك أو عائلتك" },
  { id: 7, section: "phq", question: "Trouble concentrating on things, such as reading or watching television", ar: "صعوبة في التركيز على الأشياء، مثل قراءة الصحف أو مشاهدة التلفزيون" },
  { id: 8, section: "phq", question: "Moving or speaking so slowly that others could notice, or being so fidgety or restless that you move around a lot more than usual", ar: "هل تتحرك أو تتحدث ببطء لدرجة أن الآخرين قد لاحظوا؟ أو العكس، أن تكون متألماً أو مضطرباً لدرجة أنك تتحرك أكثر بكثير من المعتاد" },
  { id: 9, section: "phq", question: "Thoughts that you would be better off dead, or of hurting yourself in some way", ar: "أفكار أنه سيكون من الأفضل لك الموت أو إيذاء نفسك بطريقة ما" },
];

export const gadQuestions: Question[] = [
  { id: 10, section: "gad", question: "Feeling nervous, anxious, or on edge", ar: "الشعور بالتوتر أو القلق أو الحذر" },
  { id: 11, section: "gad", question: "Not being able to stop or control worrying", ar: "عدم القدرة على التوقف أو التحكم في القلق" },
  { id: 12, section: "gad", question: "Worrying too much about different things", ar: "القلق كثيراً بشأن الأشياء المختلفة" },
  { id: 13, section: "gad", question: "Trouble relaxing", ar: "صعوبة في الاسترخاء" },
  { id: 14, section: "gad", question: "Being so restless that it is hard to sit still", ar: "كونك مضطرباً لدرجة أنه من الصعب الجلوس ساكناً" },
  { id: 15, section: "gad", question: "Becoming easily annoyed or irritable", ar: "أن تصبح منزعجاً أو متهيّجاً بسهولة" },
  { id: 16, section: "gad", question: "Feeling afraid, as if something awful might happen", ar: "الشعور بالخوف كما لو أن شيئاً فظيعاً قد يحدث" },
];

export const allQuestions: Question[] = [...phqQuestions, ...gadQuestions];
