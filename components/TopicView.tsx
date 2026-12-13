"use client";
import { useEffect, useState } from "react";
import Lesson from "./Lesson";
import Quiz from "./Quiz";
import Rich from "./Rich";
import { aiLesson, aiQuiz, aiStatus } from "@/lib/ai";
import { useI18n } from "@/lib/i18n";
import { load, pickPractice, seenPrompts, topicMastery } from "@/lib/store";
import { bnRule } from "@/lib/bn";
import type { AiLesson, Question, Topic } from "@/lib/types";

type Session = { key: number; questions: Question[] };

export default function TopicView({ topic }: { topic: Topic }) {
  const { t, tr, lang } = useI18n();
  const [ai, setAi] = useState<{ enabled: boolean } | null>(null);
  const [mastery, setMastery] = useState<{ n: number; acc: number | null } | null>(null);
  const [tab, setTab] = useState<"lesson" | "practice">("lesson");
  const [lesson, setLesson] = useState<AiLesson | null>(null);
  const [busy, setBusy] = useState<"lesson" | "quiz" | null>(null);
  const [error, setError] = useState("");
  const [session, setSession] = useState<Session | null>(null);

  const refreshMastery = () => setMastery(topicMastery(load(), topic.id));

  useEffect(() => {
    refreshMastery();
    aiStatus().then(setAi).catch(() => setAi({ enabled: false }));
  }, [topic.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const fail = (e: unknown) => setError(`${t("practice.fail")} ${e instanceof Error ? e.message : ""}`.trim());

  async function newLesson() {
    setBusy("lesson");
    setError("");
    try {
      setLesson(await aiLesson(topic.id, lang));
    } catch (e) {
      fail(e);
    } finally {
      setBusy(null);
    }
  }

  async function startAiQuiz() {
    setBusy("quiz");
    setError("");
    try {
      const s = load();
      const questions = (await aiQuiz(topic.id, 10, seenPrompts(s, topic.id), lang)).filter((q) => !s.flagged.includes(q.id));
      if (questions.length < 3) throw new Error("Not enough usable questions came back. Try again.");
      setSession({ key: Date.now(), questions });
    } catch (e) {
      fail(e);
    } finally {
      setBusy(null);
    }
  }

  function startCurated() {
    setError("");
    try {
      const questions = pickPractice(topic.questions, load(), 10);
      if (!questions.length) throw new Error("No questions available.");
      setSession({ key: Date.now(), questions });
    } catch (e) {
      fail(e);
    }
  }

  if (session) {
    return (
      <Quiz
        key={session.key}
        questions={session.questions}
        onMore={session.questions[0]?.source === "ai" ? undefined : startCurated}
        onExit={() => {
          setSession(null);
          refreshMastery();
        }}
      />
    );
  }

  const aiOn = Boolean(ai?.enabled);

  return (
    <>
      <div className="tabs" role="tablist" aria-label={t("tab.aria")}>
        <button type="button" role="tab" aria-selected={tab === "lesson"} className={tab === "lesson" ? "on" : ""} onClick={() => setTab("lesson")}>
          {t("tab.lesson")}
        </button>
        <button type="button" role="tab" aria-selected={tab === "practice"} className={tab === "practice" ? "on" : ""} onClick={() => setTab("practice")}>
          {t("tab.practice")}
        </button>
        {mastery && mastery.acc !== null && <span className="tab-meta">{t("tab.meta", { p: Math.round(mastery.acc * 100), n: mastery.n })}</span>}
      </div>

      {tab === "lesson" && (
        <>
          <section className="key-rules">
            <h2>{t("rules.title")}</h2>
            <ul>
              {topic.rule.map((r, i) => (
                <li key={r}>{lang === "bn" ? bnRule(topic.id, i, r) : r}</li>
              ))}
            </ul>
          </section>

          <Lesson blocks={topic.lesson} topicId={topic.id} />

          <section className="ai-box">
            <h2>{t("ai.title")}</h2>
            {lesson ? (
              <article className="ai-lesson">
                {lesson.title && <h3>{lesson.title}</h3>}
                <p className="style-note">{t("ai.style", { s: lesson.style })}</p>
                {lesson.sections.map((s) => (
                  <div key={s.heading}>
                    <h4>{s.heading}</h4>
                    <p>{s.body}</p>
                  </div>
                ))}
                {lesson.examples.length > 0 && (
                  <ul className="examples">
                    {lesson.examples.map((e) => (
                      <li key={e.de}>
                        <span className="de" lang="de">
                          {e.de}
                        </span>
                        <span className="en">{e.en}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {lesson.tip && (
                  <p className="callout tip">
                    <Rich text={lesson.tip} />
                  </p>
                )}
                <p className="style-note">{t("ai.note")}</p>
              </article>
            ) : (
              <p className="muted">{t("ai.desc")}</p>
            )}
            <button type="button" className="btn" onClick={newLesson} disabled={!aiOn || busy !== null}>
              {busy === "lesson" ? t("ai.writing") : lesson ? t("ai.btn2") : t("ai.btn1")}
            </button>
            {ai && !aiOn && <p className="muted small">{t("ai.off")}</p>}
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
          </section>
        </>
      )}

      {tab === "practice" && (
        <section className="practice">
          <h2>{t("practice.title")}</h2>
          <div className="practice-grid">
            <div>
              <h3>{t("practice.curated")}</h3>
              <p className="muted">{t("practice.pool", { n: topic.questions.length })}</p>
              <button type="button" className="btn primary" onClick={startCurated}>
                {t("practice.start")}
              </button>
            </div>
            <div>
              <h3>{t("practice.ai")}</h3>
              <p className="muted">{t("practice.aiDesc")}</p>
              <button type="button" className="btn" onClick={startAiQuiz} disabled={!aiOn || busy !== null}>
                {busy === "quiz" ? t("practice.aiWriting") : t("practice.aiBtn")}
              </button>
              {ai && !aiOn && <p className="muted small">{t("practice.needKey")}</p>}
            </div>
          </div>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
        </section>
      )}
    </>
  );
}
