"use client";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";

type Theme = "light" | "dark";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);
  const { t } = useI18n();

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem("grammatik-theme", next);
    } catch {
      // ignore: the choice just won't persist
    }
    setTheme(next);
  }

  const dark = theme === "dark";
  return (
    <button type="button" role="switch" aria-checked={dark} aria-label={t("theme.label")} className="theme-switch" onClick={toggle}>
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" className="ico-sun">
        <circle cx="12" cy="12" r="4" fill="currentColor" />
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </g>
      </svg>
      <span className="track">
        <span className="thumb" />
      </span>
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" className="ico-moon">
        <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" fill="currentColor" />
      </svg>
    </button>
  );
}
