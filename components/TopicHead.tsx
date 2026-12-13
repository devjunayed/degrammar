"use client";
import { BN_TOPIC } from "@/lib/data/bn";
import { useI18n } from "@/lib/i18n";

export default function TopicHead({ id, level, title, summary }: { id: string; level: string; title: string; summary: string }) {
  const { lang } = useI18n();
  return (
    <header className="page-head">
      <span className="chip">{level}</span>
      <h1>{title}</h1>
      <p className="lede">{lang === "bn" ? BN_TOPIC[id]?.summary ?? summary : summary}</p>
    </header>
  );
}
