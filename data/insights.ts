import type { Bi } from "./supportGuide";

/** What the result page says about each level, in both languages. */

export const ACTIONS: Record<string, Bi> = {
  Minimal: {
    en: "Keep your routine, stay active and keep checking in with yourself.",
    ar: "خليك على روتينك، اتحرك، وتابع حالتك من وقت للتاني.",
  },
  Mild: {
    en: "Try improving sleep, moving every day and talking to someone you trust.",
    ar: "جرّب تحسّن نومك، تتحرك كل يوم، وتتكلم مع حد بتثق فيه.",
  },
  Moderate: {
    en: "Talking to a counselor or doctor could help. Try the breathing exercise too.",
    ar: "الكلام مع متخصص أو دكتور ممكن يساعد. جرّب تمرين التنفّس كمان.",
  },
  Severe: {
    en: "Please reach out to a mental health professional soon. You do not have to handle this alone.",
    ar: "حاول توصل لمتخصص صحة نفسية قريب. إنت مش لازم تعدي ده لوحدك.",
  },
};

export const INSIGHT_TITLE: Record<string, Bi> = {
  Minimal: { en: "Stable mood", ar: "مزاج مستقر" },
  Mild: { en: "Mild symptoms", ar: "أعراض خفيفة" },
  Moderate: { en: "Moderate symptoms", ar: "أعراض متوسطة" },
  Severe: { en: "Severe symptoms", ar: "أعراض شديدة" },
};

export const insightMessage = (p: string, g: string): Bi => ({
  en: `Your answers suggest ${p.toLowerCase()} depression symptoms and ${g.toLowerCase()} anxiety symptoms over the last 2 weeks.`,
  ar: `إجاباتك بتشير لأعراض إحباط ${AR_LEVEL[p]} وأعراض قلق ${AR_LEVEL[g]} خلال الأسبوعين اللي فاتوا.`,
});

const AR_LEVEL: Record<string, string> = {
  Minimal: "خفيفة جداً",
  Mild: "خفيفة",
  Moderate: "متوسطة",
  Severe: "شديدة",
};

export const LEVEL_NAME: Record<string, Bi> = {
  Minimal: { en: "Minimal", ar: "خفيف جداً" },
  Mild: { en: "Mild", ar: "خفيف" },
  Moderate: { en: "Moderate", ar: "متوسط" },
  Severe: { en: "Severe", ar: "شديد" },
};

export type Lift = { line: Bi; habits: Bi[]; ideas: Bi[] };

/** Light, kind ideas that go with any result. Not advice and not clinical. */
export const LIFT: Record<string, Lift> = {
  Minimal: {
    line: {
      en: "Look at you, checking in on yourself. That is a good habit to keep.",
      ar: "شوفك بتطمن على نفسك. العادة دي تستاهل تكمّل عليها.",
    },
    habits: [
      { en: "Take a ten-minute walk after your next meal.", ar: "امشي عشر دقايق بعد الأكلة الجاية." },
      { en: "Write down one thing that went well today.", ar: "اكتب حاجة واحدة مشيت كويس النهاردة." },
      { en: "Drink a full glass of water before your phone in the morning.", ar: "اشرب كوباية مية قبل ما تفتح الموبايل الصبح." },
    ],
    ideas: [
      { en: "Message a friend you have not spoken to in a while.", ar: "ابعت لصاحب مش كلمته من فترة." },
      { en: "Learn one small thing, a word, a recipe, a song on an instrument.", ar: "اتعلم حاجة صغيرة: كلمة، وصفة، لحن على آلة." },
    ],
  },
  Mild: {
    line: {
      en: "Small, steady steps count. You do not need a big change to feel a bit lighter.",
      ar: "الخطوات الصغيرة المنتظمة بتفرق. مش محتاج تغيير كبير عشان تحس إنك أخف.",
    },
    habits: [
      { en: "Keep a regular bedtime for three nights in a row.", ar: "خلي ميعاد نومك ثابت تلات ليالي ورا بعض." },
      { en: "Open a window or step outside for five minutes of daylight.", ar: "افتح شباك أو انزل خمس دقايق في النور." },
      { en: "Do one two-minute tidy-up of a small space.", ar: "رتّب حتة صغيرة في دقيقتين." },
    ],
    ideas: [
      { en: "Make your favourite drink slowly, without a screen.", ar: "اعمل مشروبك المفضل على مهلك، من غير شاشة." },
      { en: "Plan one thing this week that you are looking forward to.", ar: "خطّط لحاجة واحدة الأسبوع ده تكون مستنيها." },
    ],
  },
  Moderate: {
    line: {
      en: "This is a heavy stretch, and being gentle with yourself is allowed. One small thing is enough today.",
      ar: "الفترة دي تقيلة، ومن حقك تكون رحيم بنفسك. حاجة صغيرة واحدة كفاية النهاردة.",
    },
    habits: [
      { en: "Eat something warm and simple at a regular time.", ar: "كل حاجة سخنة وبسيطة في ميعاد ثابت." },
      { en: "Try the breathing exercise for one minute.", ar: "جرّب تمرين التنفّس دقيقة واحدة." },
      { en: "Text one person you trust, even just a hello.", ar: "ابعت لحد بتثق فيه، حتى لو سلام بس." },
    ],
    ideas: [
      { en: "Break one big task into the smallest first step, and only do that.", ar: "قسّم مهمة كبيرة لأصغر خطوة أولى، واعملها بس." },
      { en: "Put on a calm playlist or a podcast while you do something easy.", ar: "شغّل حاجة هادية وانت بتعمل حاجة سهلة." },
    ],
  },
  Severe: {
    line: {
      en: "You took a hard step by answering honestly. You deserve care, and you do not have to carry this alone.",
      ar: "خطوة صعبة إنك جاوبت بصدق. إنت تستاهل حد يهتم بيك، ومش لازم تشيل ده لوحدك.",
    },
    habits: [
      { en: "Drink some water and sit somewhere comfortable for a minute.", ar: "اشرب مية واقعد في مكان مريح دقيقة." },
      { en: "Try the one-minute breathing exercise.", ar: "جرّب تمرين التنفّس لمدة دقيقة." },
      { en: "Tell someone near you how you are feeling, or ask them to sit with you.", ar: "قول لحد قريب منك إنت حاسس بإيه، أو اطلب منه يقعد معاك." },
    ],
    ideas: [
      { en: "Look at the Doctors page and pick one person to contact.", ar: "بص على صفحة الأطباء واختار حد واحد تتواصل معاه." },
      { en: "For today, aim for one small kind thing for yourself, nothing more.", ar: "النهاردة هدفك حاجة صغيرة لطيفة لنفسك، ومش أكتر." },
    ],
  },
};

