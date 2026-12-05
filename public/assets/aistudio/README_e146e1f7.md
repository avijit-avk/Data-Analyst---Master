# Data Analytics Masters — Self-Contained LMS

A 100% browser-local, self-contained Data Analyst Learning Management System built with React 19, TypeScript, Vite, and Tailwind CSS v4. All lessons, embedded multi-table datasets, interactive SQL sandbox, constrained Python & pandas simulator, assessments, portfolio builder, behavioral interview studio, and career readiness workflows run locally in the browser with **zero external links, zero backend servers, zero accounts, zero paid APIs, and automatic `localStorage` persistence**.

## Product goal

When a learner clicks **Start Course** for Excel, SQL, Python, Statistics, BI/Power BI, Case Studies, Interview Prep, or AI-assisted analytics, the app opens one complete, internally authored learning path for that skill. The learner sees lessons, explanations, worked examples, practice tasks, quizzes, embedded datasets, and completion state in one place — without searching the internet, choosing between external courses, or creating an account.

The app is honest about what can be learned in the browser: the SQL sandbox and Python simulator are constrained, local tools (not a production database or full CPython), and lesson completion alone does not imply job readiness.

## Curriculum & Modules (9 Ordered Modules, 46 Lessons)

Counts are computed from a single source-of-truth helper (`src/utils/progressEngine.ts`) so the dashboard, README, progress, and module views cannot drift.

| # | Module | Lessons | Est. hours | Focus |
|---|--------|---------:|-----------:|-------|
| 1 | Data Analytics Foundations & Business Thinking | 4 | 6 | KPI design, metric tables, data quality, answer-first communication |
| 2 | Microsoft Excel & Spreadsheet Modeling | 4 | 10 | XLOOKUP/INDEX-MATCH, SUMIFS/COUNTIFS, text/date cleaning, margin & break-even |
| 3 | SQL for Data Analysis | 4 | 14 | Filtering, JOINs, GROUP BY/HAVING, CTEs, window functions |
| 4 | Python for Data Analysis (pandas) | 8 | 14 | Data cleaning, pandas pipelines, merging, reproducible KPIs |
| 5 | Statistics & Experimentation for Analysts | 8 | 10 | Distributions, skew, CI, p-values, A/B testing, causal caution |
| 6 | Data Visualization & BI Storytelling (Power BI/DAX) | 4 | 10 | Chart selection, star schema, DAX filter context, dashboard layout |
| 7 | Applied Business Case Studies & Capstone Projects | 4 | 12 | Retail, Operations, Banking, HR end-to-end cases |
| 8 | Interview Preparation & Scenario-Based Mock Tests | 4 | 10 | SQL debugging, case sizing, root-cause trees, behavioral STAR |
| 9 | AI-Powered Data Analytics & Modern Workflows | 6 | 8 | Schema/grain-aware prompting, SQL/Excel/DAX review, guardrails |

**Totals:** 9 modules · 46 lessons · 7 labs · 10 quizzes (incl. capstone) · 4 embedded datasets · 10 open-ended tasks · 12 timed challenges.

Each skill path includes:
- Skill outcome statement
- Prerequisites
- Estimated time
- Ordered units and lessons
- Required practice tasks (recall, guided, unguided, error diagnosis, interpretation, timed, final case)
- One or more embedded datasets
- A checkpoint quiz
- A practical assessment
- An explicit completion definition
- A "what this does not cover" note where the browser-local simulation has limits
- A Start/Continue button that opens the first incomplete internal lesson

## Interactive Sandboxes & Practice Features

- **4 Embedded Multi-Table Datasets** (Operations, Retail Sales, Banking & Credit Cards, Human Resources) with schema inspection and CSV export.
- **In-Browser SQL Query Sandbox**: Supports `SELECT`, `JOIN`, `WHERE`, `GROUP BY`, `HAVING`, `CASE WHEN`, `WITH` CTEs, and window functions. See "SQL sandbox limitations" below.
- **Constrained Python & pandas Simulator**: Browser-local analytical subset supporting `pd.read_csv()`, boolean masks, `.str.lower/.strip()`, `.merge()`, `.groupby().agg()`, `.describe()`, `.value_counts()`, `np.mean/median/std/percentile`, and `print()`. Explicitly labeled as a constrained simulator rather than full CPython. See "Python simulator limitations" below.
- **Open-Ended Evaluation System**: Analytical & debugging tasks across modules with deterministic verification, a transparent 5-part weighted rubric (40/25/15/10/10), draft persistence, hints, and reference solutions.
- **Timed Live-Coding Practice**: Blank-editor SQL and Python timed drills (15, 30, or 45 minutes) across Beginner, Intermediate, and Interview tiers with live countdown, warnings, auto-submit on expiry, transparent score breakdown, and persisted attempt history.
- **Portfolio Artifact Builder**: Guided project workspace with templates, 10-point quality validation, 8-dimension self-review rubric, and local Markdown + plain-text case study exports.
- **Behavioral Interview Studio**: STAR/CAR prompts, optional 2-minute timer, random prompt mode, self-review rubric, and saved answer history without fabricated experience claims.
- **Career Readiness & Application Tracker**: Honest 1-page Resume Worksheet (`.txt` export), 15-item Application Readiness Checklist, local Job-Description Gap Analyzer mapped to internal skill paths, and CRUD Application Tracker with CSV export.

