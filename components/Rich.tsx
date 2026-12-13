"use client";
import { useI18n } from "@/lib/i18n";
import type { Tag } from "@/lib/types";

const RE = /\{(\w+):([^}]+)\}/g;
const TAGS: Tag[] = ["nom", "akk", "dat", "gen", "verb", "prep", "conj", "time", "cause", "manner", "place", "key"];

export function tagsIn(strings: string[]): Tag[] {
  const found = new Set<string>();
  for (const s of strings) for (const m of s.matchAll(RE)) found.add(m[1]);
  return TAGS.filter((t) => found.has(t));
}

// Renders text with {tag:words} spans coloured.
export default function Rich({ text }: { text: string }) {
  const out: React.ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(RE)) {
    const idx = m.index ?? 0;
    if (idx > last) out.push(text.slice(last, idx));
    out.push(
      <span key={i++} className={`hl hl-${m[1]}`}>
        {m[2]}
      </span>
    );
    last = idx + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

export function Legend({ tags }: { tags: Tag[] }) {
  const { t } = useI18n();
  if (!tags.length) return null;
  return (
    <ul className="legend" aria-label={t("legend.aria")}>
      {tags.map((tag) => (
        <li key={tag} className={`hl hl-${tag}`}>
          {t(`tag.${tag}` as const)}
        </li>
      ))}
    </ul>
  );
}
