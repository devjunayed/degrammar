"use client";
import { useState } from "react";
import Quiz from "./Quiz";
import { useI18n } from "@/lib/i18n";
import { load } from "@/lib/store";
import type { Level, Question } from "@/lib/types";

const LEVELS: Level[] = ["A1", "A2", "B1", "B2"];

export default function TestView({ titles }: { titles: Record<string, string> }) {
  const { t } = useI18n();
  const [session, setSession] = useState<{ key: number; questions: Question[] } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function start(level: Level) {
    setBusy(true);
    setError("");
    try {
      const exclude = load().flagged.join(",");
      const r = await fetch(`/api/test?level=${level}&exclude=${encodeURIComponent(exclude)}`);
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || t("test.error"));
      setSession({ key: Date.now(), questions: data.questions });
    } catch (e) {
      setError(e instanceof Error ? e.message : t("test.error"));
    } finally {
      setBusy(false);
    }
  }

  if (session) return <Quiz key={session.key} questions={session.questions} kind="test" titles={titles} onExit={() => setSession(null)} />;

  return (
    <section className="empty">
      <h2>{t("test.choose")}</h2>
      <p>{t("test.desc")}</p>
      <div className="actions">
        {LEVELS.map((l) => (
          <button type="button" key={l} className="btn" onClick={() => start(l)} disabled={busy}>
            {t("test.btn", { l })}
          </button>
        ))}
      </div>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
