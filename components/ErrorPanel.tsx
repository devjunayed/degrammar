"use client";
import { useI18n } from "@/lib/i18n";

export default function ErrorPanel({ error, reset }: { error: Error; reset: () => void }) {
  const { t } = useI18n();
  function wipe() {
    try {
      for (const k of Object.keys(window.localStorage)) if (k.startsWith("grammatik-") && k !== "grammatik-theme" && k !== "grammatik-lang") window.localStorage.removeItem(k);
    } catch {
      // ignore
    }
    window.location.reload();
  }
  return (
    <section className="empty" role="alert">
      <h2>{t("err.title")}</h2>
      <p>{t("err.desc")}</p>
      <div className="actions">
        <button className="btn primary" onClick={reset}>
          {t("err.retry")}
        </button>
        <button className="btn" onClick={wipe}>
          {t("err.reset")}
        </button>
      </div>
      <details>
        <summary>{t("err.detail")}</summary>
        <pre className="err-pre">{error?.message}</pre>
      </details>
    </section>
  );
}
