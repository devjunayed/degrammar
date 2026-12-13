"use client";
import { useI18n } from "@/lib/i18n";

export default function LangToggle() {
  const { lang, setLang, t } = useI18n();
  return (
    <div className="lang-toggle" role="group" aria-label={t("lang.label")}>
      <button type="button" className={lang === "en" ? "on" : ""} aria-pressed={lang === "en"} onClick={() => setLang("en")} lang="en">
        EN
      </button>
      <button type="button" className={lang === "bn" ? "on" : ""} aria-pressed={lang === "bn"} onClick={() => setLang("bn")} lang="bn">
        বাং
      </button>
    </div>
  );
}
