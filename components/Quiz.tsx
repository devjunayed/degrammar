"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { flagQuestion, recordAnswer, recordResult, unflagQuestion } from "@/lib/store";
import type { Question } from "@/lib/types";

const normalize = (s: string) => s.trim().toLowerCase().replace(/\s+/g, " ");

export function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function isCorrect(q: Question, given: string) {
  if (q.type === "choice") return given === q.answer;
  return [q.answer, ...(q.accept ?? [])].map(normalize).includes(normalize(given));
}

type Answer = { topicId: string; correct: boolean };
type Props = { questions: Question[]; kind?: "quiz" | "drill" | "test"; backHref?: string; onExit?: () => void; onMore?: () => void; titles?: Record<string, string> };

function groupBy(answers: Answer[]) {
  const g: Record<string, { right: number; total: number }> = {};
  for (const a of answers) {
    g[a.topicId] = g[a.topicId] || { right: 0, total: 0 };
    g[a.topicId].total += 1;
    if (a.correct) g[a.topicId].right += 1;
  }
  return g;
}

export default function Quiz({ questions, kind = "quiz", backHref = "/", onExit, onMore, titles = {} }: Props) {
  const { t, tr } = useI18n();
  const [queue, setQueue] = useState<Question[]>(questions);
  const [isRetry, setIsRetry] = useState(false);
  const [index, setIndex] = useState(0);
  const [given, setGiven] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [missed, setMissed] = useState<Question[]>([]);
  const [flagged, setFlagged] = useState(false);
  const [done, setDone] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const q: Question | undefined = queue[index];
  const checked = given !== null;
  const correct = checked && q ? isCorrect(q, given as string) : false;
  const score = answers.filter((a) => a.correct).length;
  const options = useMemo(() => (q?.type === "choice" ? shuffle(q.options ?? []) : []), [q?.id, index]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (done && !isRetry) recordResult({ kind, score, total: queue.length, byTopic: groupBy(answers) });
  }, [done]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!checked && q?.type === "type") inputRef.current?.focus();
  }, [index, checked, q]);

  // Keys 1 to 4 pick an option.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (checked || done || q?.type !== "choice" || e.metaKey || e.ctrlKey || e.altKey) return;
      const n = Number(e.key);
      if (n >= 1 && n <= options.length) submit(options[n - 1]);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function submit(answer: string) {
    if (checked || !q) return;
    const ok = isCorrect(q, answer);
    setGiven(answer);
    recordAnswer(q, ok);
    setAnswers((a) => [...a, { topicId: q.topicId, correct: ok }]);
    if (!ok) setMissed((m) => [...m, q]);
  }

  function next() {
    if (index + 1 >= queue.length) return setDone(true);
    setIndex(index + 1);
    setGiven(null);
    setTyped("");
    setFlagged(false);
  }

  function restart(list: Question[], retry: boolean) {
    setQueue(list);
    setIsRetry(retry);
    setIndex(0);
    setGiven(null);
    setTyped("");
    setAnswers([]);
    setMissed([]);
    setFlagged(false);
    setDone(false);
  }

  if (!questions.length || !q) return <p>{t("quiz.none")}</p>;

  if (done) {
    const groups = Object.entries(groupBy(answers));
    const pct = Math.round((score / queue.length) * 100);
    return (
      <section className="result" aria-live="polite">
        <p className="result-score">
          <span className="big">{score}</span>
          <span className="of">{t("result.of", { n: queue.length })}</span>
          <span className="pct">{pct}%</span>
        </p>
        {groups.length > 1 && (
          <ul className="breakdown">
            {groups.map(([id, g]) => (
              <li key={id}>
                <span>{titles[id] || id}</span>
                <span className={g.right / g.total >= 0.85 ? "good" : g.right / g.total >= 0.6 ? "mid" : "low"}>
                  {g.right}/{g.total}
                </span>
              </li>
            ))}
          </ul>
        )}
        {missed.length > 0 && (
          <>
            <h3 className="block-title">{t("result.review")}</h3>
            <ul className="missed">
              {missed.map((m) => (
                <li key={m.id}>
                  <span className="missed-q" lang="de">
                    {m.prompt}
                  </span>
                  <span className="missed-a" lang="de">
                    {m.answer}
                  </span>
                  <span className="missed-e">{tr(m.explanation)}</span>
                </li>
              ))}
            </ul>
          </>
        )}
        <div className="actions">
          {missed.length > 0 && (
            <button className="btn primary" onClick={() => restart(missed, true)}>
              {t("result.retry")}
            </button>
          )}
          {onMore && (
            <button className="btn primary" onClick={onMore}>
              {t("result.more")}
            </button>
          )}
          <button className="btn" onClick={() => restart(shuffle(questions), false)}>
            {t("result.again")}
          </button>
          {onExit ? (
            <button className="btn" onClick={onExit}>
              {t("result.backTopic")}
            </button>
          ) : (
            <Link className="btn" href={backHref}>
              {t("result.back")}
            </Link>
          )}
        </div>
      </section>
    );
  }

  const parts = q.prompt.split("___");
  const hasBlank = parts.length > 1;
  const caseClass = q.case ? `c-${q.case}` : "";
  const topicTitle = kind !== "quiz" ? titles[q.topicId] : null;

  return (
    <section className="quiz">
      <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={queue.length} aria-valuenow={index + 1} aria-label={t("quiz.progress")}>
        <span style={{ width: `${((index + (checked ? 1 : 0)) / queue.length) * 100}%` }} />
      </div>
      <p className="count">
        <span>
          {t("quiz.count", { i: index + 1, n: queue.length })}
          {topicTitle ? `, ${topicTitle}` : ""}
        </span>
        {q.source === "ai" && <span className="chip">{t("quiz.ai")}</span>}
      </p>

      <p className="prompt" lang={hasBlank ? "de" : undefined}>
        {hasBlank ? (
          <>
            {parts[0]}
            <span className={`blank ${checked ? caseClass : ""}`}>{checked ? q.answer : ""}</span>
            {parts.slice(1).join("___")}
          </>
        ) : (
          tr(q.prompt)
        )}
      </p>
      {q.hint && <p className="hint">{tr(q.hint)}</p>}

      {q.type === "choice" ? (
        <div className="options" role="group" aria-label={t("quiz.options")} lang="de">
          {options.map((o, i) => {
            const state = checked ? (o === q.answer ? "is-right" : o === given ? "is-wrong" : "") : "";
            return (
              <button key={o} className={`option ${state}`} disabled={checked} onClick={() => submit(o)}>
                <kbd aria-hidden="true">{i + 1}</kbd>
                <span>{o}</span>
              </button>
            );
          })}
        </div>
      ) : (
        <form
          className="typed"
          onSubmit={(e) => {
            e.preventDefault();
            if (typed.trim()) submit(typed);
          }}
        >
          <label className="sr-only" htmlFor="answer">
            {t("quiz.answerLabel")}
          </label>
          <input
            id="answer"
            ref={inputRef}
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            disabled={checked}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            lang="de"
            placeholder={t("quiz.placeholder")}
            className={checked ? (correct ? "is-right" : "is-wrong") : ""}
          />
          {!checked && (
            <button className="btn primary" type="submit" disabled={!typed.trim()}>
              {t("quiz.check")}
            </button>
          )}
        </form>
      )}

      {checked && (
        <div className={`feedback ${correct ? "ok" : "bad"}`} aria-live="polite">
          <p className="verdict">{correct ? t("quiz.correct") : t("quiz.wrong", { a: given as string })}</p>
          {q.case && <p className={`case-tag ${caseClass}`}>{t(`tag.${q.case}` as const)}</p>}
          <p>{tr(q.explanation)}</p>
          <div className="actions">
            <button className="btn primary" onClick={next} autoFocus>
              {index + 1 >= queue.length ? t("quiz.results") : t("quiz.next")}
            </button>
            <button
              className="btn ghost"
              onClick={() => {
                if (flagged) unflagQuestion(q.id);
                else flagQuestion(q.id);
                setFlagged(!flagged);
              }}
            >
              {flagged ? t("quiz.reported") : t("quiz.report")}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
