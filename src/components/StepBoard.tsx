import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Send,
  Loader2,
  MessageSquare,
} from 'lucide-react';
import type { DarijaScript, SavedSession } from '../types/math';
import { getGradeById, UI_COPY } from '../data/curriculum';
import { InlineMathText, MathFormula } from './MathFormula';

interface StepBoardProps {
  session: SavedSession;
  script: DarijaScript;
  isFollowUpLoading: boolean;
  followUpError: string | null;
  onSendFollowUp: (text: string) => void;
}

export function StepBoard({
  session,
  script,
  isFollowUpLoading,
  followUpError,
  onSendFollowUp,
}: StepBoardProps) {
  const [viewMode, setViewMode] = useState<'step' | 'all'>('all');
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [showFinalInStepMode, setShowFinalInStepMode] = useState(false);
  const [followUpInput, setFollowUpInput] = useState('');

  const isArabic = script === 'arabic';
  const t = UI_COPY[script];
  const { explanation } = session;
  const grade = getGradeById(session.gradeId);
  const steps = explanation.steps;
  const totalSteps = steps.length;

  // Reset step progression when opening a different session
  useEffect(() => {
    setActiveStepIdx(0);
    setShowFinalInStepMode(false);
    setFollowUpInput('');
  }, [session.id]);

  const handleFollowUpSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmed = followUpInput.trim();
    if (!trimmed || isFollowUpLoading) return;
    onSendFollowUp(trimmed);
    setFollowUpInput('');
  };

  const visibleSteps = viewMode === 'all' ? steps : steps.slice(0, activeStepIdx + 1);
  const showFinalCard = viewMode === 'all' || showFinalInStepMode;

  return (
    <div dir={isArabic ? 'rtl' : 'ltr'} className={`space-y-6 ${isArabic ? 'arabic-prose' : ''}`}>
      {/* Primary Solution Sheet */}
      <article className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        {/* Solution header */}
        <div className="border-b border-slate-100 p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
              <span>{grade.shortLabel[script]}</span>
              <span aria-hidden="true">·</span>
              <span>{explanation.topic}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-math">
                {totalSteps} {isArabic ? 'خطوات' : 'khatwat'}
              </span>
            </div>

            {/* Interactive view mode switch */}
            <div className="flex items-center gap-0.5 rounded-lg bg-slate-100 p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('all')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'all'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.modeAllSteps}
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewMode('step');
                  setActiveStepIdx(0);
                  setShowFinalInStepMode(false);
                }}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'step'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.modeStepByStep}
              </button>
            </div>
          </div>

          <h2 className="mt-3 font-display text-2xl sm:text-[1.65rem] font-bold tracking-tight text-slate-900 text-balance">
            {explanation.title}
          </h2>

          {/* Detected original question */}
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 border border-slate-200/80">
            {session.imagePreviewUrl && (
              <img
                src={session.imagePreviewUrl}
                alt="Uploaded math problem"
                className="h-14 w-14 rounded-lg border border-slate-200 object-cover bg-white shrink-0"
              />
            )}
            <div className="text-sm font-medium text-slate-800 leading-relaxed min-w-0">
              <InlineMathText text={explanation.detectedQuestion || session.originalQuestion} />
            </div>
          </div>
        </div>

        {/* Steps list */}
        <div className="divide-y divide-slate-100">
          {visibleSteps.map((step, idx) => {
            const num = String(step.stepNumber || idx + 1).padStart(2, '0');
            return (
              <section key={idx} className="p-5 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="font-mono-math flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-semibold text-slate-700">
                    {num}
                  </span>
                  <div className="min-w-0 flex-1 space-y-3">
                    <h3 className="text-[15px] font-semibold text-slate-900">{step.label}</h3>

                    {step.formula && step.formula.trim() && (
                      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-4">
                        <MathFormula latex={step.formula} displayMode className="text-slate-900" />
                      </div>
                    )}

                    <p className="text-[15px] leading-relaxed text-slate-700 max-w-[68ch]">
                      <InlineMathText text={step.explanation} />
                    </p>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Step playback controls when in step-by-step mode */}
        {viewMode === 'step' && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:px-7">
            <span className="font-mono-math text-xs text-slate-500">
              {t.stepWord} {activeStepIdx + 1} / {totalSteps}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={activeStepIdx === 0}
                onClick={() => {
                  setActiveStepIdx((i) => Math.max(0, i - 1));
                  setShowFinalInStepMode(false);
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40 cursor-pointer min-h-[38px]"
              >
                {isArabic ? (
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{t.prevStep}</span>
              </button>

              {activeStepIdx < totalSteps - 1 ? (
                <button
                  type="button"
                  onClick={() => setActiveStepIdx((i) => Math.min(totalSteps - 1, i + 1))}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#0284C7] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0369A1] cursor-pointer min-h-[38px]"
                >
                  <span>{t.nextStep}</span>
                  {isArabic ? (
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              ) : !showFinalInStepMode ? (
                <button
                  type="button"
                  onClick={() => setShowFinalInStepMode(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 cursor-pointer min-h-[38px]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.showFinal}</span>
                </button>
              ) : null}
            </div>
          </div>
        )}

        {/* Final Answer Highlight (dual-coded with icon + text label) */}
        {showFinalCard && (
          <div className="border-t border-emerald-200 bg-emerald-50/70 p-5 sm:p-7">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>{t.finalAnswerLabel}</span>
            </div>

            {explanation.finalAnswer && explanation.finalAnswer.trim() && (
              <div className="mt-3 overflow-x-auto rounded-xl border border-emerald-200/90 bg-white px-5 py-4">
                <MathFormula
                  latex={explanation.finalAnswer}
                  displayMode
                  className="text-lg font-medium text-emerald-950"
                />
              </div>
            )}

            <p className="mt-3 text-sm leading-relaxed text-emerald-900">
              <InlineMathText text={explanation.finalAnswerNote} />
            </p>
          </div>
        )}
      </article>

      {/* Follow-up Question Thread */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
          <h3 className="text-sm font-semibold text-slate-900">{t.followUpTitle}</h3>
        </div>

        {/* Existing follow-up messages */}
        {session.followUps.length > 0 && (
          <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
            {session.followUps.map((msg) => (
              <div
                key={msg.id}
                className={`rounded-xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-slate-100 text-slate-900 ms-6 sm:ms-12'
                    : 'border border-slate-200 bg-white text-slate-800 me-6 sm:me-12'
                }`}
              >
                <div className="mb-1 text-[11px] font-medium text-slate-500">
                  {msg.role === 'user'
                    ? isArabic
                      ? 'سؤالك'
                      : 'So2alk'
                    : 'MathDarija'}
                </div>
                <p>
                  <InlineMathText text={msg.text} />
                </p>
                {msg.formula && msg.formula.trim() && (
                  <div className="mt-2.5 overflow-x-auto rounded-lg border border-slate-100 bg-slate-50 px-3 py-2.5">
                    <MathFormula latex={msg.formula} displayMode />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Quick follow-up suggestion buttons */}
        <div className="mt-4 flex flex-wrap gap-2">
          {t.followUpSuggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              disabled={isFollowUpLoading}
              onClick={() => onSendFollowUp(suggestion)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#0284C7] hover:bg-[#0284C7]/[0.05] hover:text-[#0369A1] cursor-pointer disabled:opacity-50"
            >
              {suggestion}
            </button>
          ))}
        </div>

        {followUpError && (
          <p className="mt-3 text-xs font-medium text-red-700" role="alert">
            {followUpError}
          </p>
        )}

        {/* Follow-up input form */}
        <form onSubmit={handleFollowUpSubmit} className="mt-3.5 flex items-center gap-2">
          <input
            type="text"
            value={followUpInput}
            onChange={(e) => setFollowUpInput(e.target.value)}
            placeholder={t.followUpPlaceholder}
            disabled={isFollowUpLoading}
            className="flex-1 rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none disabled:opacity-60 min-h-[42px]"
          />
          <button
            type="submit"
            disabled={isFollowUpLoading || !followUpInput.trim()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300 cursor-pointer min-h-[42px] whitespace-nowrap shrink-0"
          >
            {isFollowUpLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Send className={`h-3.5 w-3.5 ${isArabic ? 'rotate-180' : ''}`} aria-hidden="true" />
            )}
            <span>{t.followUpSend}</span>
          </button>
        </form>
      </section>
    </div>
  );
}
