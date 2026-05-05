# AI Powered Engineer — Zero to Production-Ready AI Web Apps

A gamified, self-paced 60-day learning roadmap to become an AI-powered web engineer. Built with vanilla HTML/CSS/JS — no build tools required. Open `index.html` in your browser to start learning.

![Progress](https://img.shields.io/badge/progress-0%2F60-orange) ![Tests](https://img.shields.io/badge/tests-12%20sets-blue) ![License-MIT](https://img.shields.io/badge/license-MIT-green)

Live art https://touhidsiddiqueeraj-bit.github.io/Roadmap-to-AI-Powered-Engineer/

## What This App Teaches

Build production-ready AI-powered web applications from scratch. Learn the full stack:

- **JavaScript & TypeScript** — Fundamentals through advanced patterns
- **React & Next.js** — Modern UI architecture with App Router
- **Vercel AI SDK** — Streaming, function calling, structured output
- **PostgreSQL & Prisma** — Type-safe database operations
- **Generative UI** — AI renders React components dynamically
- **Authentication & Security** — Auth.js, rate limiting, API protection
- **Deployment** — Vercel, environment variables, monitoring

## Features

| Feature | Description |
|---------|------------|
| **60-Day Curriculum** | Structured learning path from fundamentals to deployment |
| **Progress Tracking** | Track completed days, XP points, streak, and level |
| **Interactive Checklists** | Mark sub-tasks complete, earn bonus XP |
| **Practice Tests** | 12 test sets, 240 questions with detailed explanations |
| **Reference Notes** | Quick reference tables for all major topics |
| **Video Embeds** | Click YouTube links to expand and watch inline |
| **Dark/Light Mode** | Toggle between themes |
| **Activity Heatmap** | Visual progress grid for all 60 days |

## The 60-Day Roadmap

| Phase | Days | Topics |
|-------|------|--------|
| **1. Core Logic & Types** | 1-15 | JavaScript fundamentals, arrays, objects, functions, Promises, async/await, ES Modules, TypeScript types & interfaces, generics, strict mode |
| **2. UI Architecture** | 16-30 | React JSX, useState, useEffect, custom hooks, useReducer, Context, performance, Next.js App Router, Server/Client Components, Route Handlers, Server Actions, Tailwind CSS |
| **3. AI Plumbing & DBs** | 31-45 | OpenAI/Anthropic APIs, prompt engineering, Vercel AI SDK (generateText, streamText, useChat), function calling, JSON mode, Zod validation, PostgreSQL, Prisma ORM, chat persistence |
| **4. Generative UI & Production** | 46-54 | Generative UI (RSC + AI), streamUI, interactive components, Auth.js, credentials, rate limiting, token budgets, deployment |
| **5. Review Sprint** | 55-58 | Review all phases, practice quizzes, debug AI-generated code, find hallucinations |
| **6. Final Exam** | 59-60 | Build full RAG chat app with auth, persistence, deployment |

### Phase Details

**Phase 1: Core Logic & Types (Days 1-15)**
- Variables, arrays, objects
- Map, filter, reduce
- Destructuring, spread operator
- Closures, callbacks
- Promises, async/await
- Event loop
- Error handling
- ES Modules vs CommonJS
- TypeScript: types, interfaces, generics
- Strict mode, utility types

**Phase 2: UI Architecture (Days 16-30)**
- React: JSX, components, props
- useState, useEffect
- Custom hooks
- Context, useReducer
- Performance optimization
- Next.js App Router
- Server vs Client Components
- Data fetching patterns
- Server Actions
- Tailwind CSS

**Phase 3: AI Plumbing & DBs (Days 31-45)**
- OpenAI/Anthropic APIs
- Prompt engineering
- Vercel AI SDK
- Streaming responses
- Function calling
- Structured output (JSON, Zod)
- PostgreSQL fundamentals
- Prisma ORM
- Chat persistence

**Phase 4: Generative UI & Production (Days 46-54)**
- Generative UI concepts
- RSC + AI integration
- Dynamic components
- Authentication (Auth.js)
- Rate limiting
- Token budgets
- Deployment

## How to Use (For Learners)

1. **Open the app** — Double-click `index.html` to open in your browser
2. **Start learning** — Click "Continue" on the Dashboard or select a day from the Study tab
3. **Complete tasks** — Watch videos, complete checklist items, take notes
4. **Earn XP** — Complete days (+50 XP), sub-tasks (+2 XP), quizzes (10 XP per question + bonuses)
5. **Track progress** — Monitor your streak, level, and phase completion
6. **Take tests** — Use the Tests tab to verify your understanding

### Keyboard Shortcuts

- **1-4** — Select answer option in quiz (when quiz is active)
- **Enter** — Submit answers in forms

### Data Storage

All progress is saved to your browser's localStorage:
- Completed days
- XP and level
- Streak dates
- Sub-task checkboxes
- Quiz scores

**Note**: Clearing browser data will reset all progress. Use browser sync or export your data if needed.

---

## How to Customize (For Developers)

This app is a single HTML file. All data is defined in JavaScript arrays in the `<script>` section.

### Adding Custom Questions

Find the `ALL_TESTS` array (around line 437 in the source). Each test set follows this structure:

```javascript
{title:"Set Name: Topic", questions: [
  {q:"Question text?", opts:["Option 0","Option 1","Option 2","Option 3"], ans: 1, exp:"Explanation of why answer 1 is correct"},
  // More questions...
]}
```

**Adding to an existing set:**

Find the set you want to modify and add a question object:

```javascript
{title:"Set 1: JavaScript Fundamentals", questions: [
  // ... existing questions ...
  {q:"What does Array.isArray([]) return?", opts:["false","true","undefined","[]"], ans: 1, exp:"Array.isArray() reliably checks if value is an array."}
]}
```

**Creating a new test set:**

Add a new object to `ALL_TESTS`:

```javascript
{title:"Set 13: Custom Topic", questions: [
  {q:"Your question here?", opts:["A","B","C","D"], ans: 0, exp:"Explanation of correct answer"},
  {q:"Another question?", opts:["Wrong","Correct","Wrong","Wrong"], ans: 1, exp:"Explanation"},
  // Add more questions (minimum recommended: 10-20 per set)
]}
```

Each question requires:
- `q` — Question text (string)
- `opts` — Array of 4 answer strings
- `ans` — Correct answer index (0, 1, 2, or 3)
- `exp` — Explanation shown after answering

### Adding Custom Study Days

Find the `DAYS` array (around line 374). Each day follows this structure:

```javascript
{day: 1, topic: "Topic Title", links:[{label:"Resource Label", url:"https://example.com"}], 
 checklist:["Task 1","Task 2","Task 3"], note:"Key takeaway", practice:"Practice tips"}
```

**Adding a new study day:**

```javascript
{day: 61, topic: "New Advanced Topic", 
 links:[{label:"Documentation", url:"https://docs.example.com"}], 
 checklist:["Read the documentation","Build a small example","Add error handling","Deploy to production"],
 note:"The key insight from this day", 
 practice:"Related practice exercises"}
```

**Reordering or modifying existing days:**

Simply edit the objects in the `DAYS` array. The `day` property should match the array index + 1.

### Adding Notes

Find the `NOTES_REF` array (around line 704). Each section follows this structure:

```javascript
{title:"Section Title", items: [["Term", "Definition"], ["Term", "Definition"]]}
```

**Adding a new notes section:**

```javascript
{title:"New Topic", items: [
  ["Term 1", "Definition 1"],
  ["Term 2", "Definition 2"]
]}
```

**Adding items to existing sections:**

```javascript
{title:"JavaScript Fundamentals", items: [
  // Existing items...
  ["New Term", "New Definition"]
]}
```

### Modifying XP or Levels

- **XP per day completion**: Line 341 — Change `50` to your preferred value
- **XP per sub-task**: Line 350 — Change `2` to your preferred value
- **XP per quiz question**: Line 959 — Change `10` to your preferred value
- **Level threshold**: Line 754 — Change `500` to your preferred XP per level

### Adding New Features or Customizing Styles

Since everything is in one file, you can:

1. **Add new CSS** — Insert rules in the `<style>` section (around line 9)
2. **Add new functions** — Insert JavaScript in the `<script>` section
3. **Add new UI tabs** — Add HTML in the `<body>` section with corresponding JavaScript handlers

### Data Structure Reference

| Array | Line | Purpose |
|-------|------|---------|
| `PHASES` | 365 | Phase definitions (name, color, day range) |
| `DAYS` | 374 | Study day content (topics, videos, checklists) |
| `ALL_TESTS` | 437 | Quiz questions organized by topic |
| `NOTES_REF` | 704 | Reference notes organized by topic |

---

## Tech Stack Reference

### Languages & Tools

| Category | Technologies |
|----------|--------------|
| **Frontend** | HTML5, CSS3, JavaScript (ES6+), React |
| **Backend** | Node.js, Next.js (App Router) |
| **AI** | OpenAI API, Anthropic API, Vercel AI SDK |
| **Database** | PostgreSQL, Prisma ORM |
| **Authentication** | Auth.js (NextAuth.js) |
| **Deployment** | Vercel |

### Key Concepts Covered

- **JavaScript Patterns** — Closures, callbacks, Promises, async/await, ES Modules
- **TypeScript** — Types, interfaces, generics, strict mode, utility types, Zod
- **React** — Hooks (useState, useEffect, useRef, useReducer, useMemo, useCallback), Context, performance
- **Next.js** — Server Components, Client Components, Server Actions, Route Handlers, Middleware
- **AI Integration** — Streaming, function calling, structured output, tool use loops
- **Databases** — SQL basics, Prisma migrations, relations, query optimization
- **Security** — API key protection, rate limiting, input validation, CSRF protection
- **Performance** — Code splitting, lazy loading, Edge Functions, ISR

---

## Troubleshooting

### Progress Not Saving

- **Cause**: Private/Incognito mode or cleared browser data
- **Fix**: Open in normal browsing mode. Progress is stored in localStorage.

### Videos Not Loading

- **Cause**: YouTube blocked or slow connection
- **Fix**: Click the video link to open in a new tab, or check your internet connection.

### Quiz Answers Not Registering

- **Cause**: Clicked outside the active question
- **Fix**: Click directly on the answer option, or use keyboard shortcuts (1-4).

### localStorage Errors in Console

- **Cause**: Storage quota exceeded or private browsing
- **Fix**: Clear some old data or try a different browser.

### Questions or Answers Wrong

- **Fix**: Edit the `ALL_TESTS` array to correct questions, answers, or explanations. See the "Adding Custom Questions" section above.

---

## Credits

- **Curriculum** — Designed for aspiring AI-powered engineers
- **Video Links** — Point to popular educational content on YouTube
- **Inspiration** — Built on the principle that AI can write code, but engineers must validate, debug, and architect

## License

MIT License — Feel free to use, modify, and share.

---

## File Structure

```
ai-engineer/
├── index.html    # Main application (open in browser)
└── README.md    # This file
```

## Recommended Learning Path

1. **Days 1-15** — Master JavaScript and TypeScript fundamentals
2. **Days 16-30** — Build React and Next.js skills
3. **Days 31-45** — Learn AI SDK integration and databases
4. **Days 46-54** — Explore generative UI and production deployment
5. **Days 55-58** — Review and consolidate
6. **Days 59-60** — Build and deploy your capstone project

> **Tip**: Don't rush. Complete at least one day per day to build the habit. The 50 XP per day adds up, and the streak motivates consistency.
