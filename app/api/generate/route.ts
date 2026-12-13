import { NextResponse } from "next/server";
import { getTopic } from "@/lib/topics";
import { callClaude, MODEL } from "@/lib/anthropic";
import { cleanLesson, cleanQuestions, parseJson } from "@/lib/validate";
import type { Topic } from "@/lib/types";

export const dynamic = "force-dynamic";

const STYLES = [
  "a short story (5–8 sentences) in which the rule appears naturally",
  "a dialogue between two people, with the rule explained afterwards",
  "a contrast with English, including mistakes English speakers typically make",
  "a mnemonic or memory trick, followed by examples",
  "a step-by-step decision guide: questions to ask yourself, in order",
  "everyday situations such as a shop, a train station, a job interview or a university office in Germany",
];

const SYSTEM = `You are a careful German teacher writing for a learner whose first language is Bengali and who studies in English.
Use ONLY the rules in the reference sheet you are given. Do not invent exceptions. If you are not fully sure a German sentence is correct and natural, do not use it.
Reply with valid JSON only: no markdown, no text before or after.`;

function reference(topic: Topic): string {
  return `Topic: ${topic.title} (level ${topic.level})\nReference rules:\n${topic.rule.map((r) => `- ${r}`).join("\n")}`;
}

export async function GET() {
  return NextResponse.json({ enabled: Boolean(process.env.ANTHROPIC_API_KEY), model: MODEL });
}

export async function POST(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: "AI is off. Set ANTHROPIC_API_KEY in .env.local and restart the server." }, { status: 503 });
  }
  let body: { kind?: string; topicId?: string; count?: number; avoid?: unknown; lang?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const topic = body.topicId ? getTopic(body.topicId) : undefined;
  if (!topic) return NextResponse.json({ error: "Unknown topic." }, { status: 404 });

  const bn = body.lang === "bn";
  const langNote = bn ? "\nWrite every heading, explanation, hint and tip in Bengali (বাংলা). Keep all German words, sentences and grammar terms (Nominativ, Akkusativ, der/die/das, …) in German. The English translation field of examples stays English." : "";
  try {
    if (body.kind === "lesson") {
      const style = STYLES[Math.floor(Math.random() * STYLES.length)];
      const text = await callClaude(
        SYSTEM,
        `${reference(topic)}${langNote}\n\nTeach this topic to the learner in this style: ${style}.\nReturn JSON of this shape:\n{"title": string, "sections": [{"heading": string, "body": string}] (2 to 4 sections, explanations in English, German examples inline), "examples": [{"de": string, "en": string}] (3 to 5 correct German sentences with translations), "tip": string (one practical tip)}`,
        2200
      );
      const lesson = cleanLesson(parseJson(text));
      if (!lesson) throw new Error("The AI returned an unusable lesson. Try again.");
      return NextResponse.json({ lesson: { ...lesson, style } });
    }

    if (body.kind === "quiz") {
      const count = Math.min(Math.max(Number(body.count) || 8, 3), 12);
      const avoid = (Array.isArray(body.avoid) ? body.avoid : []).filter((x): x is string => typeof x === "string").slice(0, 25);
      const text = await callClaude(
        SYSTEM,
        `${reference(topic)}${langNote}\n\nWrite ${count} new quiz questions on this topic. Mix both types.\nReturn a JSON array. Each item:\n{"type": "choice" | "type", "prompt": string (German; use ___ for the blank), "options": [2 to 4 strings, only for "choice", must include the answer], "answer": string, "hint": string (optional, short English hint such as the infinitive), "explanation": string (1 to 2 sentences in English naming the rule), "case": "nom" | "akk" | "dat" | "gen" (optional, only if a case is the point)}\nRules:\n- Exactly one answer must be correct. For "type" questions the answer is one word (or two at most) and no other word may fit the blank.\n- Vary vocabulary and situations. Level ${topic.level} vocabulary.\n- Do not reuse these earlier prompts:\n${avoid.map((a) => `  ${a}`).join("\n") || "  (none)"}`,
        3200
      );
      const questions = cleanQuestions(parseJson(text)).slice(0, count);
      if (questions.length < 3) throw new Error("The AI returned too few valid questions. Try again.");
      return NextResponse.json({ questions });
    }

    return NextResponse.json({ error: "Unknown request kind." }, { status: 400 });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Generation failed." }, { status: 502 });
  }
}
