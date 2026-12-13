import type { Block, Topic } from "./types";

// Strings of a lesson that are explanations in English (German examples are never sent for translation).
const EN_WORD = /\b(the|and|or|of|to|is|are|for|with|after|before|when|because|in|a|an|you|it|not|no|use|used|only|from|that|this|can|must|always|never|nothing|something|if|but|than|which|who|how|on|at|by|as|be|has|have)\b/i;
const HEAD_EN = new Set(["Example", "Examples", "Meaning", "Pattern", "Type", "Rule", "Use", "When", "Preposition", "Case", "Question", "Answer", "Person", "Owner", "Article", "Number", "Ordinal", "Ending", "Function", "Connector", "Certainty", "Expression", "Digital", "Word", "Verb", "Tense", "Combinations", "Phrase", "Form", "Overview", "Clause (verb style)", "Noun phrase (noun style)", "Direct", "Indirect", "Passive", "Replacement", "Position → Dativ", "Movement → Akkusativ"]);
export const looksEnglish = (s: string) => !s.includes("{") && EN_WORD.test(s);

export function lessonStrings(blocks: Block[]): string[] {
  const out: string[] = [];
  const add = (s?: string) => {
    if (s && s.trim()) out.push(s);
  };
  for (const b of blocks) {
    switch (b.type) {
      case "text":
        add(b.heading);
        add(b.body);
        break;
      case "table":
        add(b.title);
        add(b.note);
        b.head.forEach((h) => HEAD_EN.has(h) && add(h));
        b.rows.forEach((r) => r.forEach((c) => looksEnglish(c) && add(c)));
        break;
      case "examples":
        add(b.title);
        b.items.forEach((e) => {
          add(e.en);
          add(e.note);
        });
        break;
      case "slots":
        add(b.title);
        add(b.note);
        b.rows.forEach((r) => {
          add(r.label);
          r.cells.forEach((c) => add(c.tag));
        });
        break;
      case "compare":
        add(b.title);
        b.rows.forEach((r) => add(r.why));
        break;
      case "timeline":
        add(b.title);
        b.points.forEach((p) => looksEnglish(p.tense) && add(p.tense));
        break;
      case "flow":
        add(b.title);
        add(b.end);
        b.steps.forEach((s) => {
          add(s.ask);
          looksEnglish(s.yes) && add(s.yes);
        });
        break;
      case "tip":
      case "warn":
        add(b.body);
        break;
      default:
        break;
    }
  }
  return out;
}

export const topicStrings = (t: Topic) => [...t.rule, ...lessonStrings(t.lesson)];
