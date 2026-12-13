export type Level = "A1" | "A2" | "B1" | "B2";
export type Case = "nom" | "akk" | "dat" | "gen";

// Inline colour tags used in lesson text: {akk:den Mann}
export type Tag = "nom" | "akk" | "dat" | "gen" | "verb" | "prep" | "conj" | "time" | "cause" | "manner" | "place" | "key";
// Roles for boxes in a sentence diagram
export type Role = "nom" | "akk" | "dat" | "gen" | "verb" | "conj" | "time" | "cause" | "manner" | "place" | "end";

export type Question = {
  id: string;
  topicId: string;
  type: "choice" | "type";
  prompt: string; // German; ___ marks the blank
  options?: string[]; // choice only, must include the answer
  answer: string;
  accept?: string[]; // extra accepted typed answers
  hint?: string;
  explanation: string;
  case?: Case;
  source?: "curated" | "ai";
};
export type QuestionInput = Omit<Question, "topicId" | "source">;

export type Example = { de: string; en: string; note?: string };
export type SlotCell = { t: string; role: Role; tag?: string };

// Building blocks of a curated lesson. Strings may contain {tag:text} colour markup.
export type Block =
  | { type: "short"; body: string }
  | { type: "text"; heading?: string; body: string }
  | { type: "table"; title?: string; head: string[]; rows: string[][]; cases?: (Case | null)[]; note?: string }
  | { type: "examples"; title?: string; items: Example[] }
  | { type: "slots"; title: string; note?: string; rows: { label?: string; cells: SlotCell[] }[] }
  | { type: "compare"; title?: string; rows: { good: string; bad: string; why?: string }[] }
  | { type: "timeline"; title: string; points: { when: "past" | "now" | "future"; tense: string; ex: string }[] }
  | { type: "flow"; title: string; steps: { ask: string; yes: string }[]; end: string }
  | { type: "tip"; body: string }
  | { type: "warn"; body: string };

export type TopicDef = {
  id: string;
  level: Level;
  title?: string; // falls back to legacy data
  summary?: string;
  rule?: string[];
  lesson: Block[];
  questions?: QuestionInput[];
};

export type Topic = {
  id: string;
  level: Level;
  title: string;
  summary: string;
  rule: string[];
  lesson: Block[];
  questions: Question[];
};

export type AiLesson = {
  title: string;
  style: string;
  sections: { heading: string; body: string }[];
  examples: { de: string; en: string }[];
  tip: string;
};

// Light-weight topic info for lists (no questions), so client bundles stay small.
export type TopicMeta = { id: string; level: Level; title: string; summary: string; count: number };
