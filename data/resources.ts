import type { Bi } from "./supportGuide";

/**
 * The Resources page. One set of reading and listening for each result level.
 * Every entry names the health source or publisher it comes from, and every
 * link was opened and checked. Nothing here is treatment.
 */

export type ResItem = { title: Bi; desc: Bi; link: string; source: string };

export type Level = {
  title: Bi;
  articles: ResItem[];
  books?: ResItem[];
  exercise?: ResItem;
  videos: ResItem[];
  extra?: boolean;
};

export const RESOURCES: Record<"stable" | "mild" | "moderate" | "severe", Level> = {
  stable: {
    title: {
      en: "You're doing well. Keep maintaining your balance 🌿",
      ar: "انت كويس. حافظ على توازنك 🌿",
    },
    articles: [
      {
        title: { en: "5 steps to mental wellbeing", ar: "5 خطوات لصحتك النفسية" },
        desc: {
          en: "NHS guidance on the everyday things that support mood: connection, movement, sleep, learning and giving.",
          ar: "إرشادات NHS عن الحاجات اليومية اللي بتدعم مزاجك: العلاقات، الحركة، النوم، التعلم، والعطاء.",
        },
        link: "https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/five-steps-to-mental-wellbeing/",
        source: "NHS",
      },
      {
        title: { en: "What is mindfulness?", ar: "إيه هو التركيز الذهني؟" },
        desc: {
          en: "A plain explanation of paying attention to the present moment, and how to start.",
          ar: "شرح بسيط لمعنى إنك تركّز في اللحظة الحالية، وإزاي تبدأ.",
        },
        link: "https://www.mindful.org/what-is-mindfulness/",
        source: "Mindful.org",
      },
    ],
    books: [
      {
        title: { en: "The How of Happiness", ar: "The How of Happiness" },
        desc: {
          en: "Sonja Lyubomirsky, a research psychologist, on what the evidence says actually raises happiness, and the habits that do it.",
          ar: "سونيا ليوبوميرسكي، باحثة في علم النفس، بتشرح الأدلة بتقول إيه عن اللي بيرفع السعادة فعلاً، والعادات اللي بتعمل كده.",
        },
        link: "https://www.penguinrandomhouse.com/books/298918/the-how-of-happiness-by-sonja-lyubomirsky/",
        source: "Penguin Random House",
      },
    ],
    exercise: {
      title: { en: "Bedtime meditation", ar: "تأمل قبل النوم" },
      desc: {
        en: "A short NHS video to settle the body before sleep. Ten minutes, nothing to learn.",
        ar: "فيديو قصير من NHS بيهدي الجسم قبل النوم. عشر دقايق، ومفيش حاجة تتعلمها.",
      },
      link: "https://www.nhs.uk/live-well/exercise/pilates-and-yoga/bedtime-meditation/",
      source: "NHS",
    },
    videos: [
      {
        title: { en: "Daily Calm: 10-minute mindfulness meditation", ar: "Daily Calm: تأمل عشر دقايق" },
        desc: {
          en: "A guided ten minutes on being present. Headphones help.",
          ar: "عشر دقايق موجّهة عن إنك تكون حاضر. السماعات بتساعد.",
        },
        link: "https://www.youtube.com/watch?v=ZToicYcHIOU",
        source: "Calm (YouTube)",
      },
    ],
  },

  mild: {
    title: { en: "You're improving. Keep going 🌱", ar: "انت بتتحسن. خليك كده 🌱" },
    articles: [
      {
        title: { en: "Stress management: techniques and strategies", ar: "التعامل مع الضغط: طرق واستراتيجيات" },
        desc: {
          en: "Practical, evidence-informed ways to lower everyday stress and keep it lower.",
          ar: "طرق عملية مبنية على أدلة تقلل ضغط اليوم وتخليه أخف.",
        },
        link: "https://www.helpguide.org/mental-health/stress-management",
        source: "HelpGuide",
      },
      {
        title: { en: "Benefits of positive thinking", ar: "فوايد التفكير الإيجابي" },
        desc: {
          en: "What positive thinking does and does not do, without the hype.",
          ar: "التفكير الإيجابي بيعمل إيه ومش بيعمل إيه، من غير مبالغة.",
        },
        link: "https://www.verywellmind.com/positive-thinking-2794767",
        source: "Verywell Mind",
      },
    ],
    books: [
      {
        title: { en: "Feeling Good: The New Mood Therapy", ar: "Feeling Good: The New Mood Therapy" },
        desc: {
          en: "David D. Burns. The classic self-help book on cognitive behavioural therapy, widely recommended by clinicians.",
          ar: "ديفيد بيرنز. الكتاب الكلاسيكي عن العلاج المعرفي السلوكي، وأطباء كتير بينصحوا بيه.",
        },
        link: "https://www.harpercollins.com/products/feeling-good-david-d-burns",
        source: "HarperCollins",
      },
    ],
    exercise: {
      title: { en: "Vinyasa flow yoga", ar: "يوغا فينياسا" },
      desc: {
        en: "A gentle NHS yoga video you can follow at home. Move at your own pace and stop whenever you like.",
        ar: "فيديو يوغا هادي من NHS تقدر تمشي عليه في البيت. اتحرك على مهلك، ولو حسّيت إنك تعبت اقف.",
      },
      link: "https://www.nhs.uk/live-well/exercise/pilates-and-yoga/yoga-with-lj/",
      source: "NHS",
    },
    videos: [
      {
        title: { en: "Relaxation: breathing techniques", ar: "الاسترخاء: تمارين التنفّس" },
        desc: {
          en: "An NHS relaxation video that shows slow breathing in real time.",
          ar: "فيديو استرخاء من NHS بيوضّح التنفّس البطيء في الوقت الحقيقي.",
        },
        link: "https://www.youtube.com/watch?v=GqfrbGtorBE",
        source: "NHS (YouTube)",
      },
    ],
  },

  moderate: {
    title: { en: "Take care of yourself. You're not alone 💛", ar: "خد بالك من نفسك. انت مش لوحدك 💛" },
    articles: [
      {
        title: { en: "Get help with anxiety, fear or panic", ar: "اطلب مساعدة مع القلق أو الخوف أو الهلع" },
        desc: {
          en: "NHS guidance on anxiety: what it feels like, what helps, and when to ask for more support.",
          ar: "إرشادات NHS عن القلق: شكله إيه، إيه اللي بيساعد، وامتى تطلب دعم أكتر.",
        },
        link: "https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/anxiety-fear-panic/",
        source: "NHS",
      },
      {
        title: { en: "Self-help for mental health", ar: "مساعدة نفسك في الصحة النفسية" },
        desc: {
          en: "NHS self-help hub: breathing, sleep, low mood and anxiety tools you can start today.",
          ar: "مركز المساعدة الذاتية في NHS: أدوات للتنفّس والنوم والمزاج المنخفض والقلق تبدأ بيها النهاردة.",
        },
        link: "https://www.nhs.uk/mental-health/self-help/",
        source: "NHS",
      },
    ],
    books: [
      {
        title: { en: "The Anxiety and Phobia Workbook", ar: "The Anxiety and Phobia Workbook" },
        desc: {
          en: "Edmund J. Bourne. A practical workbook of exercises for anxiety, panic and worry, used alongside therapy.",
          ar: "إدموند بورن. كتاب تمارين عملي للقلق والهلع والخوف، بيتستخدم جنب العلاج.",
        },
        link: "https://www.newharbinger.com/9781648485572/the-anxiety-and-phobia-workbook/",
        source: "New Harbinger",
      },
    ],
    exercise: {
      title: { en: "Pilates and yoga videos", ar: "فيديوهات بيلاتس ويوغا" },
      desc: {
        en: "NHS exercise videos for stretching and slow movement, including short sessions for when you have little energy.",
        ar: "فيديوهات تمارين من NHS للتمدد والحركة البطيئة، فيها جلسات قصيرة لو طاقتك قليلة.",
      },
      link: "https://www.nhs.uk/live-well/exercise/pilates-and-yoga/",
      source: "NHS",
    },
    videos: [
      {
        title: { en: "How to cope with anxiety: a relaxation technique", ar: "إزاي تتعامل مع القلق: تمرين استرخاء" },
        desc: {
          en: "An NHS video walking through a short relaxation you can use when anxiety rises.",
          ar: "فيديو من NHS بيشرح تمرين استرخاء قصير تستخدمه لما القلق يزيد.",
        },
        link: "https://www.youtube.com/watch?v=3cXGt2d1RyQ",
        source: "NHS (YouTube)",
      },
    ],
  },

  severe: {
    title: { en: "You are not alone. I am here with you 🧡", ar: "انت مش لوحدك. أنا معاك 🧡" },
    articles: [
      {
        title: { en: "Breathing exercises for stress", ar: "تمارين تنفّس للضغط" },
        desc: {
          en: "NHS exercises you can do right now to steady your breathing and your body.",
          ar: "تمارين من NHS تعملها دلوقتي تهدّي بيها نفسك وجسمك.",
        },
        link: "https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/",
        source: "NHS",
      },
      {
        title: { en: "When to seek help: mental disorders", ar: "امتى تطلب مساعدة: الاضطرابات النفسية" },
        desc: {
          en: "The World Health Organization on what mental disorders are and when professional help matters.",
          ar: "منظمة الصحة العالمية عن الاضطرابات النفسية وامتى المساعدة المتخصصة بتفرق.",
        },
        link: "https://www.who.int/news-room/fact-sheets/detail/mental-disorders",
        source: "WHO",
      },
    ],
    books: [
      {
        title: { en: "Mind Over Mood", ar: "Mind Over Mood" },
        desc: {
          en: "Dennis Greenberger and Christine A. Padesky. A structured CBT workbook for low mood and anxiety, second edition.",
          ar: "دينيس جرينبرجر وكريستين باديسكي. كتاب تمارين منظّم للعلاج المعرفي السلوكي للمزاج المنخفض والقلق، الطبعة التانية.",
        },
        link: "https://www.guilford.com/books/Mind-Over-Mood/Greenberger-Padesky/9781462520428",
        source: "Guilford Press",
      },
    ],
    exercise: {
      title: { en: "Bedtime meditation", ar: "تأمل قبل النوم" },
      desc: {
        en: "A short NHS video to settle the body when your mind will not slow down.",
        ar: "فيديو قصير من NHS بيهدي الجسم لما دماغك مش عايزة تهدى.",
      },
      link: "https://www.nhs.uk/live-well/exercise/pilates-and-yoga/bedtime-meditation/",
      source: "NHS",
    },
    videos: [
      {
        title: { en: "Mental wellbeing audio guides", ar: "أدلة صوتية للصحة النفسية" },
        desc: {
          en: "NHS audio guides on low mood, anxiety, sleep and more. Listen with headphones.",
          ar: "أدلة صوتية من NHS عن المزاج المنخفض والقلق والنوم وغيرها. اسمع بالسماعات.",
        },
        link: "https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/mental-wellbeing-audio-guides/",
        source: "NHS",
      },
    ],
    extra: true,
  },
};

/** The sources named on the page, kept in one place so the note stays true. */
export const SOURCES = "NHS, WHO, HelpGuide, Mindful.org, Verywell Mind, Calm, Penguin Random House, HarperCollins, Guilford Press, New Harbinger";
