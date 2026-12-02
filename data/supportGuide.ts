/**
 * The support guide's whole script lives here.
 *
 * Rules for anyone editing this file:
 * - It is choice based. Nothing here is typed by the person, and nothing here
 *   diagnoses anything or pretends to be a therapist.
 * - Nothing light or funny may ever appear on the crisis path. The crisis
 *   branch is a single message with the emergency numbers, and it has no
 *   branching and no jokes.
 * - Jokes live in the `jokes` array at the bottom. Malak's own jokes go there,
 *   one object per joke with the English and Arabic versions.
 */

export type Bi = { en: string; ar: string };

export type GuideTopic = {
  id: string;
  label: Bi;
  reply: Bi;
  steps: { en: string[]; ar: string[] };
  light?: boolean;
};

export const FEELINGS: { id: string; label: Bi }[] = [
  { id: "good", label: { en: "Good", ar: "كويس" } },
  { id: "okay", label: { en: "Okay", ar: "عادي" } },
  { id: "low", label: { en: "Low", ar: "مخنوق" } },
  { id: "anxious", label: { en: "Anxious", ar: "قلقان" } },
  { id: "overwhelmed", label: { en: "Overwhelmed", ar: "مضغوط جداً" } },
];

export const FEELING_REPLY: Record<string, Bi> = {
  good: {
    en: "I'm glad to hear that. It is worth noticing what is helping you today.",
    ar: "بيفرحني أسمع كده. يستاهل تلاحظ إيه اللي بيساعدك النهاردة.",
  },
  okay: {
    en: "Thank you for checking in. Okay days count too.",
    ar: "شكراً إنك قلت. الأيام العادية بتتحسب برضه.",
  },
  low: {
    en: "I'm sorry it feels heavy right now. Thank you for saying it out loud.",
    ar: "متأسف إن الدنيا تقيلة دلوقتي. شكراً إنك قلت.",
  },
  anxious: {
    en: "That sounds tiring. Anxious feelings are hard, and you are not weak for having them.",
    ar: "ده بيبقى متعب. القلق صعب، وإنت مش ضعيف عشان حاسس بيه.",
  },
  overwhelmed: {
    en: "That is a lot to carry. Let's slow down together, one small step at a time.",
    ar: "ده كتير على حد. خلينا نهدى مع بعض، خطوة صغيرة كل مرة.",
  },
};

