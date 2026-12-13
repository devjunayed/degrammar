import type { AiLesson, Case, QuestionInput } from "./types";

// The model can return malformed or wrongly shaped JSON. Anything that doesn't pass is dropped.
const CASES: Case[] = ["nom", "akk", "dat", "gen"];
const str = (v: unknown, max = 400): string => (typeof v === "string" ? v.trim().slice(0, max) : "");

export function parseJson(text: string): unknown {
  const cleaned = text.replace(/```json|```/g, "").trim();
  const positions = ["[", "{"].map((ch) => cleaned.indexOf(ch)).filter((i) => i !== -1);
  const start = positions.length ? Math.min(...positions) : -1;
  const end = Math.max(cleaned.lastIndexOf("]"), cleaned.lastIndexOf("}"));
  if (start === -1 || end < start) throw new Error("No JSON found");
  return JSON.parse(cleaned.slice(start, end + 1));
}

export function cleanQuestions(raw: unknown): QuestionInput[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: QuestionInput[] = [];
  for (const r of raw as Record<string, unknown>[]) {
    const type = r?.type;
    const prompt = str(r?.prompt);
    const answer = str(r?.answer, 120);
    const explanation = str(r?.explanation, 500);
    if ((type !== "choice" && type !== "type") || !prompt || !answer || !explanation || seen.has(prompt)) continue;
    const q: QuestionInput = { id: "", type, prompt, answer, explanation };
    const hint = str(r.hint, 160);
    if (hint) q.hint = hint;
    if (CASES.includes(r.case as Case)) q.case = r.case as Case;
    if (type === "choice") {
      const options = [...new Set((Array.isArray(r.options) ? r.options : []).map((o) => str(o, 160)).filter(Boolean))];
      if (options.length < 2 || options.length > 4 || !options.includes(answer)) continue;
      q.options = options;
    } else if (!prompt.includes("___") || answer.split(/\s+/).length > 2) {
      continue;
    }
    seen.add(prompt);
    out.push(q);
  }
  return out;
}

export function cleanLesson(raw: unknown): Omit<AiLesson, "style"> | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const sections = (Array.isArray(r.sections) ? r.sections : [])
    .map((s: Record<string, unknown>) => ({ heading: str(s?.heading, 120), body: str(s?.body, 1500) }))
    .filter((s) => s.heading && s.body)
    .slice(0, 5);
  const examples = (Array.isArray(r.examples) ? r.examples : [])
    .map((e: Record<string, unknown>) => ({ de: str(e?.de, 300), en: str(e?.en, 300) }))
    .filter((e) => e.de && e.en)
    .slice(0, 6);
  if (!sections.length) return null;
  return { title: str(r.title, 160), sections, examples, tip: str(r.tip, 400) };
}
