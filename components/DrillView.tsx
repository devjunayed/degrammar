"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import Quiz, { shuffle } from "./Quiz";
import { useI18n } from "@/lib/i18n";
import { dueItems, load } from "@/lib/store";
import type { Question } from "@/lib/types";

export default function DrillView({ titles }: { titles: Record<string, string> }) {
  const { t } = useI18n();
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [key, setKey] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setQuestions(shuffle(dueItems(load())).slice(0, 15));
  }, []);

  async function mixed() {
    setBusy(true);
    setError("");
    try {
      const r = await fetch(`/api/mixed?exclude=${encodeURIComponent(load().flagged.join(","))}`);
      const data = await r.json();
      if (!r.ok || !Array.isArray(data.questions) || !data.questions.length) throw new Error();
      setQuestions(data.questions);
      setKey(Date.now());
    } catch {
      setError(t("practice.fail"));
    } finally {
      setBusy(false);
    }
  }

  if (questions === null) return null;
  if (!questions.length)
    return (
      <section className="empty">
        <h2>{t("drill.none")}</h2>
        <p>{t("drill.noneDesc")}</p>
        <div className="actions">
          <button type="button" className="btn primary" onClick={mixed} disabled={busy}>
            {t("drill.mixed")}
          </button>
          <Link className="btn" href="/">
            {t("drill.choose")}
          </Link>
        </div>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
      </section>
    );
  return <Quiz key={key} questions={questions} kind="drill" titles={titles} />;
}
