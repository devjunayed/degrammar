import type { Question, TopicMeta } from "./types";

// All progress lives in localStorage. Nothing leaves the browser except AI requests.
const KEY = "grammatik-v2";
const DAY = 86400000;
// Leitner boxes: how long until an item is due again after it is answered correctly in that box.
const BOX_DELAY = [0, 1, 3, 7, 14, 30].map((d) => d * DAY);
const WINDOW = 20; // mastery = accuracy over the last 20 answers of a topic

type Item = { q: Question; box: number; due: number; right: number; wrong: number };
type Entry = { t: string; c: 0 | 1; at: number };
export type Result = { kind: string; score: number; total: number; byTopic: Record<string, { right: number; total: number }>; at?: number };
export type State = { items: Record<string, Item>; history: Entry[]; results: Result[]; flagged: string[] };

const empty = (): State => ({ items: {}, history: [], results: [], flagged: [] });

const isNum = (x: unknown): x is number => typeof x === "number" && Number.isFinite(x);
const isQuestion = (q: unknown): q is Question => {
  const x = q as Question;
  return Boolean(x) && typeof x.id === "string" && typeof x.topicId === "string" && typeof x.prompt === "string" && typeof x.answer === "string" && (x.type === "choice" || x.type === "type");
};

// Saved data can come from older versions or be damaged: keep only entries of the right shape.
function sanitize(raw: unknown): State {
  const r = (raw ?? {}) as Partial<State>;
  const s = empty();
  if (r.items && typeof r.items === "object")
    for (const [id, it] of Object.entries(r.items)) {
      const x = it as Item;
      if (x && isQuestion(x.q) && isNum(x.box) && isNum(x.due)) s.items[id] = { q: x.q, box: x.box, due: x.due, right: isNum(x.right) ? x.right : 0, wrong: isNum(x.wrong) ? x.wrong : 0 };
    }
  if (Array.isArray(r.history)) s.history = r.history.filter((h): h is Entry => Boolean(h) && typeof h.t === "string" && (h.c === 0 || h.c === 1) && isNum(h.at));
  if (Array.isArray(r.results)) s.results = r.results.filter((x) => Boolean(x) && isNum(x.score) && isNum(x.total));
  if (Array.isArray(r.flagged)) s.flagged = r.flagged.filter((x): x is string => typeof x === "string");
  return s;
}

export function load(): State {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? sanitize(JSON.parse(raw)) : empty();
  } catch {
    return empty();
  }
}

function save(s: State) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    // storage unavailable: progress simply isn't kept
  }
}

export function recordAnswer(q: Question, correct: boolean) {
  const s = load();
  if (s.flagged.includes(q.id)) return;
  const now = Date.now();
  const it: Item = s.items[q.id] || { q, box: 0, due: now, right: 0, wrong: 0 };
  it.q = q;
  if (correct) {
    it.right += 1;
    it.box = Math.min(it.box + 1, BOX_DELAY.length - 1);
  } else {
    it.wrong += 1;
    it.box = 0;
  }
  it.due = now + BOX_DELAY[it.box];
  s.items[q.id] = it;
  s.history.push({ t: q.topicId, c: correct ? 1 : 0, at: now });
  if (s.history.length > 800) s.history = s.history.slice(-800);
  save(s);
}

export function recordResult(r: Result) {
  const s = load();
  s.results.push({ ...r, at: Date.now() });
  if (s.results.length > 100) s.results = s.results.slice(-100);
  save(s);
}

export function flagQuestion(id: string) {
  const s = load();
  if (!s.flagged.includes(id)) s.flagged.push(id);
  delete s.items[id];
  save(s);
}

export function unflagQuestion(id: string) {
  const s = load();
  s.flagged = s.flagged.filter((x) => x !== id);
  save(s);
}

export function restoreFlagged() {
  const s = load();
  s.flagged = [];
  save(s);
}

export function resetAll() {
  save(empty());
}

export function dueItems(s: State): Question[] {
  const now = Date.now();
  return Object.values(s.items)
    .filter((it) => it.due <= now && !s.flagged.includes(it.q.id))
    .sort((a, b) => a.due - b.due)
    .map((it) => it.q);
}

export function topicMastery(s: State, topicId: string): { n: number; acc: number | null } {
  const h = s.history.filter((x) => x.t === topicId).slice(-WINDOW);
  if (!h.length) return { n: 0, acc: null };
  return { n: h.length, acc: h.reduce((a, x) => a + x.c, 0) / h.length };
}

// Weakest = lowest recent accuracy; a topic needs at least 3 answers to count.
export function weakest(s: State, topics: TopicMeta[], limit = 3) {
  return topics
    .map((topic) => ({ topic, ...topicMastery(s, topic.id) }))
    .filter((m): m is { topic: TopicMeta; n: number; acc: number } => m.n >= 3 && m.acc !== null && m.acc < 0.85)
    .sort((a, b) => a.acc - b.acc || b.n - a.n)
    .slice(0, limit);
}

export function seenPrompts(s: State, topicId: string): string[] {
  return Object.values(s.items)
    .filter((it) => it.q.topicId === topicId)
    .map((it) => it.q.prompt)
    .slice(-25);
}

// Picks n questions for a practice round: unseen first, then those answered wrongly, with some randomness.
export function pickPractice(pool: Question[], s: State, n = 10): Question[] {
  const flagged = new Set(s.flagged);
  const scored = pool
    .filter((q) => !flagged.has(q.id))
    .map((q) => {
      const it = s.items[q.id];
      const seen = it ? it.right + it.wrong : 0;
      const weak = it ? it.wrong - it.right : 0;
      return { q, score: seen - weak * 0.5 + Math.random() * 1.5 };
    })
    .sort((a, b) => a.score - b.score);
  const chosen = scored.slice(0, n).map((x) => x.q);
  for (let i = chosen.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [chosen[i], chosen[j]] = [chosen[j], chosen[i]];
  }
  return chosen;
}