## Hash Routes

All routes are hash-based and work with direct navigation and browser refresh (static GitHub Pages-friendly).

- `#/dashboard` — Overview, weekly target, four-way progress (knowledge/practice/portfolio/job readiness), next best action, recent activity
- `#/modules` & `#/module/:moduleId` — Sequential modules & open-ended evaluations
- `#/lesson/:lessonId` — Self-contained lesson with inline simulator exercises, prev/next navigation, notes, and copy buttons
- `#/skill/:skillId` — Skill-path landing page; **Start/Continue opens the first incomplete internal lesson**
- `#/skill/:skillId/assessment` — Per-skill-path assessment summary with weak topics and recommended next steps
- `#/activity` — Recent local activity timeline (exportable JSON)
- `#/lab` & `#/lab/:labId` — Embedded datasets, SQL & Python sandboxes, guided challenges
- `#/timed-practice` & `#/timed-practice/:challengeId` — Blank-editor timed SQL/Python drills
- `#/portfolio` & `#/portfolio/:projectId` — Portfolio artifact workflow & Markdown/text exports
- `#/behavioral-prep` — Shortcut to the Behavioral STAR Studio (Module 8)
- `#/career-readiness` — Resume worksheet, readiness checklist, JD gap analyzer, application tracker
- `#/quiz` & `#/quiz/:quizId` — Module quizzes + cumulative capstone assessment
- `#/progress` — Unified local mastery record

## Local Persistence

State is persisted under `localStorage` key `data_analytics_masters_lms_v4`, with automatic migration from `data_analytics_masters_lms_v3` (and `v2`) so existing learner progress survives an upgrade. A tested migration path preserves completed lessons, notes, exercise answers, exercise status/feedback, lab notes, quiz results, open-ended submissions, timed attempts, portfolio projects, behavioral answers, resume worksheet, career checklist, JD analyses, applications, and settings.

- **Backup**: Download a JSON snapshot of all learner work from Settings.
- **Import**: Upload a JSON backup; invalid files produce a clear error and do not replace state.
- **Reset**: Reset progress only (keeps settings) or reset all data.
- No secrets or API keys are stored in `localStorage`. Learner data never leaves the browser unless you manually export it.

## SQL Sandbox Limitations

The in-browser SQL sandbox is a custom deterministic parser/evaluator, **not** a production database engine.

