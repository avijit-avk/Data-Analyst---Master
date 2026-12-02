import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileCheck2,
  FlaskConical,
  HelpCircle,
  Lightbulb,
  NotebookPen,
  Play,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { EMBEDDED_DATASETS } from '../data/embeddedDatasets';
import {
  getLessonById,
  getLessonsForModule,
  getModuleById,
  LMS_MODULES,
} from '../data/lmsCurriculum';
import { LmsLocalState } from '../types/academy';
import {
  PYTHON_SIMULATOR_SCOPE,
  PythonSimulationResponse,
  simulatePythonCode,
} from '../utils/pythonSimulatorEngine';

interface LessonViewProps {
  lessonId: string;
  state: LmsLocalState;
  onToggleLessonComplete: (lessonId: string) => void;
  onUpdateLessonNote: (lessonId: string, note: string) => void;
}

export function LessonView({
  lessonId,
  state,
  onToggleLessonComplete,
  onUpdateLessonNote,
}: LessonViewProps) {
  const lesson = getLessonById(lessonId);
  const [showExerciseHint, setShowExerciseHint] = useState(false);
  const [showExerciseSolution, setShowExerciseSolution] = useState(false);
  const [simCode, setSimCode] = useState('');
  const [simResult, setSimResult] = useState<PythonSimulationResponse | null>(null);
  const [copiedSyntaxIdx, setCopiedSyntaxIdx] = useState<number | null>(null);
  const [copiedBluf, setCopiedBluf] = useState(false);
  const [checkedPrivacyItems, setCheckedPrivacyItems] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setShowExerciseHint(false);
    setShowExerciseSolution(false);
    setSimCode(lesson?.guidedExercise?.starterCode ?? '');
    setSimResult(null);
    setCopiedSyntaxIdx(null);
    setCopiedBluf(false);
    setCheckedPrivacyItems({});
  }, [lessonId]);

  if (!lesson) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center space-y-4">
        <h1 className="font-display text-xl font-semibold text-slate-900">Lesson Not Found</h1>
        <a
          href="#/modules"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Browse Modules</span>
        </a>
      </div>
    );
  }

  const orderedModules = [...LMS_MODULES].sort((a, b) => a.order - b.order);
  const orderedLessons = orderedModules.flatMap((m) => getLessonsForModule(m.id));
  const mod = getModuleById(lesson.moduleId);
  const moduleLessons = getLessonsForModule(lesson.moduleId);
  const moduleIndex = mod ? orderedModules.findIndex((m) => m.id === mod.id) : -1;
  const prevModule = moduleIndex > 0 ? orderedModules[moduleIndex - 1] : undefined;
  const nextModule =
    moduleIndex >= 0 && moduleIndex < orderedModules.length - 1
      ? orderedModules[moduleIndex + 1]
      : undefined;

  const globalIndex = orderedLessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = globalIndex > 0 ? orderedLessons[globalIndex - 1] : undefined;
  const prevLessonMod = prevLesson ? getModuleById(prevLesson.moduleId) : undefined;
  const nextLesson =
    globalIndex >= 0 && globalIndex < orderedLessons.length - 1
      ? orderedLessons[globalIndex + 1]
      : undefined;
  const isLastLessonOfModule =
    moduleLessons.length > 0 && moduleLessons[moduleLessons.length - 1].id === lesson.id;
  const doneInModuleCount = moduleLessons.filter((l) =>
    state.completedLessonIds.includes(l.id)
  ).length;

  const isCompleted = state.completedLessonIds.includes(lesson.id);
  const noteValue = state.lessonNotes[lesson.id] ?? '';

  const handleRunLessonSimulator = () => {
    const tables = EMBEDDED_DATASETS.flatMap((d) => d.tables);
    setSimResult(simulatePythonCode(simCode, tables));
  };

  const handleCopySyntax = async (idx: number, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedSyntaxIdx(idx);
    window.setTimeout(() => {
      setCopiedSyntaxIdx((curr) => (curr === idx ? null : curr));
    }, 1800);
  };

  const handleCopyBluf = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedBluf(true);
    window.setTimeout(() => {
      setCopiedBluf(false);
    }, 1800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Lesson & Module Flow Stepper */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 bg-white border border-slate-200 rounded-xl p-4 space-y-4">
          {mod && (
            <div className="space-y-1.5 pb-3 border-b border-slate-100">
              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-blue-600 tabular-nums">
                <span>
                  Step {mod.order} of {orderedModules.length}
                </span>
                {mod.order === 1 && (
                  <span className="text-emerald-700 font-medium normal-case">
                    No Prerequisites
                  </span>
                )}
              </div>
              <p className="font-display text-sm font-semibold text-slate-900 leading-snug">
                {mod.title}
              </p>
              <a
                href={`#/module/${mod.id}`}
                className="text-xs font-medium text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 pt-0.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Module {mod.order} Overview</span>
              </a>
            </div>
          )}

          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <span>1. Lessons</span>
              <span className="tabular-nums">
                {doneInModuleCount}/{moduleLessons.length} done
              </span>
            </div>
            <ol className="space-y-1">
              {moduleLessons.map((item) => {
                const active = item.id === lesson.id;
                const done = state.completedLessonIds.includes(item.id);
                return (
                  <li key={item.id}>
                    <a
                      href={`#/lesson/${item.id}`}
                      className={`flex items-start gap-2.5 px-2.5 py-2 rounded-lg text-xs transition-colors ${
                        active
                          ? 'bg-slate-900 text-white font-medium'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <span className="tabular-nums shrink-0 mt-0.5">
                        {done ? '✓' : `${item.order}.`}
                      </span>
                      <span className="leading-snug">{item.title}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </div>

          {mod && (
            <div className="pt-3 border-t border-slate-100 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                2–3. Practice &amp; Check
              </p>
              <a
                href={`#/lab/${mod.labId}`}
                className="w-full inline-flex items-center justify-between px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <span className="inline-flex items-center gap-1.5">
                  <FlaskConical className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                  <span>2. Practice Lab</span>
                </span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={`#/quiz/${mod.quizId}`}
                className="w-full inline-flex items-center justify-between px-3 py-2 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>3. Module {mod.order} Quiz</span>
                </span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px] font-medium">
                {prevModule ? (
                  <a
                    href={`#/module/${prevModule.id}`}
                    className="text-slate-500 hover:text-slate-900"
                  >
                    ← Mod {prevModule.order}
                  </a>
                ) : (
                  <a href="#/modules" className="text-slate-500 hover:text-slate-900">
                    All {orderedModules.length} Modules
                  </a>
                )}

                {nextModule ? (
                  <a
                    href={`#/module/${nextModule.id}`}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    Up Next: Mod {nextModule.order} →
                  </a>
                ) : (
                  <a
                    href="#/quiz/quiz-capstone"
                    className="text-emerald-700 hover:text-emerald-800"
                  >
                    Capstone Exam →
                  </a>
                )}
              </div>
            </div>
          )}
        </aside>

        {/* Main Lesson Content */}
        <article className="lg:col-span-9 space-y-8">
          {/* Header */}
          <header className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                <a href="#/dashboard" className="hover:text-slate-900">
                  Dashboard
                </a>
                <span>/</span>
                {mod && (
                  <>
                    <a href={`#/module/${mod.id}`} className="hover:text-slate-900">
                      Module {mod.order}
                    </a>
                    <span>/</span>
                  </>
                )}
                <span className="text-slate-900 font-medium">Lesson {lesson.order}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {lesson.durationMinutes} min read
                </span>
              </div>

              <button
                type="button"
                onClick={() => onToggleLessonComplete(lesson.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                    : 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>{isCompleted ? 'Completed' : 'Mark Lesson Complete'}</span>
              </button>
            </div>

            <div className="space-y-2.5">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                {lesson.title}
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">{lesson.summary}</p>
              {lesson.learningObjective && (
                <p className="text-xs sm:text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
                  <span className="font-semibold text-blue-700">Learning Objective: </span>
                  {lesson.learningObjective}
                </p>
              )}
              {lesson.whyItMatters && (
                <p className="text-xs sm:text-sm text-slate-700 bg-blue-50/60 border border-blue-200 rounded-lg px-3.5 py-2.5">
                  <span className="font-semibold text-blue-900">Why It Matters for Data Analysts: </span>
                  {lesson.whyItMatters}
                </p>
              )}
            </div>
          </header>

          {/* 1. Core Concepts */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              1. Core Concepts
            </h2>
            <div className="space-y-5">
              {lesson.coreConcepts.map((concept, idx) => (
                <div key={idx} className="space-y-2 pb-5 border-b border-slate-100 last:border-b-0 last:pb-0">
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    {concept.heading}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {concept.explanation}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
                    <span className="font-semibold text-blue-700">Key Takeaway: </span>
                    {concept.keyTakeaway}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Practical Analyst Workflow */}
          {lesson.practicalWorkflow && lesson.practicalWorkflow.length > 0 && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Practical Analyst Workflow
              </h2>
              <ol className="space-y-2 text-sm text-slate-700">
                {lesson.practicalWorkflow.map((step, idx) => (
                  <li
                    key={idx}
                    className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 leading-relaxed"
                  >
                    {step}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* 2. Syntax / Formula / Query / Prompt Reference */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              2. Syntax, Prompt &amp; Formula Reference
            </h2>
            <div className="space-y-4">
              {lesson.syntaxReference.map((item, idx) => {
                const isCopied = copiedSyntaxIdx === idx;
                return (
                  <div key={idx} className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                      <button
                        type="button"
                        onClick={() => handleCopySyntax(idx, item.syntax)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-md border transition-colors cursor-pointer ${
                          isCopied
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3 h-3" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="font-mono text-xs sm:text-sm bg-slate-900 text-slate-100 rounded-lg p-3.5 overflow-x-auto leading-relaxed whitespace-pre-wrap break-words">
                      <code>{item.syntax}</code>
                    </pre>
                    <p className="text-xs sm:text-sm text-slate-600">{item.usage}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Optional Before / After Prompt & Code Comparisons */}
          {lesson.beforeAfterExamples && lesson.beforeAfterExamples.length > 0 && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Before &amp; After Prompt / Workflow Comparison
              </h2>
              <div className="space-y-6">
                {lesson.beforeAfterExamples.map((ex, idx) => (
                  <div key={idx} className="space-y-3">
                    <p className="text-sm font-semibold text-slate-800">{ex.label}</p>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div className="border border-amber-200 bg-amber-50/50 rounded-xl p-4 space-y-2.5 min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">
                          {ex.weakTitle}
                        </p>
                        <pre className="font-mono text-xs bg-white border border-amber-200 text-slate-800 rounded-lg p-3 overflow-x-auto whitespace-pre-wrap break-words leading-relaxed">
                          <code>{ex.weakContent}</code>
                        </pre>
                        <p className="text-xs text-amber-950 leading-relaxed">
                          <span className="font-semibold">Why it fails: </span>
                          {ex.weakIssue}
                        </p>
                      </div>

                      <div className="border border-emerald-200 bg-emerald-50/50 rounded-xl p-4 space-y-2.5 min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                          {ex.strongTitle}
                        </p>
                        <pre className="font-mono text-xs bg-slate-900 text-slate-100 rounded-lg p-3 overflow-x-auto whitespace-pre-wrap break-words leading-relaxed">
                          <code>{ex.strongContent}</code>
                        </pre>
                        <p className="text-xs text-emerald-950 leading-relaxed">
                          <span className="font-semibold">Why it works: </span>
                          {ex.strongWhyItWorks}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* SQL AI Audit Examples (10 Real Failure Modes & Fixes) */}
          {lesson.sqlAuditExamples && lesson.sqlAuditExamples.length > 0 && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="space-y-1">
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  SQL AI Audit Cases ({lesson.sqlAuditExamples.length} Real Failure Modes &amp; Fixes)
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Every case documents dataset grain, keys, exclusions, metric formula, tie-out expectation, why the AI query fails (even when syntactically valid), and how to verify the fix.
                </p>
              </div>
              <div className="space-y-6">
                {lesson.sqlAuditExamples.map((ex, idx) => (
                  <article
                    key={idx}
                    className="border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3.5 min-w-0"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-slate-900">
                        {ex.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                          {ex.failureCategory}
                        </span>
                        {ex.isSyntacticallyValidBug && (
                          <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                            Runs Cleanly · Analytically Wrong
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs bg-slate-50 border border-slate-200 rounded-lg p-3">
                      <p className="text-slate-700"><span className="font-semibold text-slate-900">Grain: </span>{ex.tableGrain}</p>
                      <p className="text-slate-700"><span className="font-semibold text-slate-900">PK / FK: </span>{ex.primaryKey} · {ex.foreignKey}</p>
                      <p className="text-slate-700"><span className="font-semibold text-slate-900">Required Filters: </span>{ex.requiredFilters}</p>
                      <p className="text-slate-700"><span className="font-semibold text-slate-900">Excluded: </span>{ex.excludedStatuses}</p>
                      <p className="text-slate-700"><span className="font-semibold text-slate-900">Metric Formula: </span>{ex.metricFormula}</p>
                      <p className="text-slate-700"><span className="font-semibold text-slate-900">Expected Tie-Out: </span>{ex.expectedTieOut}</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div className="border border-amber-200 bg-amber-50/40 rounded-xl p-3.5 space-y-2 min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">
                          Buggy AI-Generated SQL
                        </p>
                        <pre className="font-mono text-xs bg-white border border-amber-200 text-slate-800 rounded-lg p-3 overflow-x-auto whitespace-pre-wrap break-words leading-relaxed">
                          <code>{ex.aiGeneratedQuery}</code>
                        </pre>
                        <p className="text-xs text-amber-950 leading-relaxed">
                          <span className="font-semibold">Why it fails: </span>
                          {ex.whyWrong}
                        </p>
                      </div>

                      <div className="border border-emerald-200 bg-emerald-50/40 rounded-xl p-3.5 space-y-2 min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                          Corrected &amp; Audited SQL
                        </p>
                        <pre className="font-mono text-xs bg-slate-900 text-slate-100 rounded-lg p-3 overflow-x-auto whitespace-pre-wrap break-words leading-relaxed">
                          <code>{ex.correctedQuery}</code>
                        </pre>
                        <p className="text-xs text-emerald-950 leading-relaxed">
                          <span className="font-semibold">How to verify: </span>
                          {ex.howToVerify}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                      <span className="font-semibold text-slate-900">Business Impact: </span>
                      {ex.businessImpact}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Excel & Power Query Audit Examples */}
          {lesson.excelFormulaExamples && lesson.excelFormulaExamples.length > 0 && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Excel &amp; Power Query AI Audit Cases
              </h2>
              <div className="space-y-5">
                {lesson.excelFormulaExamples.map((ex, idx) => (
                  <article
                    key={idx}
                    className="border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3 min-w-0"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-slate-900">
                        {ex.title}
                      </h3>
                      <span className="text-[11px] font-medium text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded">
                        {ex.conceptsCovered}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div className="border border-amber-200 bg-amber-50/40 rounded-xl p-3.5 space-y-2 min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">
                          Brittle AI Formula / Step
                        </p>
                        <pre className="font-mono text-xs bg-white border border-amber-200 text-slate-800 rounded-lg p-3 overflow-x-auto whitespace-pre-wrap break-words">
                          <code>{ex.buggyFormula}</code>
                        </pre>
                        <p className="text-xs text-amber-950 leading-relaxed">
                          <span className="font-semibold">Why it breaks: </span>
                          {ex.whyItFails}
                        </p>
                      </div>

                      <div className="border border-emerald-200 bg-emerald-50/40 rounded-xl p-3.5 space-y-2 min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                          Production-Safe Fix
                        </p>
                        <pre className="font-mono text-xs bg-slate-900 text-slate-100 rounded-lg p-3 overflow-x-auto whitespace-pre-wrap break-words">
                          <code>{ex.correctedFormula}</code>
                        </pre>
                        <p className="text-xs text-emerald-950 leading-relaxed">
                          <span className="font-semibold">Sample Row: </span>
                          {ex.exampleRow} → <span className="font-semibold">{ex.expectedOutput}</span>
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                      <span className="font-semibold text-slate-900">Edge Case Guardrail: </span>
                      {ex.edgeCase}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* NULL vs Zero Semantics Guide */}
          {lesson.nullSemanticsGuide && lesson.nullSemanticsGuide.length > 0 && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
              <div className="space-y-1">
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  Distinguishing True Zero vs Missing vs Not-Applicable vs Pending
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Never coerce blank, &quot;N/A&quot;, or pending records to 0 blindly in Excel, SQL, or Power Query.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {lesson.nullSemanticsGuide.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5 text-xs sm:text-sm"
                  >
                    <p className="font-display font-semibold text-slate-900">{item.category}</p>
                    <p className="text-slate-700">{item.meaning}</p>
                    <p className="text-slate-600">
                      <span className="font-semibold text-slate-800">Example: </span>
                      {item.example}
                    </p>
                    <p className="text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1.5">
                      <span className="font-semibold">Handling Rule: </span>
                      {item.handlingRule}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Power BI DAX Audit Examples */}
          {lesson.daxAuditExamples && lesson.daxAuditExamples.length > 0 && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="space-y-2">
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  Power BI &amp; DAX Filter-Context Audit Cases
                </h2>
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs sm:text-sm text-amber-950">
                  <span className="font-semibold">Critical DAX Slicer Warning: </span>
                  Using <code className="font-mono">ALL(FactTable)</code> wipes out valid report filters including <span className="font-semibold">Segment, Region, Date, Channel, and Customer type</span>. Use <code className="font-mono">ALLSELECTED</code> or targeted <code className="font-mono">REMOVEFILTERS</code> instead.
                </div>
              </div>

              <div className="space-y-5">
                {lesson.daxAuditExamples.map((ex, idx) => (
                  <article
                    key={idx}
                    className="border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3 min-w-0"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-slate-900">
                        {ex.title}
                      </h3>
                      <span className="text-[11px] font-medium text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded">
                        {ex.conceptsCovered}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div className="border border-amber-200 bg-amber-50/40 rounded-xl p-3.5 space-y-2 min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">
                          Buggy AI DAX Measure
                        </p>
                        <pre className="font-mono text-xs bg-white border border-amber-200 text-slate-800 rounded-lg p-3 overflow-x-auto whitespace-pre-wrap break-words">
                          <code>{ex.aiGeneratedMeasure}</code>
                        </pre>
                        <p className="text-xs text-amber-950">
                          <span className="font-semibold">Context Removed: </span>
                          {ex.contextAccidentallyRemoved}
                        </p>
                        <p className="text-xs text-amber-950">
                          <span className="font-semibold">Why Misleading: </span>
                          {ex.whyMisleading}
                        </p>
                      </div>

                      <div className="border border-emerald-200 bg-emerald-50/40 rounded-xl p-3.5 space-y-2 min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                          Corrected Slicer-Safe DAX
                        </p>
                        <pre className="font-mono text-xs bg-slate-900 text-slate-100 rounded-lg p-3 overflow-x-auto whitespace-pre-wrap break-words">
                          <code>{ex.correctedMeasure}</code>
                        </pre>
                        <p className="text-xs text-emerald-950">
                          <span className="font-semibold">Slicer Test: </span>
                          {ex.howToTestWithSlicers}
                        </p>
                        <p className="text-xs text-emerald-950 font-medium">
                          <span className="font-semibold">Expected Result: </span>
                          {ex.expectedResult}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Regex Positive, Negative & Boundary Test Cases */}
          {lesson.regexTestCases && lesson.regexTestCases.length > 0 && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Regex Positive, Negative &amp; Boundary Verification
              </h2>
              {lesson.regexTestCases.map((tc, idx) => (
                <div key={idx} className="space-y-3.5 border border-slate-200 rounded-xl p-4 sm:p-5 min-w-0">
                  <h3 className="font-display text-base font-semibold text-slate-900">{tc.title}</h3>
                  <pre className="font-mono text-xs bg-slate-900 text-slate-100 rounded-lg p-3 overflow-x-auto whitespace-pre-wrap break-words">
                    <code>{tc.pattern}</code>
                  </pre>
                  <p className="text-xs sm:text-sm text-slate-700">{tc.boundaryNote}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-3.5 space-y-2">
                      <p className="font-semibold text-emerald-900 uppercase tracking-wide">
                        MUST MATCH (True Positives)
                      </p>
                      <ul className="space-y-1.5">
                        {tc.mustMatch.map((m, i) => (
                          <li key={i} className="bg-white border border-emerald-200 rounded px-2.5 py-1.5 font-mono">
                            &quot;{m.input}&quot; → <span className="font-semibold text-emerald-800">&quot;{m.expected}&quot;</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-3.5 space-y-2">
                      <p className="font-semibold text-amber-900 uppercase tracking-wide">
                        MUST NOT MATCH (Adversarial Near-Misses)
                      </p>
                      <ul className="space-y-1.5">
                        {tc.mustNotMatch.map((m, i) => (
                          <li key={i} className="bg-white border border-amber-200 rounded px-2.5 py-1.5">
                            <span className="font-mono font-semibold text-amber-950">&quot;{m.input}&quot;</span>
                            <span className="text-slate-600"> — {m.reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <p className="text-xs text-amber-950 bg-amber-50 border border-amber-200 rounded-lg px-3.5 py-2.5">
                    <span className="font-semibold">Warning: </span>
                    {tc.warning}
                  </p>
                </div>
              ))}
            </section>
          )}

          {/* 7-Part BLUF Executive Memo Template */}
          {lesson.blufTemplate && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  Copyable 7-Part BLUF Executive Memo Template
                </h2>
                <button
                  type="button"
                  onClick={() => handleCopyBluf(lesson.blufTemplate!)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                    copiedBluf
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {copiedBluf ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copied BLUF Template</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Template</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="font-mono text-xs sm:text-sm bg-slate-900 text-slate-100 rounded-xl p-4 overflow-x-auto leading-relaxed">
                <code>{lesson.blufTemplate}</code>
              </pre>
            </section>
          )}

          {/* 8-Item Privacy Pre-Prompt Checklist */}
          {lesson.privacyChecklist && lesson.privacyChecklist.length > 0 && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-600" aria-hidden="true" />
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  Pre-Prompt Data Privacy Checklist
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {lesson.privacyChecklist.map((item, idx) => {
                  const labelText = item.replace(/^\[ \]\s*/, '');
                  const isTicked = Boolean(checkedPrivacyItems[idx]);
                  return (
                    <label
                      key={idx}
                      className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs sm:text-sm cursor-pointer transition-colors ${
                        isTicked
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                          : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isTicked}
                        onChange={() =>
                          setCheckedPrivacyItems((prev) => ({
                            ...prev,
                            [idx]: !prev[idx],
                          }))
                        }
                        className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                      />
                      <span className="font-mono text-xs">{item}</span>
                      <span className="sr-only">{labelText}</span>
                    </label>
                  );
                })}
              </div>
            </section>
          )}

          {/* 3. Worked Step-by-Step Example */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="space-y-1.5">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                3. Worked Example
              </h2>
              <p className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3.5">
                <span className="font-semibold text-slate-900">Scenario: </span>
                {lesson.workedExample.scenario}
              </p>
            </div>

            <ol className="space-y-4">
              {lesson.workedExample.steps.map((step, idx) => (
                <li key={idx} className="space-y-2">
                  <h3 className="text-sm font-semibold text-slate-900">{step.stepTitle}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{step.detail}</p>
                  {step.codeOrFormula && (
                    <pre className="font-mono text-xs bg-slate-900 text-slate-100 rounded-lg p-3.5 overflow-x-auto leading-relaxed">
                      <code>{step.codeOrFormula}</code>
                    </pre>
                  )}
                </li>
              ))}
            </ol>

            {lesson.workedExample.expectedOutput && (
              <div className="bg-slate-900 text-slate-100 rounded-lg px-3.5 py-2.5 text-xs font-mono">
                <span className="text-slate-400">Expected Output: </span>
                {lesson.workedExample.expectedOutput}
              </div>
            )}

            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3.5 text-sm text-emerald-900">
              <span className="font-semibold">Outcome: </span>
              {lesson.workedExample.outcome}
            </div>
          </section>

          {/* Optional Guided Exercise & Inline Simulator */}
          {lesson.guidedExercise && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-blue-600" aria-hidden="true" />
                  <h2 className="font-display text-lg font-semibold text-slate-900">
                    Guided Practice Check
                  </h2>
                </div>
                {lesson.guidedExercise.starterCode && (
                  <span className="text-xs text-slate-500">
                    Constrained Python &amp; pandas Simulator
                  </span>
                )}
              </div>

              <p className="text-sm text-slate-800 leading-relaxed">
                {lesson.guidedExercise.prompt}
              </p>

              {(lesson.guidedExercise.expectedFormat ||
                lesson.guidedExercise.recommendedLength ||
                (lesson.guidedExercise.requiredConcepts && lesson.guidedExercise.requiredConcepts.length > 0) ||
                (lesson.guidedExercise.evaluationCriteria && lesson.guidedExercise.evaluationCriteria.length > 0) ||
                (lesson.guidedExercise.commonMistakes && lesson.guidedExercise.commonMistakes.length > 0)) && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 text-xs text-slate-700">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {lesson.guidedExercise.expectedFormat && (
                      <p>
                        <span className="font-semibold text-slate-900">Expected Format: </span>
                        {lesson.guidedExercise.expectedFormat}
                      </p>
                    )}
                    {lesson.guidedExercise.recommendedLength && (
                      <p>
                        <span className="font-semibold text-slate-900">Recommended Length: </span>
                        {lesson.guidedExercise.recommendedLength}
                      </p>
                    )}
                  </div>

                  {lesson.guidedExercise.requiredConcepts &&
                    lesson.guidedExercise.requiredConcepts.length > 0 && (
                      <div>
                        <p className="font-semibold text-slate-900 mb-1">Required Concepts:</p>
                        <ul className="list-disc list-inside space-y-0.5">
                          {lesson.guidedExercise.requiredConcepts.map((c, i) => (
                            <li key={i}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {lesson.guidedExercise.evaluationCriteria &&
                      lesson.guidedExercise.evaluationCriteria.length > 0 && (
                        <div>
                          <p className="font-semibold text-emerald-900 mb-1">Evaluation Criteria:</p>
                          <ul className="list-disc list-inside space-y-0.5 text-emerald-900">
                            {lesson.guidedExercise.evaluationCriteria.map((c, i) => (
                              <li key={i}>{c}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    {lesson.guidedExercise.commonMistakes &&
                      lesson.guidedExercise.commonMistakes.length > 0 && (
                        <div>
                          <p className="font-semibold text-amber-900 mb-1">Common Mistakes to Avoid:</p>
                          <ul className="list-disc list-inside space-y-0.5 text-amber-900">
                            {lesson.guidedExercise.commonMistakes.map((c, i) => (
                              <li key={i}>{c}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                  </div>
                </div>
              )}

              {lesson.guidedExercise.starterCode && (
                <div className="border border-slate-200 rounded-xl overflow-hidden">
                  <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-700">
                      Try in Constrained Python &amp; pandas Simulator
                    </span>
                    <button
                      type="button"
                      onClick={handleRunLessonSimulator}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Run Simulator</span>
                    </button>
                  </div>
                  <div className="px-4 py-2 bg-slate-50/70 border-b border-slate-200 text-[11px] text-slate-600 space-y-0.5">
                    <p>
                      <span className="font-semibold text-slate-800">Supported:</span>{' '}
                      {PYTHON_SIMULATOR_SCOPE.supported}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-800">Not supported here:</span>{' '}
                      {PYTHON_SIMULATOR_SCOPE.unsupported}
                    </p>
                  </div>
                  <div className="p-3.5 bg-slate-950">
                    <textarea
                      rows={6}
                      value={simCode}
                      onChange={(e) => setSimCode(e.target.value)}
                      spellCheck={false}
                      aria-label="Lesson Python simulator editor"
                      className="w-full bg-transparent text-slate-100 font-mono text-xs leading-relaxed focus:outline-none resize-y"
                    />
                  </div>

                  {simResult && (
                    <div className="p-3.5 border-t border-slate-200 bg-slate-50 text-xs space-y-2">
                      {!simResult.ok ? (
                        <p className="font-mono text-red-700">{simResult.error}</p>
                      ) : (
                        <>
                          {simResult.outputLines.length > 0 && (
                            <pre className="font-mono bg-slate-900 text-slate-100 rounded-lg p-3 overflow-x-auto">
                              {simResult.outputLines.join('\n')}
                            </pre>
                          )}
                          {simResult.resultTable && simResult.resultTable.rows.length > 0 && (
                            <div className="overflow-x-auto max-h-56 bg-white border border-slate-200 rounded-lg">
                              <table className="w-full text-left border-collapse text-xs">
                                <thead className="bg-slate-50 border-b border-slate-200">
                                  <tr>
                                    {simResult.resultTable.columns.map((col) => (
                                      <th key={col} className="px-3 py-2 font-mono font-semibold text-slate-700">
                                        {col}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 tabular-nums">
                                  {simResult.resultTable.rows.slice(0, 12).map((row, idx) => (
                                    <tr key={idx}>
                                      {simResult.resultTable!.columns.map((col) => (
                                        <td key={col} className="px-3 py-1.5 text-slate-700 whitespace-nowrap">
                                          {row[col] === null ? 'NULL' : String(row[col])}
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowExerciseHint((h) => !h)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{showExerciseHint ? 'Hide Hint' : 'Hint'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowExerciseSolution((s) => !s)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{showExerciseSolution ? 'Hide Solution' : 'Reveal Solution'}</span>
                </button>
              </div>

              {showExerciseHint && (
                <p className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3">
                  <span className="font-semibold text-slate-900">Hint: </span>
                  {lesson.guidedExercise.hint}
                </p>
              )}

              {showExerciseSolution && (
                <pre className="text-xs font-mono bg-slate-900 text-slate-100 rounded-lg p-3.5 whitespace-pre-wrap">
                  {lesson.guidedExercise.solution}
                </pre>
              )}
            </section>
          )}

          {/* Optional Statistical Framing (Module 5 Statistics) */}
          {lesson.statisticalFraming && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Statistical Scope, Assumptions &amp; Causal Discipline
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5">
                  <p className="font-semibold text-slate-900">Assumptions</p>
                  <ul className="list-disc list-inside text-slate-700 space-y-1">
                    {lesson.statisticalFraming.assumptions.map((a, i) => (
                      <li key={i}>{a}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5">
                  <p className="font-semibold text-slate-900">Business Decision</p>
                  <p className="text-slate-700 leading-relaxed">{lesson.statisticalFraming.decision}</p>
                </div>
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-1">
                  <p className="font-semibold text-emerald-900">Justified From Data</p>
                  <p className="text-emerald-900/90 leading-relaxed">
                    {lesson.statisticalFraming.justified}
                  </p>
                </div>
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-1">
                  <p className="font-semibold text-amber-900">NOT Justified (Avoid Overclaiming)</p>
                  <p className="text-amber-900/90 leading-relaxed">
                    {lesson.statisticalFraming.notJustified}
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* 4. Common Pitfalls */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-600" aria-hidden="true" />
              <h2 className="font-display text-lg font-semibold text-slate-900">
                4. Common Pitfalls &amp; Fixes
              </h2>
            </div>

            <div className="divide-y divide-slate-100">
              {lesson.commonPitfalls.map((pitfall, idx) => (
                <div key={idx} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                  <p className="text-sm font-semibold text-slate-900">{pitfall.mistake}</p>
                  <p className="text-sm text-slate-600">
                    <span className="font-medium text-slate-800">Why it breaks: </span>
                    {pitfall.whyItBreaks}
                  </p>
                  <p className="text-sm text-emerald-800">
                    <span className="font-medium">Fix: </span>
                    {pitfall.fix}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Business Interpretation */}
          {lesson.businessInterpretation && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2">
              <h2 className="font-display text-base font-semibold text-slate-900">
                Business Interpretation
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                {lesson.businessInterpretation}
              </p>
            </section>
          )}

          {/* Verification Checklist & Privacy Guidance */}
          {((lesson.verificationChecklist && lesson.verificationChecklist.length > 0) ||
            lesson.privacyGuidance) && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
              {lesson.verificationChecklist && lesson.verificationChecklist.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <FileCheck2 className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                    <h2 className="font-display text-lg font-semibold text-slate-900">
                      Verification Checklist
                    </h2>
                  </div>
                  <ul className="space-y-2 text-sm text-slate-700">
                    {lesson.verificationChecklist.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {lesson.privacyGuidance && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1 text-xs sm:text-sm text-slate-700">
                  <p className="font-semibold text-slate-900 inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-blue-600" aria-hidden="true" />
                    <span>Privacy &amp; Data-Safety Guidance</span>
                  </p>
                  <p className="leading-relaxed">{lesson.privacyGuidance}</p>
                </div>
              )}
            </section>
          )}

          {/* 5. Summary Cheat Sheet */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-3">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              5. Summary Cheat Sheet
            </h2>
            <ul className="space-y-2 text-sm text-slate-700">
              {lesson.cheatSheet.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Interview & Job-Readiness Takeaways */}
          {(lesson.interviewTakeaway || lesson.jobReadinessTakeaway) && (
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {lesson.interviewTakeaway && (
                <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                    Interview Takeaway
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {lesson.interviewTakeaway}
                  </p>
                </div>
              )}
              {lesson.jobReadinessTakeaway && (
                <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                    Job-Readiness Takeaway
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {lesson.jobReadinessTakeaway}
                  </p>
                </div>
              )}
            </section>
          )}

          {/* Personal Lesson Notes */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor={`note-${lesson.id}`}
                className="inline-flex items-center gap-2 font-display text-base font-semibold text-slate-900"
              >
                <NotebookPen className="w-4 h-4 text-slate-500" aria-hidden="true" />
                <span>Personal Study Notes</span>
              </label>
              <span className="text-xs text-slate-500">Saved locally as you type</span>
            </div>
            <textarea
              id={`note-${lesson.id}`}
              rows={3}
              value={noteValue}
              onChange={(e) => onUpdateLessonNote(lesson.id, e.target.value)}
              placeholder="Write your own summary, edge cases to remember, or interview takeaways..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:outline-none"
            />
          </section>

          {/* End-of-Module Guided Flow */}
          {isLastLessonOfModule && mod && (
            <section className="bg-blue-50/60 border border-blue-200 rounded-2xl p-5 sm:p-6 space-y-3">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                  End of Module {mod.order} Lessons · Follow This Order
                </p>
                <p className="text-sm text-slate-700">
                  Before moving on, reinforce what you read with hands-on practice and a quick knowledge check:
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <a
                  href={`#/lab/${mod.labId}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 font-semibold text-slate-800 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg"
                >
                  <FlaskConical className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                  <span>1. Practice in Lab</span>
                </a>
                <a
                  href={`#/module/${mod.id}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 font-semibold text-slate-800 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg"
                >
                  <span>2. Open-Ended Check</span>
                </a>
                <a
                  href={`#/quiz/${mod.quizId}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 font-semibold text-blue-700 bg-white border border-blue-200 hover:bg-blue-50 rounded-lg"
                >
                  <Award className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>3. Pass Module {mod.order} Quiz (80%+)</span>
                </a>
              </div>
            </section>
          )}

          {/* Lesson Footer Controls */}
          <footer className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
            {prevLesson ? (
              <a
                href={`#/lesson/${prevLesson.id}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {prevLessonMod && mod && prevLessonMod.id !== mod.id
                    ? `Previous (Module ${prevLessonMod.order}): ${prevLesson.title}`
                    : `Previous: ${prevLesson.title}`}
                </span>
              </a>
            ) : (
              <span className="inline-flex items-center justify-center sm:justify-start px-3 py-2 text-xs font-medium text-slate-500 tabular-nums">
                Course Starting Point · Lesson 1 of {orderedLessons.length}
              </span>
            )}

            <div className="flex flex-wrap items-center gap-2.5 justify-end">
              {!isCompleted && (
                <button
                  type="button"
                  onClick={() => onToggleLessonComplete(lesson.id)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-xl transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Complete Lesson</span>
                </button>
              )}

              {!isLastLessonOfModule && nextLesson ? (
                <a
                  href={`#/lesson/${nextLesson.id}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors"
                >
                  <span>Next Lesson</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : nextModule ? (
                <a
                  href={`#/module/${nextModule.id}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors"
                >
                  <span>Continue to Module {nextModule.order}: {nextModule.title}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <a
                  href="#/quiz/quiz-capstone"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl transition-colors"
                >
                  <span>Take Final Capstone Exam</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </footer>
        </article>
      </div>
    </div>
  );
}
