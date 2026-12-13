import { NextResponse } from "next/server";
import { topics } from "@/lib/topics";

export const dynamic = "force-dynamic";

function shuffle<T>(a: T[]): T[] {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
}

// 10 random questions across all topics (one per topic), so there is always something to practice.
export async function GET(request: Request) {
  const exclude = new Set((new URL(request.url).searchParams.get("exclude") ?? "").split(",").filter(Boolean));
  const picked = shuffle(topics)
    .slice(0, 10)
    .map((t) => shuffle(t.questions.filter((q) => !exclude.has(q.id)))[0])
    .filter(Boolean);
  return NextResponse.json({ questions: picked });
}
