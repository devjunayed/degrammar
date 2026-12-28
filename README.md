# Degrammar

A German grammar practice web app for levels A1 to B2, with visual lessons, quizzes and spaced repetition, in English and Bengali.

**Live demo:** https://degrammar.vercel.app
**Repository:** https://github.com/devjunayed/degrammar

## Problems It Solves

- Grammar rules such as cases and word order are hard to learn from text alone, so lessons use colour-coded tables and diagrams.
- Learners often don't know what to revise, so the app finds weak topics and schedules reviews.
- Bengali speakers can study with explanations in their own language.

## Features

- 57 topics from A1 to B2
- About 2,750 practice questions, 10 per round
- Lessons with tables, sentence diagrams, timelines and decision charts
- Weak-area detection and spaced-repetition drill
- English and Bengali interface
- Optional AI-generated lessons and quizzes
- "Report a mistake" button on every question
- Dark mode and responsive layout
- No login: progress is saved in the browser

## Tech Stack

| Technology | Why |
|---|---|
| Next.js 16 | Pages and server API routes in one project, so the API key stays on the server |
| React 19 | Reusable components for lessons and quizzes |
| TypeScript | Catches mistakes in a large set of lesson data |
| localStorage | Saves progress without a database or accounts |
| Anthropic API | Generates extra lessons and quizzes (optional) |

## Dependencies

- **Runtime:** next, react, react-dom
- **Development:** typescript, @types/node, @types/react, @types/react-dom

## Run Locally

Requires Node.js 20.9 or newer.

```bash
git clone https://github.com/devjunayed/degrammar.git
cd degrammar
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

To enable the AI features, add `ANTHROPIC_API_KEY` to `.env.local`. `ANTHROPIC_MODEL` is optional. Everything else works without a key.

## Challenges I Faced

**Unreliable AI output**
- Problem: a model can return broken or wrongly shaped JSON.
- Solution: responses are parsed and validated, and invalid questions are dropped.

**Keeping a large question pool correct**
- Problem: writing thousands of questions by hand invites errors.
- Solution: most are generated from word lists containing genders, plurals and verb forms.

**Damaged or outdated saved progress**
- Problem: data in localStorage may come from an older version or be corrupted.
- Solution: it is checked when loaded, and only correctly shaped entries are kept.

## Links

- [German dictionary (Duden)](https://www.duden.de) for checking content
