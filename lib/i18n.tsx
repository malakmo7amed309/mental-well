"use client";

import { createContext, useContext, useEffect, useState } from"react";

export type Lang ="en"|"ar";

const KEY ="lang";

/** Arabic is the default until someone picks otherwise. */
export function getLang(): Lang {
  try {
    return localStorage.getItem(KEY) ==="en"?"en":"ar";
  } catch {
    return"ar";
  }
}

export function applyLang(l: Lang) {
  const root = document.documentElement;
  root.lang = l;
  root.dir = l ==="ar"?"rtl":"ltr";
  try {
    localStorage.setItem(KEY, l);
  } catch {}
  window.dispatchEvent(new Event("lang-change"));
}

/** Every user-facing string that has an Arabic version lives here. */
const DICT = {
  // nav
"nav.assessment": { en: "Assessment", ar: "الاختبار"},
"nav.dashboard": { en: "Dashboard", ar: "لوحتي"},
"nav.journal": { en: "Journal", ar: "يومياتي"},
"nav.doctors": { en: "Doctors", ar: "الأطباء"},
"nav.resources": { en: "Resources", ar: "مصادر"},
"nav.support": { en: "Support", ar: "الدعم"},
"nav.result": { en: "Result", ar: "النتيجة"},
"nav.profile": { en: "Profile", ar: "حسابي"},
"nav.signIn": { en: "Sign in", ar: "تسجيل الدخول"},
"nav.signUp": { en: "Sign up", ar: "حساب جديد"},
"nav.hi": { en: "Hi", ar: "أهلاً"},
"nav.logout": { en: "Log out", ar: "تسجيل الخروج"},
"nav.openMenu": { en: "Open menu", ar: "فتح القائمة"},
"nav.closeMenu": { en: "Close menu", ar: "إغلاق القائمة"},
"nav.darkMode": { en: "Dark", ar: "ليلي"},
"nav.lightMode": { en: "Light", ar: "نهاري"},
"nav.largerText": { en: "Larger text", ar: "خط أكبر"},
"nav.normalText": { en: "Normal text", ar: "خط عادي"},
"nav.arabic": { en: "العربية", ar: "English"},
"nav.arabicLabel": { en: "Switch to Arabic", ar: "التبديل إلى الإنجليزية"},

  // footer
"footer.crisis": { en: "Need to talk to someone now? Mental health hotline in Egypt:", ar: "محتاج تتكلم مع حد دلوقتي؟ الخط الساخن للصحة النفسية في مصر:"},
"footer.emergency": { en: "Emergency:", ar: "الطوارئ:"},

  // home
"home.badge": { en: "Free and private", ar: "مجاني وخاص"},
"home.title": { en: "Understand your mental health, one step at a time", ar: "افهم صحتك النفسية، خطوة بخطوة"},
"home.sub": { en: "A simple screening tool that helps you check in with yourself, understand your results and find support.", ar: "أداة بسيطة تساعدك تطمن على نفسك، تفهم نتيجتك، وتلاقي دعم."},
"home.start": { en: "Start Assessment", ar: "ابدأ الاختبار"},
"home.learnMore": { en: "Learn more", ar: "اعرف أكتر"},
"home.f1.title": { en: "Guided Assessment", ar: "اختبار مُرتّب"},
"home.f1.desc": { en: "Nine short questions based on the PHQ-9 screening questionnaire, one at a time, with a review step before you submit.", ar: "تسعة أسئلة قصيرة من استبيان PHQ-9، سؤال واحد في المرة، ومراجعة قبل ما تبعت."},
"home.f2.title": { en: "Clear Results", ar: "نتيجة واضحة"},
"home.f2.desc": { en: "See your score, your level and simple next steps right after the test, and keep your history on your own device.", ar: "شوف درجتك ومستواك وخطوات بسيطة بعد الاختبار، وتاريخك محفوظ على جهازك."},
"home.f3.title": { en: "Breathing Exercise", ar: "تمرين تنفّس"},
"home.f3.desc": { en: "A calm guided breathing timer you can use any time you feel overwhelmed.", ar: "مؤقّت تنفّس هادي تقدر تستخدمه في أي وقت تحس فيه إنك مضغوط."},
"home.f4.title": { en: "Support & Resources", ar: "دعم ومصادر"},
"home.f4.desc": { en: "Helpful articles, videos and a list of mental health professionals when you want to talk to someone.", ar: "مقالات وفيديوهات مفيدة وقائمة بأطباء نفسيين لو حبيت تتكلم مع حد."},
"home.how": { en: "How it works", ar: "إزاي بيشتغل"},
"home.s1.title": { en: "Answer", ar: "جاوب"},
"home.s1.desc": { en: "Take the short questionnaire in about two minutes.", ar: "خد الاستبيان القصير في حوالي دقيقتين."},
"home.s2.title": { en: "Understand", ar: "افهم"},
"home.s2.desc": { en: "Get your level with a plain explanation.", ar: "اعرف مستواك بشرح بسيط."},
"home.s3.title": { en: "Improve", ar: "اتحسّن"},
"home.s3.desc": { en: "Follow tips, breathe, and track your progress.", ar: "اتبع نصائح، خد نفس عميق، وتابع تقدمك."},
"home.disclaimer": { en: "Mental Well is a screening aid, not a medical diagnosis. If you feel unsafe or in crisis, contact local emergency services or a mental health professional right away.", ar: "Mental Well أداة فحص مبدئي، مش تشخيص طبي. لو حسّيت إنك في خطر أو في أزمة، كلّم الطوارئ أو متخصص صحة نفسية على طول."},
"home.rights": { en: "Mental Well © 2026", ar: "Mental Well © 2026"},

  // journal
"j.title": { en: "Private journal", ar: "يومياتي الخاصة"},
"j.sub": { en: "A place to put the day down in your own words. Nothing here is scored, and nothing is shared.", ar: "مكان تكتب فيه يومك بكلامك. مفيش حاجة هنا بتتحسب، ومفيش حاجة بتتشارك."},
"j.privacyStrong": { en: "Only this device holds it.", ar: "الجهاز ده بس اللي شايلها."},
"j.privacy": { en: "Your entries stay in this browser. They are never sent to a server, never shown in your report, and never seen by anyone else. Clearing your data on the profile page deletes them.", ar: "كتاباتك محفوظة في المتصفح ده بس. مش بتتبعت لأي سيرفر، ومش بتظهر في تقريرك، ومحدش تاني بيشوفها. لو مسحت بياناتك من صفحة حسابك هتتمسح."},
"j.howWasToday": { en: "How was today?", ar: "يومك كان عامل إيه؟"},
"j.placeholder": { en: "Start anywhere. No one else will read it.", ar: "ابدأ من أي حتة. محدش هقراه."},
"j.moodHint": { en: "Mood, if you want to tag it", ar: "المزاج، لو حبيت تسجله"},
"j.save": { en: "Save entry", ar: "احفظ"},
"j.saved": { en: "Saved in this browser.", ar: "اتحفظ على المتصفح ده."},
"j.needText": { en: "Write something first, even one line.", ar: "اكتب حاجة الأول، حتى سطر واحد."},
"j.deleted": { en: "Entry deleted.", ar: "اتمسحت."},
"j.empty": { en: "Your journal is empty.", ar: "يومياتك فاضية."},
"j.emptyHint": { en: "One honest line is enough to start. Writing about a hard day tends to make it sit a little easier.", ar: "سطر واحد صادق كفاية للبداية. الكتابة عن يوم صعب بتخليه أخف شوية."},
"j.none": { en: "Nothing written yet", ar: "لسه مفيش حاجة مكتوبة"},
"j.one": { en: "1 entry on this device", ar: "تدوينة واحدة على الجهاز ده"},
"j.many": { en: "entries on this device", ar: "تدوينات على الجهاز ده"},
"j.delete": { en: "Delete this entry", ar: "امسح التدوينة"},
"j.confirm": { en: "Delete this entry?", ar: "تمسح التدوينة دي؟"},
"j.cancel": { en: "Cancel", ar: "إلغاء"},
"j.yesDelete": { en: "Yes, delete", ar: "أيوه، امسح"},
"j.openDashboard": { en: "Want to see how this week has been?", ar: "عايز تشوف الأسبوع ده كان عامل إيه؟"},
"j.dashboardLink": { en: "Open the dashboard", ar: "افتح لوحتك"},

  // moods
"mood.great": { en: "Great", ar: "تمام"},
"mood.good": { en: "Good", ar: "كويس"},
"mood.okay": { en: "Okay", ar: "عادي"},
"mood.bad": { en: "Bad", ar: "وحش"},
"mood.veryBad": { en: "Very bad", ar: "وحش جداً"},

  // moment panel
"mb.button": { en: "I need a moment", ar: "محتاج لحظة"},
"mb.title": { en: "Take a moment", ar: "خد لحظة"},
"mb.sub": { en: "Nothing to fix. Just slow down for a minute.", ar: "مفيش حاجة لازم تتصلح. بس اهدى دقيقة."},
"mb.tabGround": { en: "5-4-3-2-1 grounding", ar: "تمرين 5-4-3-2-1"},
"mb.tabBreathe": { en: "Breathe", ar: "تنفّس"},
"mb.g1": { en: "Name 5 things you can see.", ar: "سمّي 5 حاجات شايفها."},
"mb.g2": { en: "Notice 4 things you can feel, like your feet on the floor.", ar: "حسّ بـ4 حاجات بتلمسها، زي رجليك على الأرض."},
"mb.g3": { en: "Listen for 3 things you can hear.", ar: "اسمع 3 حاجات حواليها صوت."},
"mb.g4": { en: "Find 2 things you can smell, or like the smell of.", ar: "شم 2 ريحة، أو 2 ريحة بتحبها."},
"mb.g5": { en: "Name 1 thing you can taste, or 1 kind thing about yourself.", ar: "دوّق حاجة واحدة، أو قول حاجة حلوة عن نفسك."},
"mb.step": { en: "Step", ar: "خطوة"},
"mb.of": { en: "of", ar: "من"},
"mb.takeTime": { en: "Take your time.", ar: "خد وقتك."},
"mb.back": { en: "Back", ar: "رجوع"},
"mb.next": { en: "Next", ar: "التالي"},
"mb.steadier": { en: "I feel a bit steadier", ar: "بقيت أهدى شوية"},
"mb.breatheLine": { en: "Breathe in as the circle grows, out as it shrinks.", ar: "خد نفس وانت شايف الدايرة بتكبر، وطلّعه وهي بتصغر."},
"mb.breatheHint": { en: "About 4 seconds in, 4 seconds out. Do it for a minute.", ar: "حوالي 4 ثواني شهيق و4 زفير. كررها دقيقة."},
"mb.talkNow": { en: "Need to talk to someone now?", ar: "محتاج تتكلم مع حد دلوقتي؟"},
"mb.hotline": { en: "Hotline 16328", ar: "الخط الساخن 16328"},
"mb.emergency": { en: "Emergency 123", ar: "الطوارئ 123"},
"mb.close": { en: "Close", ar: "إغلاق"},

  // assessment intro
"ai.title": { en: "Before we begin", ar: "قبل ما نبدأ"},
"ai.sub": { en: "A calm, private check-in on how the last two weeks have felt.", ar: "وقفة هادية وخاصة على آخر أسبوعين عدّوا إزاي."},
"ai.p1": { en: "It takes about 3 minutes. 16 short questions, one at a time. You can go back.", ar: "حوالي 3 دقايق. 16 سؤال قصير، واحد في المرة، وتقدر ترجع."},
"ai.p2": { en: "It is a screening aid, not a diagnosis. Only a qualified professional can diagnose a condition.", ar: "ده فحص مبدئي، مش تشخيص. التشخيص بيعمله متخصص مؤهل بس."},
"ai.p3": { en: "There are no right or wrong answers. Answer how it has really been.", ar: "مفيش إجابة صح أو غلط. جاوب زي ما حسّيت فعلاً."},
"ai.goalQ": { en: "What would you like to focus on?", ar: "عايز تركّز على إيه؟"},
"ai.optional": { en: "(optional)", ar: "(اختياري)"},
"ai.g1": { en: "Sleep better", ar: "أنام أحسن"},
"ai.g1h": { en: "Rest and winding down", ar: "راحة وهدوء"},
"ai.g2": { en: "Feel less stressed", ar: "قلق أقل"},
"ai.g2h": { en: "Worry and tension", ar: "توتر وضغط"},
"ai.g3": { en: "Lift my mood", ar: "مزاج أحسن"},
"ai.g3h": { en: "Energy and interest", ar: "طاقة واهتمام"},
"ai.begin": { en: "Begin the check-in", ar: "ابدأ الاختبار"},
"ai.danger": { en: "If you are in danger right now, call 123, or the mental health hotline 16328.", ar: "لو انت في خطر دلوقتي، كلّم 123 أو الخط الساخن للصحة النفسية 16328."},

  // dashboard
"d.title": { en: "Mental Health Dashboard", ar: "لوحة صحتك النفسية"},
"d.streak": { en: "Streak", ar: "أيام متتابعة"},
"d.day": { en: "day", ar: "يوم"},
"d.days": { en: "days", ar: "أيام"},
"d.noUndo": { en: "A missed day does not undo anything", ar: "يوم فاتك مش بيمسح حاجة"},
"d.total": { en: "Total Assessments", ar: "عدد الاختبارات"},
"d.avg": { en: "Average mood score (PHQ-9, 0-27)", ar: "متوسط الدرجة (PHQ-9، 0-27)"},
"d.latest": { en: "Latest mood score (PHQ-9, 0-27)", ar: "آخر درجة (PHQ-9، 0-27)"},
"d.noResult": { en: "No result yet", ar: "لسه مفيش نتيجة"},
"d.noResultSub": { en: "Take the short check-in and your score, level and history will appear here.", ar: "خد الاختبار القصير وهتلاقي درجتك ومستواك وتاريخك هنا."},
"d.startCheck": { en: "Start the check-in", ar: "ابدأ الاختبار"},
"d.quote": { en: "Daily Quote", ar: "جملة اليوم"},
"d.tip": { en: "Tip", ar: "نصيحة"},
"d.relax": { en: "Relaxation Exercise", ar: "تمرين استرخاء"},
"d.startBreathing": { en: "Start Breathing", ar: "ابدأ التنفّس"},
"d.insight": { en: "Insight", ar: "ملاحظة"},
"d.chartScore": { en: "Mood and anxiety over time", ar: "المزاج والقلق مع الوقت"},
"d.chartMood": { en: "Mood Journey", ar: "رحلة المزاج"},
"d.lastMood": { en: "Last Mood", ar: "آخر مزاج"},
"d.commonMood": { en: "Most Common Mood", ar: "المزاج الأكثر"},
"d.noMood": { en: "No mood yet", ar: "لسه مفيش مزاج"},
"d.noData": { en: "No data", ar: "مفيش بيانات"},
"d.emptyScores": { en: "No check-ins yet. Take the assessment and your scores will show up here.", ar: "لسه مفيش اختبارات. اعمل الاختبار وهتظهر درجاتك هنا."},
"d.emptyMoods": { en: "No moods logged yet. Use the check-in below to record how you feel today.", ar: "لسه مسجلتش مزاج. استخدم الأزرار تحت عشان تسجل إحساسك النهاردة."},
"d.afterBreathing": { en: "After your breathing session", ar: "بعد تمرين التنفّس"},
"d.basedLast": { en: "Based on your last session", ar: "على حسب آخر مرة"},
"d.sameLast": { en: "Same as last session", ar: "زي آخر مرة"},
"d.better": { en: "Better", ar: "أحسن"},
"d.same": { en: "Same", ar: "زي ما هو"},
"d.worse": { en: "Worse", ar: "أوحش"},
"d.smart": { en: "Smart insight", ar: "ملاحظة"},
"d.keepGoing": { en: "Keep going", ar: "كمّل"},
"d.phq": { en: "Mood (PHQ-9)", ar: "المزاج (PHQ-9)"},
"d.gad": { en: "Anxiety (GAD-7)", ar: "القلق (GAD-7)"},
"d.journalTitle": { en: "Private journal", ar: "يومياتي الخاصة"},
"d.journalEmpty": { en: "A quiet place to write the day down. Saved on this device only, never shared.", ar: "مكان هادي تكتب فيه يومك. محفوظ على الجهاز ده بس، ومش بيتشارك."},
"d.journalOpen": { en: "Open journal", ar: "افتح يومياتي"},
"d.journalWrite": { en: "Write an entry", ar: "اكتب حاجة"},
"d.howToday": { en: "How are you feeling today?", ar: "حاسس بإيه النهاردة؟"},

  // companion
"c.stage0": { en: "A seed", ar: "بذرة"},
"c.stage1": { en: "First leaves", ar: "أول ورق"},
"c.stage2": { en: "A small plant", ar: "نبتة صغيرة"},
"c.stage3": { en: "A young plant", ar: "نبتة كبرت"},
"c.stage4": { en: "In flower", ar: "بتزهر"},
"c.line0": { en: "It is waiting in the soil. One check-in is enough to start it.", ar: "مستنية في التراب. اختبار واحد كفاية تبدأ."},
"c.line1": { en: "It came up. That is all it had to do today.", ar: "طلعت. ده كل اللي كان مطلوب منها النهاردة."},
"c.line2": { en: "Growing quietly, at its own pace.", ar: "بتكبر في هدوء، على مهلها."},
"c.line3": { en: "It does not count the days you were away.", ar: "مش بتحسب الأيام اللي غبت فيها."},
"c.line4": { en: "Still here, still slow. Nothing is expected of you.", ar: "لسه هنا، ولسه على مهلها. مفيش حاجة مطلوبة منك."},
"c.none": { en: "Nothing counted yet. There is no rush.", ar: "لسه مفيش حاجة. مفيش استعجال."},
"c.one": { en: "Grown from 1 thing you did here.", ar: "كبرت من حاجة واحدة عملتها هنا."},
"c.many": { en: "things you did here.", ar: "حاجات عملتها هنا."},
"c.kept": { en: "It kept your place while you were away.", ar: "حفظت مكانك وانت بعيد."},
"c.hint": { en: "It grows with check-ins, moods and journal entries, and it never wilts.", ar: "بتكبر مع الاختبارات والمزاج واليوميات، وعمرها ما بتدبل."},
"c.cta": { en: "Take a check-in", ar: "اعمل اختبار"},

  // doctors
"dr.title": { en: "Doctors", ar: "الأطباء"},
"dr.note": { en: "Sample profiles, not real practitioners. Nothing here books an appointment.", ar: "دي ملفات تجريبية، مش أطباء حقيقيين. مفيش حجز مواعيد هنا."},
"dr.notFound": { en: "That doctor page does not exist", ar: "صفحة الطبيب دي مش موجودة" },
"dr.notFoundBody": { en: "The link may be old. The full list is one tap away.", ar: "يمكن اللينك قديم. القائمة الكاملة على بعد دوسة." },
"dr.supportCta": { en: "Not ready to talk to a doctor? Try the support guide", ar: "مش جاهز تتكلم مع دكتور؟ جرّب دليل الدعم"},
"dr.view": { en: "View profile", ar: "شوف الملف"},

  // doctor detail
"dd.back": { en: "Back to doctors", ar: "رجوع للأطباء"},
"dd.experience": { en: "Experience", ar: "الخبرة"},
"dd.languages": { en: "Languages", ar: "اللغات"},
"dd.availability": { en: "Availability", ar: "المواعيد"},
"dd.about": { en: "About", ar: "نبذة"},
"dd.note": { en: "Sample profile for this demo. These doctors are not real practitioners, and no appointment is booked here.", ar: "ملف تجريبي للعرض. الأطباء دول مش حقيقيين، ومفيش حجز مواعيد هنا."},

  // profile
"p.title": { en: "My profile", ar: "حسابي"},
"p.logout": { en: "Log out", ar: "تسجيل الخروج"},
"p.notSigned": { en: "Not signed in. This profile is saved in this browser only.", ar: "مش مسجل دخول. الحساب ده محفوظ على المتصفح ده بس."},
"p.upload": { en: "Upload a photo", ar: "ارفع صورة"},
"p.change": { en: "Change photo", ar: "غيّر الصورة"},
"p.useInitials": { en: "Use initials", ar: "استخدم الحروف"},
"p.pickAvatar": { en: "Or pick an avatar", ar: "أو اختار صورة رمزية"},
"p.avatarHint": { en: "No photo needed. These are drawn for Mental Well, and one tap saves your choice.", ar: "مش لازم صورة. دي رسومات Mental Well، وبضغطة واحدة تتحفظ."},
"p.initials": { en: "Initials", ar: "الحروف"},
"p.name": { en: "Name", ar: "الاسم"},
"p.namePh": { en: "Your name", ar: "اسمك"},
"p.email": { en: "Email", ar: "الإيميل"},
"p.emailNote": { en: "Only shown on this page. Nothing is sent anywhere.", ar: "بيظهر في الصفحة دي بس. مفيش حاجة بتتبعت."},
"p.save": { en: "Save profile", ar: "احفظ"},
"p.savedOn": { en: "Saved", ar: "اتحفظ"},
"p.guestStrong": { en: "Browsing without an account is fine.", ar: "استخدام الموقع من غير حساب عادي."},
"p.guestBody": { en: "Everything in Mental Well works without signing in. An account is only useful if you want your name on the report.", ar: "كل حاجة في Mental Well شغالة من غير تسجيل. الحساب بيفيد بس لو عايز اسمك يظهر في التقرير."},
"p.create": { en: "Create one", ar: "اعمل حساب"},
"p.or": { en: "or", ar: "أو"},
"p.signIn": { en: "sign in", ar: "سجّل دخول"},
"p.dataTitle": { en: "Your data on this device", ar: "بياناتك على الجهاز ده"},
"p.dataBody": { en: "Mental Well keeps your answers, results, mood check-ins, journal entries, streak and profile picture in this browser only. Clearing deletes all of it from this device and cannot be undone. Your account stays.", ar: "Mental Well بيحفظ إجاباتك ونتايجك وتسجيل المزاج واليوميات وعدد الأيام والصورة على المتصفح ده بس. المسح بيمسح كل ده من الجهاز ومش هينفع ترجعه. حسابك بيفضل."},
"p.confirm": { en: "Delete all saved results, check-ins and profile details?", ar: "تمسح كل النتايج والتسجيلات وبيانات الحساب المحفوظة؟"},
"p.cancel": { en: "Cancel", ar: "إلغاء"},
"p.yesDelete": { en: "Yes, delete", ar: "أيوه، امسح"},
"p.clear": { en: "Clear my data", ar: "امسح بياناتي"},
"p.cleared": { en: "Your data on this device was cleared.", ar: "بياناتك على الجهاز ده اتمسحت."},
"p.photoSaved": { en: "Photo saved. It is in the navbar now.", ar: "الصورة اتحفظت. ظاهرة فوق."},
"p.avatarSaved": { en: "Avatar saved. It is in the navbar now.", ar: "الصورة الرمزية اتحفظت. ظاهرة فوق."},
"p.showingInitials": { en: "Showing your initials.", ar: "بنعرض الحروف."},
"p.needName": { en: "Please write your name (at least 2 letters).", ar: "اكتب اسمك (حرفين على الأقل)."},
"p.profileSaved": { en: "Profile saved on this device.", ar: "الحساب اتحفظ على الجهاز ده."},
"p.badImage": { en: "Please choose an image file.", ar: "اختار صورة."},
"p.badPhoto": { en: "That photo could not be read. Try a different one.", ar: "الصورة دي مقريتش. جرّب صورة تانية."},

"d.breathingLink": { en: "Start breathing exercise", ar: "ابدأ تمرين التنفّس"},

  // breathing
"b.title": { en: "Breathing Exercise", ar: "تمرين التنفّس"},
"b.sub": { en: "Follow the rhythm. No pressure.", ar: "اتبع الإيقاع. من غير أي ضغط."},
"b.length": { en: "Length", ar: "المدة"},
"b.min": { en: "min", ar: "دقيقة"},
"b.sessionTime": { en: "Session Time", ar: "وقت الجلسة"},
"b.done": { en: "Done", ar: "خلص"},
"b.complete": { en: "Session complete. Well done for taking the time.", ar: "خلصت الجلسة. تحية إنك خدت وقتك."},
"b.inhale": { en: "Inhale slowly through your nose", ar: "خد نفس ببطء من أنفك"},
"b.exhale": { en: "Exhale gently through your mouth", ar: "طلّع النفس بهدوء من بقك"},
"b.howNow": { en: "How do you feel now?", ar: "حاسس بإيه دلوقتي؟"},
"b.better": { en: "Better", ar: "أحسن"},
"b.same": { en: "Same", ar: "زي ما هو"},
"b.worse": { en: "Worse", ar: "أوحش"},
"b.thanks": { en: "Thank you for checking in", ar: "شكراً إنك سجلت حالتك"},
"b.stay": { en: "Just stay with your breath", ar: "خليك مع نفسك بس"},
"b.m1": { en: "You are safe right now", ar: "انت في أمان دلوقتي"},
"b.m2": { en: "Let your shoulders relax", ar: "سيب كتفيك يرتاحوا"},
"b.m3": { en: "Nothing to fix in this moment", ar: "مفيش حاجة لازم تتصلح في اللحظة دي"},
"b.m4": { en: "You are doing enough", ar: "انت عامل اللي عليك"},
"b.m5": { en: "Just follow your breath", ar: "امشي مع نفسك بس"},
"b.startOver": { en: "Start over", ar: "من الأول"},







  // sign up
  "rg.title": { en: "Sign Up", ar: "حساب جديد" },
  "rg.sub": { en: "Create an account to put your name on your reports.", ar: "اعمل حساب عشان اسمك يظهر على تقاريرك." },
  "rg.fullName": { en: "Full name", ar: "الاسم بالكامل" },
  "rg.nameRequired": { en: "Name Required", ar: "الاسم مطلوب" },
  "rg.nameShort": { en: "Full name must be at least 2 character.", ar: "الاسم لازم يكون حرفين على الأقل." },
  "rg.email": { en: "Email", ar: "البريد الإلكتروني" },
  "rg.emailRequired": { en: "Email Required", ar: "البريد الإلكتروني مطلوب" },
  "rg.password": { en: "Password", ar: "كلمة السر" },
  "rg.passwordRequired": { en: "Password Required", ar: "كلمة السر مطلوبة" },
  "rg.passwordShort": { en: "Use at least 5 characters.", ar: "استخدم 5 حروف على الأقل." },
  "rg.passwordRule": { en: "Include a capital letter and a number.", ar: "لازم حرف كبير ورقم." },
  "rg.passwordHint": { en: "At least 5 characters, with a capital letter and a number. Longer is better.", ar: "5 حروف على الأقل، وفيهم حرف كبير ورقم. الأطول أحسن." },
  "rg.submit": { en: "Sign Up", ar: "اعمل الحساب" },
  "rg.haveAccount": { en: "Already have an account?", ar: "عندك حساب بالفعل؟" },
  "rg.signIn": { en: "Sign in", ar: "سجّل دخول" },
  "rg.createdWelcome": { en: "Account created. Welcome,", ar: "الحساب اتعمل. أهلاً بيك،" },
  "rg.createdSignIn": { en: "Account created. Please sign in.", ar: "الحساب اتعمل. سجّل دخول." },

  // forgot password
  "fg.title": { en: "Forgot password", ar: "نسيت كلمة السر" },
  "fg.sub": { en: "Enter your email and we will help you get back in.", ar: "اكتب بريدك وهنساعدك ترجع لحسابك." },
  "fg.email": { en: "Email", ar: "البريد الإلكتروني" },
  "fg.emailRequired": { en: "Email Required", ar: "البريد الإلكتروني مطلوب" },
  "fg.submit": { en: "Send reset link", ar: "ابعت لينك الاستعادة" },
  "fg.back": { en: "Back to sign in", ar: "رجوع لتسجيل الدخول" },
  "fg.notAvailable": { en: "Password reset is not available yet. Please contact support.", ar: "استعادة كلمة السر مش متاحة لسه. كلّم الدعم." },

  // sign in
  "lg.alreadyIn": { en: "You are already signed in. Taking you on.", ar: "إنت مسجّل دخول بالفعل. بنوديك على طول." },
  "lg.title": { en: "Sign In", ar: "تسجيل الدخول" },
  "lg.sub": { en: "Welcome back. Signing in puts your name on your reports.", ar: "أهلاً بيك تاني. تسجيل الدخول بيحط اسمك على تقاريرك." },
  "lg.email": { en: "Email", ar: "البريد الإلكتروني" },
  "lg.password": { en: "Password", ar: "كلمة السر" },
  "lg.emailRequired": { en: "Email Required", ar: "البريد الإلكتروني مطلوب" },
  "lg.invalidEmail": { en: "Invalid email address", ar: "البريد الإلكتروني مش صحيح" },
  "lg.passwordRequired": { en: "Password Required", ar: "كلمة السر مطلوبة" },
  "lg.showPassword": { en: "Show password", ar: "اظهر كلمة السر" },
  "lg.hidePassword": { en: "Hide password", ar: "اخفي كلمة السر" },
  "lg.keep": { en: "Keep me signed in", ar: "خليني مسجّل دخول" },
  "lg.keepHint": { en: "Stays signed in on this device for 30 days. Leave it off on a shared computer.", ar: "بيفضل مسجّل دخول على الجهاز ده 30 يوم. سيبها مقفولة على جهاز مشترك." },
  "lg.forgot": { en: "Forgot password?", ar: "نسيت كلمة السر؟" },
  "lg.submit": { en: "Sign In", ar: "دخول" },
  "lg.newHere": { en: "New here?", ar: "أول مرة هنا؟" },
  "lg.create": { en: "Create an account", ar: "اعمل حساب" },
  "lg.welcomeBack": { en: "Welcome back,", ar: "أهلاً بيك تاني،" },

  // assessment test
  "ts.title": { en: "Mental Health Check-in", ar: "فحص الصحة النفسية" },
  "ts.prompt": { en: "Over the last 2 weeks, how often have you been bothered by any of the following problems?", ar: "على مدار الأسبوعين الماضيين، كم مرة أزعجتك أي من المشاكل التالية؟" },
  "ts.source": { en: "Questions and answers follow the published Arabic translations of both questionnaires.", ar: "الأسئلة والإجابات على الترجمة العربية المنشورة للاستبيانين." },
  "ts.part1": { en: "Part 1 of 2: Mood (PHQ-9)", ar: "الجزء 1 من 2: المزاج (PHQ-9)" },
  "ts.part2": { en: "Part 2 of 2: Worry and anxiety (GAD-7)", ar: "الجزء 2 من 2: القلق والتوتر (GAD-7)" },
  "ts.question": { en: "Question", ar: "سؤال" },
  "ts.of": { en: "of", ar: "من" },
  "ts.needAnswer": { en: "Please choose an answer before continuing", ar: "اختار إجابة قبل ما تكمل" },
  "ts.back": { en: "Back", ar: "رجوع" },
  "ts.next": { en: "Next", ar: "التالي" },
  "ts.review": { en: "Review answers", ar: "راجع إجاباتك" },
  "ts.signInTitle": { en: "Sign in to take the check-in", ar: "سجّل دخول عشان تعمل الفحص" },
  "ts.signInBody": { en: "The check-in is saved to your account so your results, your history and your report carry your name. Everything else in Mental Well stays open to you without an account.", ar: "الفحص بيتحفظ في حسابك عشان نتيجتك وتاريخك وتقريرك يبقى فيهم اسمك. باقي Mental Well مفتوح ليك من غير حساب." },
  "ts.signIn": { en: "Sign in", ar: "تسجيل الدخول" },
  "ts.create": { en: "Create an account", ar: "اعمل حساب" },
  "ts.signInHint": { en: "You will come straight back here after signing in.", ar: "هترجع هنا على طول بعد ما تسجّل." },
  "ts.opt1": { en: "Not at all", ar: "مش خالص" },
  "ts.opt2": { en: "Several days", ar: "أيام قليلة" },
  "ts.opt3": { en: "More than half the days", ar: "أكتر من نص الأيام" },
  "ts.opt4": { en: "Nearly every day", ar: "كل يوم تقريباً" },

  // review page
"rv.title": { en: "Review your answers", ar: "راجع إجاباتك"},
"rv.hint": { en: "Tap any answer to change it.", ar: "دوس على أي إجابة تغيّرها."},
"rv.notAnswered": { en: "Not answered", ar: "مش متجاوب"},
"rv.see": { en: "See my results", ar: "شوف نتيجتي"},

  // history page
"h.title": { en: "Your history", ar: "تاريخك"},
"h.showAll": { en: "Show all", ar: "اعرض الكل"},
"h.empty": { en: "No history yet", ar: "لسه مفيش تاريخ"},
"h.mood": { en: "Mood", ar: "المزاج"},
"h.anxiety": { en: "Anxiety", ar: "القلق"},
"h.of": { en: "of", ar: "من"},
"h.unknown": { en: "Unknown", ar: "مش معروف"},
"h.none": { en: "None", ar: "مفيش"},

  // result page
"r.title": { en: "Your results", ar: "نتيجتك"},
"r.basedOn": { en: "Based on your answers for the last 2 weeks", ar: "على حسب إجاباتك في الأسبوعين اللي فاتوا"},
"r.outOf": { en: "out of", ar: "من"},
"r.depression": { en: "Depression (PHQ-9)", ar: "الإحباط (PHQ-9)"},
"r.anxiety": { en: "Anxiety (GAD-7)", ar: "القلق (GAD-7)"},
"r.crisisTitle": { en: "You do not have to handle this alone", ar: "إنت مش لازم تعدي ده لوحدك"},
"r.crisisBody": { en: "Some of your answers show you may be going through a hard time. If you are thinking about hurting yourself or feel unsafe, please contact emergency services now (in Egypt: ambulance 123) or the mental health hotline 16328, or tell someone you trust right away.", ar: "بعض إجاباتك بتوضّح إنك ممكن تكون في فترة صعبة. لو بتفكر تأذي نفسك أو حاسس إنك مش في أمان، كلّم الطوارئ دلوقتي (في مصر: الإسعاف 123) أو الخط الساخن للصحة النفسية 16328، أو قول لحد بتثق فيه على طول."},
"r.chatSupport": { en: "Chat with the support guide", ar: "اتكلم مع دليل الدعم"},
"r.call": { en: "Call 16328", ar: "كلّم 16328"},
"r.emergency": { en: "Emergency 123", ar: "الإسعاف 123"},
"r.supportA": { en: "Support is here if you want it:", ar: "الدعم موجود لو حبيت:"},
"r.supportB": { en: ", or call the mental health hotline", ar: "، أو كلّم الخط الساخن للصحة النفسية"},
"r.supportC": { en: "any time.", ar: "في أي وقت."},
"r.nextSteps": { en: "Your next steps", ar: "خطواتك الجاية"},
"r.liftTitle": { en: "A little something for today", ar: "حاجة صغيرة للنهاردة"},
"r.habits": { en: "Small habits to try", ar: "عادات صغيرة تجربها"},
"r.ideas": { en: "Ideas to brighten the week", ar: "أفكار تفرّح الأسبوع"},
"r.liftNote": { en: "Gentle ideas, not treatment or medical advice.", ar: "أفكار لطيفة، مش علاج ولا نصيحة طبية."},
"r.pdf": { en: "Download PDF report", ar: "نزّل التقرير PDF"},
"r.history": { en: "See history", ar: "شوف تاريخك"},
"r.disclaimer": { en: "This is a screening aid, not a medical diagnosis. Only a qualified professional can diagnose a condition.", ar: "ده فحص مبدئي، مش تشخيص طبي. التشخيص بيعمله متخصص مؤهل بس."},
"r.noResults": { en: "No results yet", ar: "لسه مفيش نتيجة"},
"r.noResultsBody": { en: "Take the short check-in first and your results will appear here.", ar: "اعمل الفحص القصير الأول وهتلاقي نتيجتك هنا."},
"r.startAssessment": { en: "Start assessment", ar: "ابدأ الاختبار"},

  // resources
"res.articles": { en: "Articles", ar: "مقالات"},
"res.books": { en: "Books", ar: "كتب"},
"res.exercise": { en: "Calm movement or relaxation", ar: "حركة هادية أو استرخاء"},
"res.videos": { en: "Helpful videos", ar: "فيديوهات مفيدة"},
"res.note": { en: "Every resource here comes from a named health source or publisher, and every link was opened and checked. These are reading and listening, not treatment.", ar: "كل مصدر هنا من جهة صحية أو ناشر معروف، وكل لينك اتفتح واتأكد منه. دي قراية وسماع، مش علاج."},
"res.sources": { en: "Sources:", ar: "المصادر:"},
"res.open": { en: "Open", ar: "افتح"},
"res.watch": { en: "Watch video", ar: "شاهد الفيديو"},
"res.listen": { en: "Listen", ar: "اسمع"},
"res.ctaTitle": { en: "Need help calming down?", ar: "محتاج تهدى دلوقتي؟"},
"res.ctaBody": { en: "Try a guided breathing exercise right now.", ar: "جرّب تمرين تنفّس موجّه دلوقتي."},
"res.cta": { en: "Start breathing", ar: "ابدأ التنفّس"},

  // support guide
"sup.title": { en: "Support guide", ar: "دليل الدعم"},
"sup.safety": { en: "If you feel you might hurt yourself or you are in danger, call the ambulance on 123 or the mental health hotline on 16328 now, or tell someone near you.", ar: "لو حسّيت إنك ممكن تأذي نفسك أو إنك في خطر، كلّم الإسعاف 123 أو الخط الساخن للصحة النفسية 16328 دلوقتي، أو قول لحد قريب منك."},
"sup.emergency": { en: "Emergency 123", ar: "الإسعاف 123"},
"sup.hotline": { en: "Hotline 16328", ar: "الخط الساخن 16328"},
"sup.unsafe": { en: "I feel unsafe right now", ar: "حاسس إني مش في أمان دلوقتي"},
"sup.unsafeMe": { en: "I feel unsafe right now", ar: "حاسس إني مش في أمان دلوقتي"},
"sup.stepsIntro": { en: "Here are a few small things you can try:", ar: "دي شوية حاجات صغيرة تقدر تجربها:"},
"sup.talk": { en: "Talk to someone: 16328", ar: "اتكلم مع حد: 16328"},
"sup.breathing": { en: "Breathing exercise", ar: "تمرين تنفّس"},
"sup.another": { en: "Another topic", ar: "موضوع تاني"},
"sup.startOver": { en: "Start over", ar: "من الأول"},
"sup.disclaimer": { en: "This guide uses pre-written replies. It is not a replacement for a professional and it cannot diagnose anything.", ar: "الدليل ده ردود مكتوبة مسبقاً. مش بديل عن متخصص ومش بيشخّص أي حاجة."},
"sup.typing": { en: "Guide is writing", ar: "الدليل بيكتب"},
} as const;

export type DictKey = keyof typeof DICT;

type Ctx = { lang: Lang; dir:"ltr"|"rtl"; setLang: (l: Lang) => void; t: (k: DictKey) => string };

const LangContext = createContext<Ctx>({ lang:"en", dir:"ltr", setLang: () => {}, t: (k) => DICT[k].en });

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
    document.documentElement.dir = lang ==="ar"?"rtl":"ltr";
  }, [lang]);

  const value: Ctx = {
    lang,
    dir: lang ==="ar"?"rtl":"ltr",
    setLang: (l) => {
      applyLang(l);
      setLangState(l);
    },
    t: (k) => (lang ==="ar"? DICT[k].ar : DICT[k].en),
  };

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

export function LangToggle({ className =""}: { className?: string }) {
  const { lang, setLang, t } = useLang();
  return (
    <button
      type="button"
      onClick={() => setLang(lang ==="ar"?"en":"ar")}
      aria-label={t("nav.arabicLabel")}
      title={t("nav.arabicLabel")}
      data-testid="lang-toggle"
      className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition hover:bg-white/15 ${className}`}
    >
      <span className="font-semibold">{t("nav.arabic")}</span>
    </button>
  );
}
