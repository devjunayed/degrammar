import { NextResponse } from "next/server";
import { callClaude } from "@/lib/anthropic";
import { parseJson } from "@/lib/validate";

export const dynamic = "force-dynamic";

const SYSTEM = `You translate short English grammar-teaching texts into natural, clear Bengali (বাংলা) for school learners of German.
Rules:
- Keep every German word, German sentence and grammar term (Nominativ, Akkusativ, Dativ, Genitiv, Präsens, Perfekt, der/die/das, Konjunktiv, …) exactly as written, in Latin script.
- Keep markup like {akk:den Mann} and the blank ___ unchanged.
- Keep numbers as digits. Keep it short and simple.
- Return only a JSON array of strings with the same length and the same order. No other text.`;

export async function POST(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY) return NextResponse.json({ error: "AI is off." }, { status: 503 });
  let body: { texts?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const texts = Array.isArray(body.texts) ? body.texts.filter((t): t is string => typeof t === "string" && t.length > 0 && t.length <= 700) : [];
  if (!texts.length || texts.length > 50) return NextResponse.json({ error: "Send 1 to 50 short texts." }, { status: 400 });
  try {
    const out = await callClaude(SYSTEM, JSON.stringify(texts), 4000, 0.2);
    const arr = parseJson(out);
    if (!Array.isArray(arr) || arr.length !== texts.length) throw new Error("The translation had the wrong length.");
    return NextResponse.json({ translations: arr.map((x, i) => (typeof x === "string" && x.trim() ? x : texts[i])) });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Translation failed." }, { status: 502 });
  }
}
