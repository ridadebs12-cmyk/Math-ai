import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, ArrowRight, ArrowLeft, Loader2 } from 'lucide-react';
import type {
  AppTab,
  DarijaScript,
  FollowUpMessage,
  GradeId,
  ImageAttachment,
  LessonExample,
  MathExplanation,
  MathLevel,
  SavedSession,
} from './types/math';
import {
  EMPTY_GEOMETRY_IMAGE,
  getGradeById,
  LESSON_EXAMPLES,
  UI_COPY,
} from './data/curriculum';
import { Header } from './components/Header';
import { OnboardingView } from './components/OnboardingView';
import { QuestionComposer } from './components/QuestionComposer';
import { StepBoard } from './components/StepBoard';
import { ConceptRail } from './components/ConceptRail';
import { ExamplesView } from './components/ExamplesView';
import { HistoryView } from './components/HistoryView';
import { HowItWorksView } from './components/HowItWorksView';
import { MathFormula } from './components/MathFormula';
import { apiUrl } from './utils/api';

const STORAGE_KEYS = {
  gradeId: 'mathdarija_grade_id_v1',
  script: 'mathdarija_script_v1',
  history: 'mathdarija_history_v1',
};

const MAX_HISTORY_ITEMS = 30;

function readInitialGrade(): GradeId | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.gradeId);
    if (!raw) return null;
    const found = getGradeById(raw as GradeId);
    return found && found.id === raw ? found.id : null;
  } catch {
    return null;
  }
}

function readInitialScript(): DarijaScript {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.script);
    return raw === 'arabic' ? 'arabic' : 'arabizi';
  } catch {
    return 'arabizi';
  }
}

function readInitialHistory(): SavedSession[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.history);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistHistory(items: SavedSession[]) {
  try {
    // Strip large base64 preview images before saving older entries to stay well within localStorage quota
    const sanitized = items.slice(0, MAX_HISTORY_ITEMS).map((item, idx) => ({
      ...item,
      imagePreviewUrl: idx < 3 ? item.imagePreviewUrl : undefined,
    }));
    localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(sanitized));
  } catch {
    // Retry without image previews if storage is full
    try {
      const lite = items.slice(0, 15).map((item) => ({
        ...item,
        imagePreviewUrl: undefined,
      }));
      localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(lite));
    } catch {
      // Ignore quota failure silently
    }
  }
}

