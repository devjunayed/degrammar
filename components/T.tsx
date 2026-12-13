"use client";
import { useI18n, type TKey } from "@/lib/i18n";

// Translated text for use inside server components.
export default function T({ k, vars }: { k: TKey; vars?: Record<string, string | number> }) {
  const { t } = useI18n();
  return <>{t(k, vars)}</>;
}
