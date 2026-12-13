"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { toBn } from "./bn";

export type Lang = "en" | "bn";

const EN = {
  "nav.main": "Main", "nav.topics": "Topics", "nav.drill": "Drill", "nav.test": "Level test", "theme.label": "Dark mode", "lang.label": "Language",
  "home.title": "German grammar, level by level.",
  "home.lede": "Read the lesson, practice it, and let the app find what you keep getting wrong. Missed questions come back until you know them.",
  "stats.answers": "answers so far", "stats.started": "topics started", "stats.due": "due for drill",
  "weak.title": "Work on these first", "weak.score": "of your last {n}",
  "search.label": "Search topics", "search.placeholder": "Search topics, e.g. Dativ, Passiv, weil", "search.none": "No topic matches “{q}”.",
  "filter.label": "Filter by level", "filter.all": "All", "level.count": "{n} topics", "tile.questions": "{n} questions",
  "foot.aiOn": "AI lessons and quizzes are on.",
  "foot.aiOff": "AI is off. Add ANTHROPIC_API_KEY to .env.local and restart to turn it on. Curated lessons and quizzes work without it.",
  "foot.reported": "{n} reported question(s) hidden.", "foot.restore": "Restore them", "foot.reset": "Reset progress",
  "foot.resetAsk": "Delete all progress on this device?", "foot.yes": "Yes, delete", "foot.cancel": "Cancel",
  "back.all": "← All topics", "tab.lesson": "Lesson", "tab.practice": "Practice", "tab.aria": "Topic sections", "tab.meta": "{p}% over your last {n}",
  "rules.title": "Key rules", "short.label": "In one line", "tip": "Tip.", "warn": "Watch out.",
  "ai.title": "Learn it another way",
  "ai.desc": "The AI explains this topic in a different style each time: a story, a dialogue, a comparison with English, a memory trick.",
  "ai.btn1": "Teach me this another way", "ai.btn2": "Teach it another way", "ai.writing": "Writing…", "ai.style": "Style: {s}",
  "ai.note": "AI-written. If it contradicts the lesson above, trust the lesson and check a reference.",
  "ai.off": "AI is off. The curated lesson above is always available. Add ANTHROPIC_API_KEY to .env.local to enable this.",
  "practice.title": "Practice", "practice.curated": "Curated set",
  "practice.pool": "{n} questions in the pool. Each round draws 10 at random, preferring ones you haven't seen or got wrong. Works offline.",
  "practice.start": "Start 10 questions", "practice.ai": "New AI quiz", "practice.aiDesc": "10 fresh questions every time, written from this topic's rules.",
  "practice.aiBtn": "Generate AI quiz", "practice.aiWriting": "Writing quiz…", "practice.needKey": "Needs ANTHROPIC_API_KEY.", "practice.fail": "Could not start the practice round.",
  "quiz.count": "Question {i} of {n}", "quiz.ai": "AI-written", "quiz.check": "Check", "quiz.placeholder": "Type your answer", "quiz.answerLabel": "Your answer",
  "quiz.options": "Answer options", "quiz.progress": "Progress", "quiz.correct": "Correct.", "quiz.wrong": "Not quite. You answered “{a}”.",
  "quiz.next": "Next question", "quiz.results": "See results", "quiz.report": "Report a mistake", "quiz.reported": "Reported and hidden from now on. Undo", "quiz.none": "No questions available.",
  "result.of": "/ {n} correct", "result.review": "Review what you missed", "result.retry": "Retry missed questions", "result.more": "10 new questions",
  "result.again": "Start over", "result.backTopic": "Back to topic", "result.back": "Back",
  "drill.title": "Drill", "drill.lede": "Questions you missed or haven't seen for a while. Right answers return after longer intervals, wrong answers come back right away.",
  "drill.none": "Nothing due right now",
  "drill.noneDesc": "Questions you miss, and questions whose review time has come, show up here. Practice a topic first, or try a mixed round.",
  "drill.choose": "Choose a topic", "drill.mixed": "Practice 10 mixed questions",
  "test.title": "Level test", "test.choose": "Choose a level",
  "test.desc": "A mixed set of up to 15 questions from the topics of the level. The results show which topics need work and feed your weakness list.",
  "test.btn": "{l} test", "test.error": "Could not load the test.",
  "nf.title": "Page not found", "nf.desc": "That topic does not exist.", "nf.btn": "Back to topics",
  "err.title": "Something went wrong", "err.desc": "This page hit an error. You can try again, or reset the data saved in this browser (progress, reports) and reload.",
  "err.retry": "Try again", "err.reset": "Reset saved data and reload", "err.detail": "Details",
  "tag.nom": "Nominativ", "tag.akk": "Akkusativ", "tag.dat": "Dativ", "tag.gen": "Genitiv", "tag.verb": "Verb", "tag.prep": "Preposition",
  "tag.conj": "Connector / question word", "tag.time": "Time", "tag.cause": "Reason", "tag.manner": "Manner", "tag.place": "Place", "tag.key": "Key part",
  "role.conj": "Connector", "role.time": "Time", "role.cause": "Reason", "role.manner": "Manner", "role.place": "Place", "role.verb": "Verb",
  "when.past": "Vergangenheit", "when.now": "Gegenwart", "when.future": "Zukunft", "table.aria": "Table", "legend.aria": "Colour legend",
  "right": "Correct", "wrong": "Wrong",
} as const;
type Key = keyof typeof EN;

