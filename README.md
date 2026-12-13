# Grammatik-Training

Next.js 16 + React 19 + TypeScript. German grammar by level (A1 to B2): 57 topics with curated lessons (colour-coded tables and sentences,
sentence diagrams, timelines, decision charts, right/wrong comparisons), about 2,750 practice questions (at least 30 per topic; each round draws 10 at random), optional AI lessons and quizzes, weakness detection, spaced-repetition drill, dark mode.
Single user, no login: progress is stored in the browser (localStorage).

## Run
```bash
npm install
cp .env.example .env.local   # add ANTHROPIC_API_KEY to enable AI (optional)
npm run dev                  # http://localhost:3000
npm run typecheck
```

## Content
- `lib/data/a1.ts`, `a2.ts`, `b1.ts`, `b2.ts` and `ext-*.ts`: topics. Each has `rule` (also used to ground the AI), `lesson` blocks
  (`short`, `text`, `table`, `examples`, `slots`, `compare`, `timeline`, `flow`, `tip`, `warn`) and `questions` (`c(...)` choice, `t(...)` typed).
- `lib/data/legacy.ts`: first batch of questions, titles and rules.
- Verify all content against Duden or your course book. Every question has a "Report a mistake" button.

## How it works
- `app/api/generate/route.ts`: server-side Anthropic API calls; `lib/validate.ts` drops malformed AI output.
- `lib/store.ts`: mastery = accuracy over the last 20 answers per topic; Leitner boxes (due after 0/1/3/7/14/30 days).
- Weakest areas: at least 3 recent answers and under 85% accuracy.

## Colour markup
In any lesson string, `{akk:den Mann}` colours the words. Tags: nom, akk, dat, gen, verb, prep, conj, time, cause, manner, place, key.
`lib/data/enhance.ts` adds one-line summaries, extra visuals and markup to the first batch of topics.

## Practice pool
- Each topic has at least 30 questions. A round draws 10, preferring questions you have not seen or got wrong.
- Most pools are generated from word lists (`lib/data/gen/core.ts`: nouns with gender and plural, verbs with all forms) so the answers are correct by construction. Hand-written lists are in `lib/data/gen/lists.ts`; the generators are in `lib/data/gen/generators.ts`.
- Add words to the lists in `core.ts` to get more variation for free.
- Reported questions are hidden from practice, tests, drill and AI quizzes. They can be restored from the footer of the home page.

## Language: English and Bengali
- The EN | বাং switch is in the header. The choice is saved in the browser. No API key is needed for the language feature.
- Everything is built in: the interface (`lib/i18n.tsx`), the summary and one-line rule of every topic (`lib/data/bn.ts`), all key rules (`lib/bn/rules.ts`), the lesson texts (`lib/bn/lesson1.ts`, `lesson2.ts`, `extra.ts`) and the explanation under every quiz question (`lib/bn/explain.ts` patterns plus `explain-exact.ts`).
- German examples are never translated. A text without a Bengali version simply stays in English.
- AI lessons and AI quizzes (optional, need a key) are written in Bengali when Bengali is selected.

## Responsive
Tested at widths from 320 px to 1536 px in both languages (no horizontal scrolling), with touch targets of at least 44 px on touch devices, safe-area insets for notched phones, and a slim header in landscape.
# degrammar
