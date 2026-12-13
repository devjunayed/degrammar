import type { AiLesson, Question } from "./types";

export async function aiStatus(): Promise<{ enabled: boolean; model?: string }> {
  const r = await fetch("/api/generate");
  return r.json();
}

async function post<T>(body: object): Promise<T> {
  const r = await fetch("/api/generate", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error((data as { error?: string }).error || `Request failed (${r.status})`);
  return data as T;
}

function hash(str: string): string {
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

export async function aiQuiz(topicId: string, count: number, avoid: string[], lang: string = "en"): Promise<Question[]> {
  const { questions } = await post<{ questions: Omit<Question, "id" | "topicId">[] }>({ kind: "quiz", topicId, count, avoid, lang });
  return questions.map((q) => ({ ...q, topicId, source: "ai" as const, id: `ai-${topicId}-${hash(q.prompt + q.answer)}` }));
}

export async function aiLesson(topicId: string, lang: string = "en"): Promise<AiLesson> {
  const { lesson } = await post<{ lesson: AiLesson }>({ kind: "lesson", topicId, lang });
  return lesson;
}