export type StepBi = { title: Bi; text: Bi; href: string; cta: Bi };

export const GOAL_STEP: Record<string, StepBi> = {
  sleep: {
    title: { en: "Wind down tonight", ar: "اهدي الليلة" },
    text: {
      en: "Pick one bedtime and keep it for three nights, with screens away for the last half hour.",
      ar: "اختار ميعاد نوم واحد والتزم بيه تلات ليالي، وابعد الشاشات في النص ساعة الأخيرة.",
    },
    href: "/breathing",
    cta: { en: "Try the breathing exercise", ar: "جرّب تمرين التنفّس" },
  },
  stress: {
    title: { en: "Release some tension", ar: "طلّع شوية توتر" },
    text: {
      en: "One minute of slow breathing is enough to start. Do it when your shoulders feel tight.",
      ar: "دقيقة تنفّس بطيء كفاية للبداية. اعملها لما تحس كتفيك مشدودين.",
    },
    href: "/breathing",
    cta: { en: "Try the breathing exercise", ar: "جرّب تمرين التنفّس" },
  },
  mood: {
    title: { en: "One small lift", ar: "حاجة صغيرة تفرّحك" },
    text: {
      en: "Choose one easy thing you usually enjoy and give it ten minutes today.",
      ar: "اختار حاجة سهلة بتستمتع بيها وعطيها عشر دقايق النهاردة.",
    },
    href: "/resources",
    cta: { en: "See helpful resources", ar: "شوف مصادر مفيدة" },
  },
};

export const RECHECK_STEP: StepBi = {
  title: { en: "Check in again in two weeks", ar: "تابع حالتك تاني بعد أسبوعين" },
  text: {
    en: "One result is a snapshot. Two or three show a trend.",
    ar: "النتيجة الواحدة صورة للحظة. اتنين أو تلاتة بيوروك الاتجاه.",
  },
  href: "/assessment",
  cta: { en: "Plan my next check-in", ar: "حدد متابعتي الجاية" },
};

export const PRO_STEP = (severe: boolean): StepBi => ({
  title: { en: "Talk to someone", ar: "اتكلم مع حد" },
  text: severe
    ? {
        en: "Please reach out to a mental health professional soon. You do not have to handle this alone.",
        ar: "حاول توصل لمتخصص صحة نفسية قريب. إنت مش لازم تعدي ده لوحدك.",
      }
    : {
        en: "A counselor or doctor can help you make sense of these results.",
        ar: "متخصص أو دكتور يقدر يساعدك تفهم النتايج دي.",
      },
  href: "/support",
  cta: { en: "Chat with the support guide", ar: "اتكلم مع دليل الدعم" },
});

export const OWN_STEP: StepBi = {
  title: { en: "Take one calm minute", ar: "خد دقيقة هادية" },
  text: {
    en: "A short breathing break is a gentle place to start.",
    ar: "وقفة تنفّس قصيرة بداية لطيفة.",
  },
  href: "/breathing",
  cta: { en: "Try the breathing exercise", ar: "جرّب تمرين التنفّس" },
};

export const LEARN_STEP: StepBi = {
  title: { en: "Learn something helpful", ar: "اتعلم حاجة مفيدة" },
  text: {
    en: "Short, trusted reading and calming videos for how you are feeling.",
    ar: "قراية قصيرة موثوقة وفيديوهات هادية على قد اللي حاسس بيه.",
  },
  href: "/resources",
  cta: { en: "See helpful resources", ar: "شوف مصادر مفيدة" },
};

export const KEEP_STEP: StepBi = {
  title: { en: "Keep what is working", ar: "حافظ على اللي بينفع" },
  text: {
    en: "Notice what helps you: sleep, movement, people. Keep doing it.",
    ar: "لاحظ إيه اللي بيساعدك: النوم، الحركة، الناس. كمّل عليه.",
  },
  href: "/resources",
  cta: { en: "See helpful resources", ar: "شوف مصادر مفيدة" },
};