export default function App() {
  const [gradeId, setGradeId] = useState<GradeId | null>(() => readInitialGrade());
  const [showGradePicker, setShowGradePicker] = useState(false);
  const [script, setScript] = useState<DarijaScript>(() => readInitialScript());
  const [activeTab, setActiveTab] = useState<AppTab>('ask');

  const [history, setHistory] = useState<SavedSession[]>(() => readInitialHistory());
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);

  const [question, setQuestion] = useState('');
  const [image, setImage] = useState<ImageAttachment | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [isFollowUpLoading, setIsFollowUpLoading] = useState(false);
  const [followUpError, setFollowUpError] = useState<string | null>(null);
  const [emptyImgError, setEmptyImgError] = useState(false);

  const isArabic = script === 'arabic';
  const t = UI_COPY[script];

  const activeSession = useMemo(
    () => history.find((s) => s.id === activeSessionId) ?? null,
    [history, activeSessionId]
  );

  const currentGrade = useMemo(
    () => (gradeId ? getGradeById(gradeId) : null),
    [gradeId]
  );

  const gradeStarters = useMemo(() => {
    if (!currentGrade) return [];
    return LESSON_EXAMPLES.filter((ex) => ex.grades.includes(currentGrade.id));
  }, [currentGrade]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.script, script);
    } catch {
      // ignore
    }
  }, [script]);

  useEffect(() => {
    persistHistory(history);
  }, [history]);

  const handleCompleteOnboarding = (selectedGrade: GradeId, _cycle: MathLevel) => {
    setGradeId(selectedGrade);
    setShowGradePicker(false);
    setActiveTab('ask');
    try {
      localStorage.setItem(STORAGE_KEYS.gradeId, selectedGrade);
    } catch {
      // ignore
    }
  };

  const handleNewQuestion = () => {
    setActiveTab('ask');
    setActiveSessionId(null);
    setQuestion('');
    setImage(null);
    setError(null);
    setFollowUpError(null);
  };

  const solveQuestion = async (
    textToSolve: string,
    attachmentToSolve: ImageAttachment | null
  ) => {
    if (!currentGrade) return;
    const trimmed = textToSolve.trim();
    if (!trimmed && !attachmentToSolve) {
      setError(t.errorEmpty);
      return;
    }

    setError(null);
    setFollowUpError(null);
    setIsLoading(true);
    setActiveTab('ask');

    try {
      const response = await fetch(apiUrl('/api/explain'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          level: currentGrade.cycle,
          gradeId: currentGrade.id,
          script,
          image: attachmentToSolve
            ? { mimeType: attachmentToSolve.mimeType, data: attachmentToSolve.data }
            : undefined,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.explanation) {
        throw new Error(
          typeof data.error === 'string'
            ? data.error
            : isArabic
              ? 'وقع مشكل فالاتصال. عاود جرب.'
              : 'Wqa3 mochil f l’ittisal. 3awed jerreb.'
        );
      }

      const explanation = data.explanation as MathExplanation;
      const newSession: SavedSession = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        createdAt: Date.now(),
        level: currentGrade.cycle,
        gradeId: currentGrade.id,
        script,
        originalQuestion: trimmed || explanation.detectedQuestion,
        imagePreviewUrl: attachmentToSolve?.previewUrl,
        explanation,
        followUps: [],
      };

      setHistory((prev) => [newSession, ...prev].slice(0, MAX_HISTORY_ITEMS));
      setActiveSessionId(newSession.id);
      setQuestion('');
      setImage(null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : isArabic
            ? 'وقع مشكل. عاود جرب من بعد.'
            : 'Wqa3 mochil. 3awed jerreb mn ba3d.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectExample = (example: LessonExample) => {
    const prompt = example.prompt[script];
    setQuestion(prompt);
    setImage(null);
    void solveQuestion(prompt, null);
  };

  const handleSendFollowUp = async (text: string) => {
    if (!activeSession || !currentGrade) return;
    setFollowUpError(null);
    setIsFollowUpLoading(true);

    const userMsg: FollowUpMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text,
      createdAt: Date.now(),
    };

    const currentSessionId = activeSession.id;
    const priorHistory = activeSession.followUps;

    setHistory((prev) =>
      prev.map((s) =>
        s.id === currentSessionId ? { ...s, followUps: [...s.followUps, userMsg] } : s
      )
    );

    const summary = [
      `Concept: ${activeSession.explanation.concept}`,
      ...activeSession.explanation.steps.map(
        (st) => `Step ${st.stepNumber} (${st.label}): ${st.formula} — ${st.explanation}`
      ),
      `Final answer: ${activeSession.explanation.finalAnswer}`,
    ].join('\n');

    try {
      const response = await fetch(apiUrl('/api/followup'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: text,
          level: activeSession.level,
          gradeId: activeSession.gradeId,
          script,
          contextQuestion:
            activeSession.explanation.detectedQuestion || activeSession.originalQuestion,
          contextSummary: summary,
          history: priorHistory.map((m) => ({
            role: m.role,
            text: m.text,
            formula: m.formula,
          })),
        }),
      });

      const data = await response.json();
      if (!response.ok || typeof data.answer !== 'string') {
        throw new Error(
          typeof data.error === 'string'
            ? data.error
            : isArabic
              ? 'ما قدرتش نجاوب دابا. عاود جرب.'
              : 'Ma qdertch njawb daba. 3awed jerreb.'
        );
      }

      const assistantMsg: FollowUpMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: data.answer,
        formula: typeof data.formula === 'string' ? data.formula : undefined,
        createdAt: Date.now(),
      };

      setHistory((prev) =>
        prev.map((s) =>
          s.id === currentSessionId ? { ...s, followUps: [...s.followUps, assistantMsg] } : s
        )
      );
    } catch (err) {
      setFollowUpError(
        err instanceof Error
          ? err.message
          : isArabic
            ? 'وقع مشكل. عاود جرب.'
            : 'Wqa3 mochil. 3awed jerreb.'
      );
    } finally {
      setIsFollowUpLoading(false);
    }
  };

  const handleDeleteSession = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
    if (activeSessionId === id) {
      setActiveSessionId(null);
    }
  };

  const handleClearAllHistory = () => {
    setHistory([]);
    setActiveSessionId(null);
  };

  // First-time onboarding (or manual grade change)
  if (!gradeId || !currentGrade || showGradePicker) {
    return (
      <OnboardingView
        initialScript={script}
        initialGradeId={gradeId ?? undefined}
        onChangeScript={setScript}
        onComplete={handleCompleteOnboarding}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Header
        activeTab={activeTab}
        script={script}
        onSelectTab={setActiveTab}
        onNewQuestion={handleNewQuestion}
      />

      <main className="flex-1 pb-14">
        {activeTab === 'ask' && (
          <div className="mx-auto max-w-[1280px] px-4 pt-6 sm:px-6 lg:px-8 lg:pt-8">
            <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
              {/* Left / Primary Stage (~68%) */}
              <div className="lg:col-span-8 space-y-6">
                {/* Compact Hero when no active explanation */}
                {!activeSession && !isLoading && (
                  <div
                    dir={isArabic ? 'rtl' : 'ltr'}
                    className={`pt-1 ${isArabic ? 'arabic-prose' : ''}`}
                  >
                    <p className="text-xs font-medium text-slate-500">
                      {currentGrade.label[script]} · {t.noLoginNote}
                    </p>
                    <h1 className="mt-2 font-display text-[clamp(2rem,3.8vw,3rem)] font-bold leading-[1.1] tracking-tight text-slate-900 text-balance">
                      {t.heroTitle}
                    </h1>
                    <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-slate-600">
                      {t.heroSubtitle}
                    </p>
                  </div>
                )}

                {/* Question Composer */}
                <QuestionComposer
                  question={question}
                  image={image}
                  script={script}
                  grade={currentGrade}
                  isLoading={isLoading}
                  onChangeQuestion={setQuestion}
                  onChangeImage={setImage}
                  onChangeScript={setScript}
                  onOpenGradePicker={() => setShowGradePicker(true)}
                  onSubmit={() => void solveQuestion(question, image)}
                  onValidationError={(msg) => setError(msg)}
                  compact={Boolean(activeSession)}
                />

                {/* Error Alert (dual-coded icon + text) */}
                {error && (
                  <div
                    dir={isArabic ? 'rtl' : 'ltr'}
                    role="alert"
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
                  >
                    <div className="flex items-center gap-2.5">
                      <AlertCircle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                      <span>{error}</span>
                    </div>
                    {(question.trim() || image) && (
                      <button
                        type="button"
                        onClick={() => void solveQuestion(question, image)}
                        className="rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-800 hover:bg-red-100 cursor-pointer"
                      >
                        {t.retry}
                      </button>
                    )}
                  </div>
                )}

                {/* Loading State */}
                {isLoading && (
                  <div
                    dir={isArabic ? 'rtl' : 'ltr'}
                    className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 text-center"
                  >
                    <Loader2
                      className="mx-auto h-7 w-7 animate-spin text-[#0284C7]"
                      aria-hidden="true"
                    />
                    <h2 className="mt-4 font-display text-lg font-bold text-slate-900">
                      {t.loadingTitle}
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-600">{t.loadingSubtitle}</p>
                  </div>
                )}

                {/* Active Step-by-Step Board */}
                {!isLoading && activeSession && (
                  <StepBoard
                    session={activeSession}
                    script={script}
                    isFollowUpLoading={isFollowUpLoading}
                    followUpError={followUpError}
                    onSendFollowUp={(txt) => void handleSendFollowUp(txt)}
                  />
                )}

                {/* Exact Grade-Matched Starter Lessons when empty */}
                {!isLoading && !activeSession && (
                  <section
                    dir={isArabic ? 'rtl' : 'ltr'}
                    className={`pt-2 ${isArabic ? 'arabic-prose' : ''}`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h2 className="text-sm font-semibold text-slate-900">
                        {t.startersTitle}
                      </h2>
                      <button
                        type="button"
                        onClick={() => setActiveTab('examples')}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#0284C7] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>{t.seeAllExamples}</span>
                        {isArabic ? (
                          <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    <div className="mt-3 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      {gradeStarters.slice(0, 4).map((example) => (
                        <button
                          key={example.id}
                          type="button"
                          onClick={() => handleSelectExample(example)}
                          className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-start transition-colors hover:border-[#0284C7] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                        >
                          <div>
                            <div className="text-[11px] text-slate-500">
                              {example.topic[script]}
                            </div>
                            <div className="mt-1 text-sm font-semibold text-slate-900 group-hover:text-[#0369A1]">
                              {example.title[script]}
                            </div>
                          </div>
                          <div className="mt-3 overflow-x-auto rounded-lg border border-slate-100 bg-slate-50 px-3 py-2.5">
                            <MathFormula
                              latex={example.expression}
                              displayMode={false}
                              className="text-sm text-slate-800"
                            />
                          </div>
                        </button>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              {/* Right / Concept & History Deck (~32%) */}
              <div className="lg:col-span-4 space-y-5">
                {!activeSession && !isLoading && (
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    {!emptyImgError ? (
                      <img
                        src={EMPTY_GEOMETRY_IMAGE}
                        alt="Minimal geometric illustration with right triangle, compass arcs, and coordinate axes"
                        referrerPolicy="no-referrer"
                        onError={() => setEmptyImgError(true)}
                        className="aspect-[4/3] w-full object-cover"
                      />
                    ) : (
                      <div className="aspect-[4/3] w-full bg-slate-100 flex items-center justify-center">
                        <span className="font-mono-math text-sm text-slate-500">a² + b² = c²</span>
                      </div>
                    )}
                    <div
                      dir={isArabic ? 'rtl' : 'ltr'}
                      className={`border-t border-slate-100 p-4 ${isArabic ? 'arabic-prose' : ''}`}
                    >
                      <p className="text-xs font-semibold text-slate-900">
                        {currentGrade.label[script]}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {currentGrade.focus[script]}
                      </p>
                    </div>
                  </div>
                )}

                <ConceptRail
                  activeSession={activeSession}
                  history={history}
                  script={script}
                  onSelectSession={(s) => {
                    setActiveSessionId(s.id);
                    setError(null);
                    setFollowUpError(null);
                    setActiveTab('ask');
                  }}
                  onOpenHistoryTab={() => setActiveTab('history')}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'examples' && (
          <ExamplesView
            script={script}
            grade={currentGrade}
            onSelectExample={handleSelectExample}
            onOpenGradePicker={() => setShowGradePicker(true)}
          />
        )}

        {activeTab === 'history' && (
          <HistoryView
            history={history}
            script={script}
            onSelectSession={(s) => {
              setActiveSessionId(s.id);
              setError(null);
              setFollowUpError(null);
              setActiveTab('ask');
            }}
            onDeleteSession={handleDeleteSession}
            onClearAll={handleClearAllHistory}
            onStartAsking={handleNewQuestion}
          />
        )}

        {activeTab === 'how' && (
          <HowItWorksView
            script={script}
            onStartAsking={handleNewQuestion}
            onOpenGradePicker={() => setShowGradePicker(true)}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div
          dir={isArabic ? 'rtl' : 'ltr'}
          className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 py-5 text-xs text-slate-500 sm:px-6 lg:px-8"
        >
          <span>MathDarija · {t.noLoginNote}</span>
          <button
            type="button"
            onClick={() => setShowGradePicker(true)}
            className="font-medium text-slate-700 hover:text-[#0284C7] cursor-pointer"
          >
            {currentGrade.shortLabel[script]} · {t.changeGrade}
          </button>
        </div>
      </footer>
    </div>
  );
}