const BN: Record<Key, string> = {
  "nav.main": "প্রধান মেনু", "nav.topics": "বিষয়সমূহ", "nav.drill": "ড্রিল", "nav.test": "লেভেল টেস্ট", "theme.label": "ডার্ক মোড", "lang.label": "ভাষা",
  "home.title": "জার্মান ব্যাকরণ, ধাপে ধাপে।",
  "home.lede": "পাঠটি পড়ুন, অনুশীলন করুন, আর যেখানে বারবার ভুল করছেন অ্যাপ সেটা খুঁজে বের করবে। ভুল করা প্রশ্নগুলো শেখা না হওয়া পর্যন্ত ফিরে আসবে।",
  "stats.answers": "মোট উত্তর", "stats.started": "শুরু করা বিষয়", "stats.due": "ড্রিলের জন্য বাকি",
  "weak.title": "আগে এগুলো অনুশীলন করুন", "weak.score": "শেষ {n}টির মধ্যে",
  "search.label": "বিষয় খুঁজুন", "search.placeholder": "বিষয় খুঁজুন, যেমন Dativ, Passiv, weil", "search.none": "“{q}” নামে কোনো বিষয় পাওয়া যায়নি।",
  "filter.label": "লেভেল অনুযায়ী ফিল্টার", "filter.all": "সব", "level.count": "{n}টি বিষয়", "tile.questions": "{n}টি প্রশ্ন",
  "foot.aiOn": "AI পাঠ ও কুইজ চালু আছে।",
  "foot.aiOff": "AI বন্ধ আছে। চালু করতে .env.local ফাইলে ANTHROPIC_API_KEY যোগ করে সার্ভার আবার চালু করুন। AI ছাড়াও তৈরি করা পাঠ ও কুইজ কাজ করে।",
  "foot.reported": "{n}টি রিপোর্ট করা প্রশ্ন লুকানো আছে।", "foot.restore": "ফিরিয়ে আনুন", "foot.reset": "অগ্রগতি মুছুন",
  "foot.resetAsk": "এই ডিভাইসের সব অগ্রগতি মুছে ফেলবেন?", "foot.yes": "হ্যাঁ, মুছুন", "foot.cancel": "বাতিল",
  "back.all": "← সব বিষয়", "tab.lesson": "পাঠ", "tab.practice": "অনুশীলন", "tab.aria": "বিষয়ের অংশ", "tab.meta": "শেষ {n}টি উত্তরে {p}%",
  "rules.title": "মূল নিয়ম", "short.label": "এক লাইনে", "tip": "টিপ।", "warn": "সাবধান।",
  "ai.title": "অন্যভাবে শিখুন",
  "ai.desc": "AI প্রতিবার ভিন্ন ধাঁচে বিষয়টি বোঝায়: গল্প, কথোপকথন, ইংরেজির সঙ্গে তুলনা বা মনে রাখার কৌশল।",
  "ai.btn1": "আমাকে অন্যভাবে শেখাও", "ai.btn2": "আরেকভাবে শেখাও", "ai.writing": "লিখছে…", "ai.style": "ধরন: {s}",
  "ai.note": "AI-র লেখা। উপরের পাঠের সঙ্গে না মিললে পাঠটিকেই বিশ্বাস করুন এবং কোনো রেফারেন্সে যাচাই করুন।",
  "ai.off": "AI বন্ধ আছে। উপরের তৈরি পাঠ সবসময় পাওয়া যায়। এটি চালু করতে .env.local ফাইলে ANTHROPIC_API_KEY যোগ করুন।",
  "practice.title": "অনুশীলন", "practice.curated": "তৈরি প্রশ্নসেট",
  "practice.pool": "পুলে {n}টি প্রশ্ন আছে। প্রতি রাউন্ডে ১০টি এলোমেলো প্রশ্ন আসে; যেগুলো দেখেননি বা ভুল করেছেন সেগুলো আগে আসে। ইন্টারনেট ছাড়াই কাজ করে।",
  "practice.start": "১০টি প্রশ্ন শুরু করুন", "practice.ai": "নতুন AI কুইজ", "practice.aiDesc": "প্রতিবার ১০টি নতুন প্রশ্ন, এই বিষয়ের নিয়ম থেকে তৈরি।",
  "practice.aiBtn": "AI কুইজ তৈরি করুন", "practice.aiWriting": "কুইজ লিখছে…", "practice.needKey": "ANTHROPIC_API_KEY লাগবে।", "practice.fail": "অনুশীলন শুরু করা যায়নি।",
  "quiz.count": "প্রশ্ন {i} / {n}", "quiz.ai": "AI-র লেখা", "quiz.check": "যাচাই", "quiz.placeholder": "উত্তর লিখুন", "quiz.answerLabel": "আপনার উত্তর",
  "quiz.options": "উত্তরের বিকল্প", "quiz.progress": "অগ্রগতি", "quiz.correct": "সঠিক।", "quiz.wrong": "হয়নি। আপনি লিখেছেন “{a}”।",
  "quiz.next": "পরের প্রশ্ন", "quiz.results": "ফলাফল দেখুন", "quiz.report": "ভুল রিপোর্ট করুন", "quiz.reported": "রিপোর্ট করা হয়েছে, এখন থেকে লুকানো থাকবে। ফিরিয়ে নিন", "quiz.none": "কোনো প্রশ্ন নেই।",
  "result.of": "/ {n} সঠিক", "result.review": "যা ভুল করেছেন তা দেখে নিন", "result.retry": "ভুল প্রশ্নগুলো আবার করুন", "result.more": "১০টি নতুন প্রশ্ন",
  "result.again": "আবার শুরু করুন", "result.backTopic": "বিষয়ে ফিরে যান", "result.back": "ফিরে যান",
  "drill.title": "ড্রিল", "drill.lede": "যেসব প্রশ্ন ভুল করেছেন বা অনেকদিন দেখেননি। সঠিক উত্তরের প্রশ্ন বেশি বিরতিতে ফেরে, ভুলগুলো সঙ্গে সঙ্গে ফিরে আসে।",
  "drill.none": "এখন কিছু বাকি নেই",
  "drill.noneDesc": "যে প্রশ্নে ভুল করবেন এবং যে প্রশ্নের পুনরায় দেখার সময় হয়েছে, সেগুলো এখানে আসবে। আগে কোনো বিষয় অনুশীলন করুন, অথবা মিশ্র রাউন্ড চেষ্টা করুন।",
  "drill.choose": "বিষয় বেছে নিন", "drill.mixed": "১০টি মিশ্র প্রশ্ন অনুশীলন করুন",
  "test.title": "লেভেল টেস্ট", "test.choose": "একটি লেভেল বেছে নিন",
  "test.desc": "লেভেলের বিষয়গুলো থেকে সর্বোচ্চ ১৫টি মিশ্র প্রশ্ন। ফলাফল দেখায় কোন বিষয়ে আরও কাজ দরকার, আর এটি দুর্বলতার তালিকায় যোগ হয়।",
  "test.btn": "{l} টেস্ট", "test.error": "টেস্ট লোড করা যায়নি।",
  "nf.title": "পেজ পাওয়া যায়নি", "nf.desc": "এই বিষয়টি নেই।", "nf.btn": "বিষয়ে ফিরে যান",
  "err.title": "কিছু একটা ঠিকমতো হয়নি", "err.desc": "এই পেজে একটি সমস্যা হয়েছে। আবার চেষ্টা করুন, অথবা এই ব্রাউজারে জমানো ডেটা (অগ্রগতি, রিপোর্ট) মুছে পেজ রিলোড করুন।",
  "err.retry": "আবার চেষ্টা করুন", "err.reset": "জমানো ডেটা মুছে রিলোড করুন", "err.detail": "বিবরণ",
  "tag.nom": "Nominativ (কর্তা)", "tag.akk": "Akkusativ (কর্ম)", "tag.dat": "Dativ (পরোক্ষ কর্ম)", "tag.gen": "Genitiv (সম্বন্ধ)", "tag.verb": "Verb (ক্রিয়া)", "tag.prep": "Preposition",
  "tag.conj": "Connector / প্রশ্নসূচক শব্দ", "tag.time": "সময়", "tag.cause": "কারণ", "tag.manner": "পদ্ধতি", "tag.place": "স্থান", "tag.key": "মূল অংশ",
  "role.conj": "সংযোজক", "role.time": "সময়", "role.cause": "কারণ", "role.manner": "পদ্ধতি", "role.place": "স্থান", "role.verb": "ক্রিয়া",
  "when.past": "অতীত (Vergangenheit)", "when.now": "বর্তমান (Gegenwart)", "when.future": "ভবিষ্যৎ (Zukunft)", "table.aria": "টেবিল", "legend.aria": "রঙের সূচি",
  "right": "সঠিক", "wrong": "ভুল",
};

export type TKey = Key;
type Vars = Record<string, string | number>;

const LANG_KEY = "grammatik-lang";

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: Key, v?: Vars) => string;
  tr: (text: string | undefined) => string; // Bengali text when the language is Bengali and a translation exists
};
const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_KEY);
      if (saved === "bn" || saved === "en") setLangState(saved);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem(LANG_KEY, l);
    } catch {
      // ignore
    }
  }, []);

  const t = useCallback(
    (k: Key, v?: Vars) => {
      let s: string = (lang === "bn" ? BN[k] : EN[k]) ?? EN[k];
      if (v) for (const [name, val] of Object.entries(v)) s = s.split(`{${name}}`).join(String(val));
      return s;
    },
    [lang]
  );

  const tr = useCallback((text: string | undefined) => (text === undefined ? "" : lang === "bn" ? toBn(text) : text), [lang]);

  const value = useMemo<Ctx>(() => ({ lang, setLang, t, tr }), [lang, setLang, t, tr]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): Ctx {
  const c = useContext(I18nContext);
  if (!c) throw new Error("useI18n must be used inside I18nProvider");
  return c;
}
