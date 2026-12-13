import { NextResponse } from "next/server";
import { LEVELS, topicsByLevel } from "@/lib/topics";
import type { Level, Question } from "@/lib/types";

export const dynamic = "force-dynamic";

function shuffle<T>(a: T[]): T[] {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
}

// A mixed set from the topics of one level: two questions per topic for small levels, one for big ones, at most 15.
export async function GET(request: Request) {
  const url = new URL(request.url);
  const level = url.searchParams.get("level") as Level;
  if (!LEVELS.includes(level)) return NextResponse.json({ error: "Unknown level." }, { status: 400 });
  const exclude = new Set((url.searchParams.get("exclude") ?? "").split(",").filter(Boolean));
  const list = topicsByLevel(level);
  const per = list.length <= 6 ? 2 : 1;
  const picked: Question[] = shuffle(list)
    .flatMap((t) => shuffle(t.questions.filter((q) => !exclude.has(q.id))).slice(0, per))
    .slice(0, 15);
  return NextResponse.json({ questions: shuffle(picked) });
}