export const TOPICS: GuideTopic[] = [
  {
    id: "sad",
    label: { en: "Feeling sad or empty", ar: "حاسس بإحباط أو فراغ" },
    reply: {
      en: "Feeling sad or empty can make everything seem far away. It is more common than people say, and it can ease with support.",
      ar: "الإحباط أو الفراغ بيخلي كل حاجة بعيدة. ده بيحصل لناس كتير أكتر مما بيتقال، وبيخف مع الدعم.",
    },
    steps: {
      en: [
        "Drink some water and open a window, or step outside for 5 minutes.",
        "Send a short message to one person you trust, even just 'hi'.",
        "Pick one very small task and do only that.",
      ],
      ar: [
        "اشرب مية وافتح شباك، أو انزل خمس دقايق بره.",
        "ابعت رسالة قصيرة لحد بتثق فيه، حتى لو 'سلام'.",
        "اختار حاجة صغيرة جداً واعملها بس.",
      ],
    },
  },
  {
    id: "worry",
    label: { en: "Worry or panic", ar: "قلق أو نوبة هلع" },
    reply: {
      en: "When worry spikes, the body goes into alarm mode. You can tell it to settle.",
      ar: "لما القلق يزيد، الجسم بيدخل وضع الإنذار. تقدر تهديه.",
    },
    steps: {
      en: [
        "Breathe in for 4, hold for 4, out for 6. Repeat 5 times.",
        "Name 5 things you can see and 4 things you can touch.",
        "Remind yourself: this feeling will pass, it is not danger.",
      ],
      ar: [
        "خد نفس 4، امسكه 4، وطلّعه 6. كررها 5 مرات.",
        "سمّي 5 حاجات شايفها و4 حاجات بتلمسها.",
        "قول لنفسك: الإحساس ده هيعدي، ده مش خطر حقيقي.",
      ],
    },
  },
  {
    id: "sleep",
    label: { en: "Trouble sleeping", ar: "مش قادر أنام" },
    reply: {
      en: "Poor sleep makes everything feel harder. A few gentle habits can help.",
      ar: "قلة النوم بتخلي كل حاجة أصعب. شوية عادات بسيطة بتساعد.",
    },
    steps: {
      en: [
        "Keep the same wake-up time every day, even after a bad night.",
        "Put the phone away 30 minutes before bed.",
        "If you cannot sleep after 20 minutes, get up and do something quiet until you feel sleepy.",
      ],
      ar: [
        "خلي ميعاد صحوك ثابت كل يوم، حتى لو نمت وحش.",
        "ابعد الموبايل قبل النوم بنص ساعة.",
        "لو مش قادر تنام بعد 20 دقيقة، قوم اعمل حاجة هادية لحد ما تحس بالنعاس.",
      ],
    },
  },
  {
    id: "work",
    label: { en: "Study or work stress", ar: "ضغط الدراسة أو الشغل" },
    reply: {
      en: "Pressure from study or work is real. You do not need to fix it all today.",
      ar: "ضغط الدراسة أو الشغل حقيقي. مش لازم تحل كل حاجة النهاردة.",
    },
    steps: {
      en: [
        "Write down everything on your mind, then pick the one thing for today.",
        "Work in 25-minute blocks with 5-minute breaks.",
        "Tell someone what is too much. Sharing the load helps.",
      ],
      ar: [
        "اكتب كل اللي في دماغك، واختار حاجة واحدة للنهاردة.",
        "اشتغل 25 دقيقة وخد 5 راحة.",
        "قول لحد إن الحِمل كتير. المشاركة بتخفف.",
      ],
    },
  },
  {
    id: "lonely",
    label: { en: "Feeling lonely", ar: "حاسس إني لوحدي" },
    reply: {
      en: "Loneliness hurts, and it does not mean something is wrong with you.",
      ar: "الوحدة بتوجع، ومش معناها إن فيك حاجة غلط.",
    },
    steps: {
      en: [
        "Reach out to one person today. A call is better than a text if you can.",
        "Spend a little time somewhere with other people around.",
        "Consider talking to a professional. They are used to exactly this.",
      ],
      ar: [
        "كلّم حد النهاردة. مكالمة أحسن من رسالة لو تقدر.",
        "اقعد شوية في مكان فيه ناس حواليك.",
        "فكّر تتكلم مع متخصص. ده شغلهم بالظبط.",
      ],
    },
  },
  {
    id: "family",
    label: { en: "Family", ar: "أهلي" },
    reply: {
      en: "Family can be the hardest place to feel understood. Your feelings about it are allowed.",
      ar: "أصعب مكان تحس فيه إنك مفهوم هو البيت. اللي بتحسه ناحية أهلك مسموح.",
    },
    steps: {
      en: [
        "Write down what you would want to say, without sending it.",
        "Pick one calm moment, not the middle of an argument, for one sentence.",
        "If talking is not safe, talk to someone outside the house you trust.",
      ],
      ar: [
        "اكتب اللي عايز تقوله، من غير ما تبعته.",
        "اختار وقت هادي، مش وسط خناقة، تقول جملة واحدة.",
        "لو الكلام مش آمن، اتكلم مع حد بره البيت بتثق فيه.",
      ],
    },
  },
  {
    id: "worth",
    label: { en: "Doubting myself", ar: "شك في نفسي" },
    reply: {
      en: "A hard day is not a verdict on who you are. Self-doubt is loud, and it is not evidence.",
      ar: "اليوم الصعب مش حكم عليك. الشك في النفس صوته عالي، ومش دليل.",
    },
    steps: {
      en: [
        "Write one thing you did today, however small.",
        "Ask: would I say this to a friend? Say the friend version to yourself.",
        "Put the biggest comparison away for today. Social media counts.",
      ],
      ar: [
        "اكتب حاجة واحدة عملتها النهاردة، مهما كانت صغيرة.",
        "اسأل نفسك: هقول الكلام ده لصاحبي؟ قول لنفسك نفس الكلام.",
        "ابعد أكبر مقارنة النهاردة. السوشيال ميديا بتتحسب.",
      ],
    },
  },
  {
    id: "vent",
    label: { en: "I just want to vent", ar: "عايز أفضفض بس" },
    reply: {
      en: "That is fair. You do not need a solution to be taken seriously. Here is a way to get it out of your head.",
      ar: "حقك. مش لازم يكون فيه حل عشان حد ياخدك بجدية. دي طريقة تطلّع اللي جواك.",
    },
    steps: {
      en: [
        "Open the journal and write it in one go, without editing.",
        "Say the sentence out loud once, alone.",
        "Then choose one thing to do next, even if it is rest.",
      ],
      ar: [
        "افتح يومياتك واكتب على طول، من غير تعديل.",
        "قول الجملة بصوت عالي مرة، وانت لوحدك.",
        "بعدها اختار حاجة واحدة تعملها، حتى لو راحة.",
      ],
    },
  },
  {
    id: "light",
    label: { en: "Something to lift my mood", ar: "حاجة تفرّحني" },
    reply: {
      en: "Let's find something small that helps. No pressure to feel better on command.",
      ar: "خلينا نلاقي حاجة صغيرة تساعد. مفيش ضغط إنك تبقى كويس على طول.",
    },
    steps: {
      en: [
        "Make yourself a hot drink you like and drink it slowly.",
        "Message someone a thing you find funny.",
        "Go outside for five minutes, even to the corner and back.",
      ],
      ar: [
        "اعمل لنفسك مشروب سخن بتحبه واشربه على مهلك.",
        "ابعت لحد حاجة بتضحكك.",
        "انزل خمس دقايق، حتى لو على ناصية الشارع ورجعت.",
      ],
    },
    light: true,
  },
];

