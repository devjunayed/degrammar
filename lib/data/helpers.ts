import type { Case, QuestionInput } from "../types";

// c = multiple choice, t = typed answer
export const c = (id: string, prompt: string, options: string[], answer: string, explanation: string, kase?: Case): QuestionInput => ({
  id,
  type: "choice",
  prompt,
  options,
  answer,
  explanation,
  ...(kase ? { case: kase } : {}),
});

export const t = (id: string, prompt: string, hint: string, answer: string, explanation: string, kase?: Case): QuestionInput => ({
  id,
  type: "type",
  prompt,
  ...(hint ? { hint } : {}),
  answer,
  explanation,
  ...(kase ? { case: kase } : {}),
});
