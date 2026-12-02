"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "ar";

const KEY = "lang";

export function getLang(): Lang {
  try {
    return localStorage.getItem(KEY) === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
}

export function applyLang(l: Lang) {
  const root = document.documentElement;
  root.lang = l;
  root.dir = l === "ar" ? "rtl" : "ltr";
  try {
    localStorage.setItem(KEY, l);
  } catch {}
  window.dispatchEvent(new Event("lang-change"));
}

/** Every user-facing string that has an Arabic version lives here. */
const DICT = {
  // nav
  "nav.assessment": { en: "Assessment", ar: "الاختبار" },
  "nav.dashboard": { en: "Dashboard", ar: "لوحتي" },
  "nav.journal": { en: "Journal", ar: "يومياتي" },
  "nav.doctors": { en: "Doctors", ar: "الأطباء" },
  "nav.resources": { en: "Resources", ar: "مصادر" },
  "nav.support": { en: "Support", ar: "الدعم" },
  "nav.result": { en: "Result", ar: "النتيجة" },
  "nav.profile": { en: "Profile", ar: "حسابي" },
  "nav.signIn": { en: "Sign in", ar: "تسجيل الدخول" },
  "nav.signUp": { en: "Sign up", ar: "حساب جديد" },
  "nav.hi": { en: "Hi", ar: "أهلاً" },
  "nav.logout": { en: "Log out", ar: "تسجيل الخروج" },
  "nav.openMenu": { en: "Open menu", ar: "فتح القائمة" },
  "nav.closeMenu": { en: "Close menu", ar: "إغلاق القائمة" },
  "nav.darkMode": { en: "Dark", ar: "ليلي" },
  "nav.lightMode": { en: "Light", ar: "نهاري" },
  "nav.largerText": { en: "Larger text", ar: "خط أكبر" },
  "nav.normalText": { en: "Normal text", ar: "خط عادي" },
  "nav.arabic": { en: "العربية", ar: "English" },
  "nav.arabicLabel": { en: "Switch to Arabic", ar: "التبديل إلى الإنجليزية" },

  // footer
  "footer.crisis": { en: "Need to talk to someone now? Mental health hotline in Egypt:", ar: "محتاج تتكلم مع حد دلوقتي؟ الخط الساخن للصحة النفسية في مصر:" },
  "footer.emergency": { en: "Emergency:", ar: "الطوارئ:" },

  // home
  "home.badge": { en: "Free and private", ar: "مجاني وخاص" },
  "home.title": { en: "Understand your mental health, one step at a time", ar: "افهم صحتك النفسية، خطوة بخطوة" },
  "home.sub": { en: "A simple screening tool that helps you check in with yourself, understand your results and find support.", ar: "أداة بسيطة تساعدك تطمن على نفسك، تفهم نتيجتك، وتلاقي دعم." },
  "home.start": { en: "Start Assessment", ar: "ابدأ الاختبار" },
  "home.learnMore": { en: "Learn more", ar: "اعرف أكتر" },
  "home.f1.title": { en: "Guided Assessment", ar: "اختبار مُرتّب" },
  "home.f1.desc": { en: "Nine short questions based on the PHQ-9 screening questionnaire, one at a time, with a review step before you submit.", ar: "تسعة أسئلة قصيرة من استبيان PHQ-9، سؤال واحد في المرة، ومراجعة قبل ما تبعت." },
  "home.f2.title": { en: "Clear Results", ar: "نتيجة واضحة" },
  "home.f2.desc": { en: "See your score, your level and simple next steps right after the test, and keep your history on your own device.", ar: "شوف درجتك ومستواك وخطوات بسيطة بعد الاختبار، وتاريخك محفوظ على جهازك." },
  "home.f3.title": { en: "Breathing Exercise", ar: "تمرين تنفّس" },
  "home.f3.desc": { en: "A calm guided breathing timer you can use any time you feel overwhelmed.", ar: "مؤقّت تنفّس هادي تقدر تستخدمه في أي وقت تحس فيه إنك مضغوط." },
  "home.f4.title": { en: "Support & Resources", ar: "دعم ومصادر" },
  "home.f4.desc": { en: "Helpful articles, videos and a list of mental health professionals when you want to talk to someone.", ar: "مقالات وفيديوهات مفيدة وقائمة بأطباء نفسيين لو حبيت تتكلم مع حد." },
  "home.how": { en: "How it works", ar: "إزاي بيشتغل" },
  "home.s1.title": { en: "Answer", ar: "جاوب" },
  "home.s1.desc": { en: "Take the short questionnaire in about two minutes.", ar: "خد الاستبيان القصير في حوالي دقيقتين." },
  "home.s2.title": { en: "Understand", ar: "افهم" },
  "home.s2.desc": { en: "Get your level with a plain explanation.", ar: "اعرف مستواك بشرح بسيط." },
  "home.s3.title": { en: "Improve", ar: "اتحسّن" },
  "home.s3.desc": { en: "Follow tips, breathe, and track your progress.", ar: "اتبع نصائح، خد نفس عميق، وتابع تقدمك." },
  "home.disclaimer": { en: "Mental Well is a screening aid, not a medical diagnosis. If you feel unsafe or in crisis, contact local emergency services or a mental health professional right away.", ar: "منتال ويل أداة فحص مبدئي، مش تشخيص طبي. لو حسّيت إنك في خطر أو في أزمة، كلّم الطوارئ أو متخصص صحة نفسية على طول." },
  "home.rights": { en: "Mental Well © 2026", ar: "منتال ويل © 2026" },

  // journal
  "j.title": { en: "Private journal", ar: "يومياتي الخاصة" },
  "j.sub": { en: "A place to put the day down in your own words. Nothing here is scored, and nothing is shared.", ar: "مكان تكتب فيه يومك بكلامك. مفيش حاجة هنا بتتحسب، ومفيش حاجة بتتشارك." },
  "j.privacyStrong": { en: "Only this device holds it.", ar: "الجهاز ده بس اللي شايلها." },
  "j.privacy": { en: "Your entries stay in this browser. They are never sent to a server, never shown in your report, and never seen by anyone else. Clearing your data on the profile page deletes them.", ar: "كتاباتك محفوظة في المتصفح ده بس. مش بتتبعت لأي سيرفر، ومش بتظهر في تقريرك، ومحدش تاني بيشوفها. لو مسحت بياناتك من صفحة حسابك هتتمسح." },
  "j.howWasToday": { en: "How was today?", ar: "يومك كان عامل إيه؟" },
  "j.placeholder": { en: "Start anywhere. No one else will read it.", ar: "ابدأ من أي حتة. محدش هقراه." },
  "j.moodHint": { en: "Mood, if you want to tag it", ar: "المزاج، لو حبيت تسجله" },
  "j.save": { en: "Save entry", ar: "احفظ" },
  "j.saved": { en: "Saved in this browser.", ar: "اتحفظ على المتصفح ده." },
  "j.needText": { en: "Write something first, even one line.", ar: "اكتب حاجة الأول، حتى سطر واحد." },
  "j.deleted": { en: "Entry deleted.", ar: "اتمسحت." },
  "j.empty": { en: "Your journal is empty.", ar: "يومياتك فاضية." },
  "j.emptyHint": { en: "One honest line is enough to start. Writing about a hard day tends to make it sit a little easier.", ar: "سطر واحد صادق كفاية للبداية. الكتابة عن يوم صعب بتخليه أخف شوية." },
  "j.none": { en: "Nothing written yet", ar: "لسه مفيش حاجة مكتوبة" },
  "j.one": { en: "1 entry on this device", ar: "تدوينة واحدة على الجهاز ده" },
  "j.many": { en: "entries on this device", ar: "تدوينات على الجهاز ده" },
  "j.delete": { en: "Delete this entry", ar: "امسح التدوينة" },
  "j.confirm": { en: "Delete this entry?", ar: "تمسح التدوينة دي؟" },
  "j.cancel": { en: "Cancel", ar: "إلغاء" },
  "j.yesDelete": { en: "Yes, delete", ar: "أيوه، امسح" },
  "j.openDashboard": { en: "Want to see how this week has been?", ar: "عايز تشوف الأسبوع ده كان عامل إيه؟" },
  "j.dashboardLink": { en: "Open the dashboard", ar: "افتح لوحتك" },

  // moods
  "mood.great": { en: "Great", ar: "تمام" },
  "mood.good": { en: "Good", ar: "كويس" },
  "mood.okay": { en: "Okay", ar: "عادي" },
  "mood.bad": { en: "Bad", ar: "وحش" },
  "mood.veryBad": { en: "Very bad", ar: "وحش جداً" },
} as const;

export type DictKey = keyof typeof DICT;

type Ctx = { lang: Lang; dir: "ltr" | "rtl"; setLang: (l: Lang) => void; t: (k: DictKey) => string };

const LangContext = createContext<Ctx>({ lang: "en", dir: "ltr", setLang: () => {}, t: (k) => DICT[k].en });

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const sync = () => setLangState(getLang());
    sync();
    window.addEventListener("lang-change", sync);
    return () => window.removeEventListener("lang-change", sync);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const value: Ctx = {
    lang,
    dir: lang === "ar" ? "rtl" : "ltr",
    setLang: (l) => {
      applyLang(l);
      setLangState(l);
    },
    t: (k) => (lang === "ar" ? DICT[k].ar : DICT[k].en),
  };

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

export function LangToggle({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useLang();
  return (
    <button
      type="button"
      onClick={() => setLang(lang === "ar" ? "en" : "ar")}
      aria-label={t("nav.arabicLabel")}
      title={t("nav.arabicLabel")}
      data-testid="lang-toggle"
      className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition hover:bg-white/15 ${className}`}
    >
      <span className="font-semibold">{t("nav.arabic")}</span>
    </button>
  );
}