Supported subset: `SELECT`, `FROM`, `INNER`/`LEFT` `JOIN`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`, `LIMIT`, `CASE WHEN`, `WITH` CTEs, window functions (`ROW_NUMBER`, `RANK`, `DENSE_RANK`, `SUM`/`AVG`/`COUNT`/`MIN`/`MAX` OVER), `COALESCE`, `NULLIF`, `LOWER`/`UPPER`/`TRIM`, `ROUND`, `CAST`, `IS NULL`, `IN`, `BETWEEN`, `LIKE`, arithmetic.

Not supported: DDL (`CREATE`/`ALTER`/`DROP`), transactions, stored procedures, user management, live server connections, subqueries in `SELECT`, most aggregate nesting beyond the listed functions, and vendor-specific extensions.

Unsupported or invalid syntax produces a readable error message rather than a blank or crashed screen. A visible supported-SQL-subset reference and a "verify your result" checklist are provided.

## Python Simulator Limitations

Python code runs in a **constrained browser-local Python & pandas simulator**, not CPython.

Supported: `pd.read_csv()` (embedded datasets only), boolean masks, `.str.lower/.strip/.upper/title`, `.merge()` (inner/left), `.groupby().agg()` / `.agg({...})`, `.describe()`, `.value_counts()`, `np.mean/median/std/sum/min/max/percentile`, `print()`, `.copy()`, `.dropna()`, `.drop_duplicates()`, `.sort_values()`, `.head()`, `len()`, `round()`, basic arithmetic, and list/dict literals.

Not supported: custom `def` functions or classes, `for`/`while` loops, multi-line expression chaining, `matplotlib`/`seaborn`/`scikit-learn`, external network or file I/O, and arbitrary Python execution.

Every simulated task includes a "real pandas equivalent" code block where useful. The simulator boundary is disclosed on every Python lesson and lab.

## Free & Self-Contained Constraints (Mandatory)

- No paid APIs
- No mandatory AI API key (no external AI provider is called in the core path; AI content is instructional and simulated)
- No subscriptions
- No authentication
- No backend server
- No paid database
- No paid hosting
- No mandatory external links or external course resources (external links may be omitted entirely from the core product)
- No remote image dependency for core functionality
- No analytics tracker that sends learner data externally
- No network request required for lessons, datasets, grading, progress, or exports after the static site is loaded
- All learner work remains in the browser unless the learner manually exports it

## Development & Build

```bash
npm install            # Install dependencies (required before lint/build)
npm run dev            # Starts Vite dev server on port 3000
npm run lint           # TypeScript type-check (tsc --noEmit)
npm run build          # Production build to dist/
npm run preview        # Preview the production build locally
```

A clean checkout cannot run TypeScript validation until dependencies are installed (`npm install`). CI runs `npm install`, then `npm run lint`, then `npm run build`.

## GitHub Pages Deployment

The site is configured for static GitHub Pages deployment with base path `/Data-Analyst---Master/`. The deploy workflow (`npm install --legacy-peer-deps --no-audit --no-fund`, then `npm run build` with `VITE_BASE_PATH: /Data-Analyst---Master/`) builds to `dist/` and publishes via `actions/deploy-pages`. Hash-based routing means direct hash URLs (e.g. `#/skill/skill-sql`) work after refresh on GitHub Pages.

## Testing & Quality

- `npm run lint` — TypeScript type-check (must pass)
- `npm run build` — Production static build (must pass)
- Progress and migration logic are pure, unit-testable functions in `src/utils/progressEngine.ts`
- `localStorage` migration (v2 → v3 → v4), backup import sanitization, and reset behavior are exercised through the Settings backup/import UI

## Content Authoring Pattern

All content is data-driven and separated from view components:

- `src/data/lmsCurriculum.ts` — Modules and lessons (`LmsModule`, `LmsLesson`)
- `src/data/lmsLabs.ts` — Practice labs and exercises (`LmsLab`, `LabExercise`)
- `src/data/lmsQuizzes.ts` — Module quizzes (`LmsQuiz`)
- `src/data/openEndedTasks.ts` — Open-ended analytical tasks with rubrics (`OpenEndedTask`)
- `src/data/embeddedDatasets.ts` — Embedded multi-table datasets (`EmbeddedDataset`)
- `src/data/timedChallenges.ts` — Timed SQL/Python challenges (`TimedChallenge`)
- `src/data/skillPaths.ts` — Skill-path definitions connecting lessons, labs, quizzes, assessments, datasets, practice plans, and completion rules (`SkillPath`)
- `src/data/portfolioAndCareerData.ts` — Portfolio templates, rubrics, behavioral questions, JD skill rules
- `src/data/pythonAndStatsLessons.ts` — Python and statistics lessons
- `src/data/aiAnalyticsLessons.ts` — AI-assisted analytics lessons
- `src/types/academy.ts` — Shared TypeScript interfaces
- `src/types/progress.ts` — Progress, mastery, and activity types
- `src/utils/progressEngine.ts` — Source-of-truth counts, progress, mastery labels, next action, weak topics, recent activity
- `src/utils/hashRouter.ts` — Hash route parsing, route builders, navigation
- `src/hooks/useLocalStorageState.ts` — Browser-local state, migration, backup/import/reset

To add a new lesson, lab, quiz, dataset, or skill path: define it in the corresponding `src/data/*.ts` file with a stable `id`, then reference that `id` from the skill path in `src/data/skillPaths.ts`. Views render generically from the data; no page markup needs to be duplicated.

## Honesty Statement

This is a free, self-contained Data Analyst learning and job-readiness system. It provides coherent, rigorous, practical preparation and portfolio evidence. It does **not** replace real workplace experience, does not guarantee a job, and does not claim simulated tools are equivalent to full Excel, Power BI, Python, or a production SQL database.
