"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { aiStatus } from "@/lib/ai";
import { BN_TOPIC } from "@/lib/data/bn";
import { useI18n } from "@/lib/i18n";
import { dueItems, load, resetAll, restoreFlagged, topicMastery, weakest } from "@/lib/store";
import type { Level, TopicMeta } from "@/lib/types";

const LEVELS: Level[] = ["A1", "A2", "B1", "B2"];

type View = {
  due: number;
  answers: number;
  started: number;
  weak: { topic: TopicMeta; n: number; acc: number }[];
  reported: number;
  mastery: Record<string, number | null>;
};

export default function Dashboard({ topics }: { topics: TopicMeta[] }) {
  const { t, lang } = useI18n();
  const [view, setView] = useState<View | null>(null);
  const [ai, setAi] = useState<{ enabled: boolean } | null>(null);
  const [filter, setFilter] = useState<Level | "All">("All");
  const [confirmReset, setConfirmReset] = useState(false);
  const [query, setQuery] = useState("");

  function refresh() {
    const s = load();
    const mastery = Object.fromEntries(topics.map((x) => [x.id, topicMastery(s, x.id).acc]));
    setView({
      due: dueItems(s).length,
      answers: s.history.length,
      started: Object.values(mastery).filter((m) => m !== null).length,
      weak: weakest(s, topics),
      reported: s.flagged.length,
      mastery,
    });
  }

  useEffect(() => {
    refresh();
    aiStatus().then(setAi).catch(() => setAi({ enabled: false }));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const summary = (x: TopicMeta) => (lang === "bn" ? BN_TOPIC[x.id]?.summary ?? x.summary : x.summary);
  const levels = filter === "All" ? LEVELS : [filter];
  const q = query.trim().toLowerCase();
  const matches = (x: TopicMeta) => !q || `${x.title} ${x.summary} ${BN_TOPIC[x.id]?.summary ?? ""}`.toLowerCase().includes(q);

  return (
    <>
      <div className="stats">
        <div>
          <strong>{view ? view.answers : "–"}</strong>
          <span>{t("stats.answers")}</span>
        </div>
        <div>
          <strong>{view ? `${view.started}/${topics.length}` : "–"}</strong>
          <span>{t("stats.started")}</span>
        </div>
        <Link href="/drill" className="stat-link">
          <strong>{view ? view.due : "–"}</strong>
          <span>{t("stats.due")}</span>
        </Link>
      </div>

      {view && view.weak.length > 0 && (
        <section className="weak-panel">
          <h2>{t("weak.title")}</h2>
          <ul>
            {view.weak.map(({ topic, acc, n }) => (
              <li key={topic.id}>
                <Link href={`/topic/${topic.id}`}>
                  <span>
                    <strong>{topic.title}</strong> <small>{topic.level}</small>
                  </span>
                  <span className="weak-score">
                    {Math.round(acc * 100)}% <small>{t("weak.score", { n })}</small>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="search">
        <label className="sr-only" htmlFor="topic-search">
          {t("search.label")}
        </label>
        <input id="topic-search" type="search" placeholder={t("search.placeholder")} value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <div className="filters" role="group" aria-label={t("filter.label")}>
        {(["All", ...LEVELS] as const).map((l) => (
          <button type="button" key={l} className={`pill ${filter === l ? "on" : ""}`} aria-pressed={filter === l} onClick={() => setFilter(l)}>
            {l === "All" ? t("filter.all") : l}
          </button>
        ))}
      </div>

      {levels.map((level) => {
        const list = topics.filter((x) => x.level === level && matches(x));
        if (!list.length) return null;
        return (
          <section key={level} className="level">
            <h2>
              {level} <small>{t("level.count", { n: list.length })}</small>
            </h2>
            <ul className="tiles">
              {list.map((x) => {
                const acc = view?.mastery[x.id] ?? null;
                const tone = acc === null ? "new" : acc >= 0.85 ? "good" : acc >= 0.6 ? "mid" : "low";
                return (
                  <li key={x.id}>
                    <Link href={`/topic/${x.id}`} className={`tile tone-${tone}`}>
                      <span className="tile-title">{x.title}</span>
                      <span className="tile-sum">{summary(x)}</span>
                      <span className="tile-foot">
                        <span className="meter" aria-hidden="true">
                          <span style={{ width: `${Math.round((acc ?? 0) * 100)}%` }} />
                        </span>
                        <span>{acc === null ? t("tile.questions", { n: x.count }) : `${Math.round(acc * 100)}%`}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
      {q && !topics.some(matches) && <p className="muted">{t("search.none", { q: query })}</p>}

      <footer className="foot">
        <p>{ai === null ? "" : ai.enabled ? t("foot.aiOn") : t("foot.aiOff")}</p>
        {view && view.reported > 0 && (
          <p>
            {t("foot.reported", { n: view.reported })}{" "}
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                restoreFlagged();
                refresh();
              }}
            >
              {t("foot.restore")}
            </button>
          </p>
        )}
        {confirmReset ? (
          <p>
            {t("foot.resetAsk")}{" "}
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                resetAll();
                setConfirmReset(false);
                refresh();
              }}
            >
              {t("foot.yes")}
            </button>{" "}
            <button type="button" className="btn ghost" onClick={() => setConfirmReset(false)}>
              {t("foot.cancel")}
            </button>
          </p>
        ) : (
          <button type="button" className="btn ghost" onClick={() => setConfirmReset(true)}>
            {t("foot.reset")}
          </button>
        )}
      </footer>
    </>
  );
}
