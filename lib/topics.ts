import type { Block, Level, Topic, TopicDef } from "./types";
import { legacy } from "./data/legacy";
import { a1 } from "./data/a1";
import { a2 } from "./data/a2";
import { b1 } from "./data/b1";
import { b2 } from "./data/b2";
import { extA1 } from "./data/ext-a1";
import { extA2 } from "./data/ext-a2";
import { extB1 } from "./data/ext-b1";
import { extB2 } from "./data/ext-b2";
import { extNew } from "./data/ext-new";
import { GEN } from "./data/gen/generators";
import { LISTS } from "./data/gen/lists";
import { rng, take, uniq } from "./data/gen/core";
import { AFTER, MARKUP, SHORT } from "./data/enhance";

export const LEVELS: Level[] = ["A1", "A2", "B1", "B2"];

const LEVEL_ORDER = LEVELS;
const defs: TopicDef[] = [...a1, ...extA1, ...a2, ...extA2, ...b1, ...extB1, ...b2, ...extB2, ...extNew].sort(
  (x, y) => LEVEL_ORDER.indexOf(x.level) - LEVEL_ORDER.indexOf(y.level)
);

const MAX_EXTRA = 70; // generated and listed questions per topic

// Adds colour markup to known sentences and highlights adjective endings automatically.
function decorate(id: string, b: Block): Block {
  const mark = (s: string) => {
    let out = MARKUP[s] ?? s;
    if (id === "adjektivendungen") out = out.replace(/\b(neu|kalt)(er|es|en|e)\b/g, "$1{key:$2}");
    return out;
  };
  if (b.type === "examples") return { ...b, items: b.items.map((e) => ({ ...e, de: mark(e.de) })) };
  if (b.type === "table") return { ...b, rows: b.rows.map((r) => r.map(mark)) };
  return b;
}

// A topic's title, summary, rules and first questions come from the legacy file when not set in the definition.
export const topics: Topic[] = defs.map((d) => {
  const l = legacy[d.id];
  const curated = [...(l?.questions ?? []), ...(d.questions ?? [])];
  const extra = uniq([...(GEN[d.id]?.(d.id) ?? []), ...(LISTS[d.id]?.(d.id) ?? [])]);
  const seen = new Set(curated.map((q) => q.prompt + "|" + q.answer));
  const more = take(rng(d.id + "-pick"), extra.filter((q) => !seen.has(q.prompt + "|" + q.answer)), MAX_EXTRA).map((q, i) => ({ ...q, id: `${d.id}-v${i + 1}` }));
  const base = [...curated, ...more];
  const hasShort = d.lesson.some((b) => b.type === "short");
  const lesson: Block[] = [
    ...(!hasShort && SHORT[d.id] ? ([{ type: "short", body: SHORT[d.id] }] as Block[]) : []),
    ...d.lesson.map((b) => decorate(d.id, b)),
    ...(AFTER[d.id] ?? []),
  ];
  return {
    id: d.id,
    level: d.level,
    title: d.title ?? l.title,
    summary: d.summary ?? l.summary,
    rule: d.rule ?? l.rule,
    lesson,
    questions: base.map((q) => ({ ...q, topicId: d.id, source: "curated" as const })),
  };
});

export const getTopic = (id: string) => topics.find((t) => t.id === id);
export const topicsByLevel = (level: Level) => topics.filter((t) => t.level === level);
