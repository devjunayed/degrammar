import { BN_LESSON_1 } from "./lesson1";
import { BN_LESSON_2 } from "./lesson2";
import { BN_EXTRA } from "./extra";
import { BN_RULES } from "./rules";
import { explainBn, hintBn } from "./explain";

const LESSON: Record<string, string> = { ...BN_LESSON_1, ...BN_LESSON_2, ...BN_EXTRA };

export const bnRule = (topicId: string, index: number, en: string) => BN_RULES[topicId]?.[index] ?? en;

// Bengali for any English teaching text: lesson dictionary first, then explanation patterns; otherwise unchanged.
export function toBn(text: string): string {
  if (!text) return text;
  return LESSON[text] ?? hintBn(text) ?? explainBn(text) ?? text;
}