/**
 * Malak's jokes. Add one object per joke with both languages; the light branch
 * shows a random one. While this array is empty the light branch uses only the
 * steps above, which is fine and honest.
 */
export const jokes: Bi[] = [];

export const CRISIS_MESSAGE: Bi = {
  en: "I'm going to stop here, because this needs a person, not a script. If you are thinking about hurting yourself or you feel unsafe, please call the ambulance on 123 or the mental health hotline on 16328 now, or tell someone near you. You do not have to handle this alone.",
  ar: "هوقف هنا، لأن ده محتاج إنسان مش سكريبت. لو بتفكر تأذي نفسك أو حاسس إنك مش في أمان، كلّم الإسعاف 123 أو الخط الساخن للصحة النفسية 16328 دلوقتي، أو قول لحد قريب منك. إنت مش لازم تعدّي ده لوحدك.",
};

export const OPENING: Bi[] = [
  {
    en: "Hi, I'm the Mental Well support guide. I am not a person or a therapist. I can listen and share simple coping steps.",
    ar: "أهلاً، أنا دليل الدعم في Mental Well. أنا مش شخص ومش معالج. أقدر أسمعك وأشاركك خطوات بسيطة.",
  },
  {
    en: "How are you feeling right now?",
    ar: "حاسس بإيه دلوقتي؟",
  },
];

export const ASK_TOPIC: Bi = {
  en: "What is bothering you most? Pick the closest one.",
  ar: "إيه أكتر حاجة مضايقاك؟ اختار الأقرب.",
};

export const AFTER_STEPS: Bi = {
  en: "Would you like to talk to someone, try a breathing exercise, or go through another topic?",
  ar: "تحب تتكلم مع حد، تجرب تمرين تنفّس، ولا نعدي على موضوع تاني؟",
};

export const ANOTHER: Bi = {
  en: "Okay. What else is on your mind?",
  ar: "تمام. إيه كمان اللي في دماغك؟",
};

export const RESTART: Bi = {
  en: "Let's start again. How are you feeling right now?",
  ar: "خلينا نبدأ من الأول. حاسس بإيه دلوقتي؟",
};
