import { useEffect, useState } from 'react';
import { BookOpen, AlertTriangle, Lightbulb, Clock, ChevronRight, ChevronLeft } from 'lucide-react';
import type { DarijaScript, SavedSession } from '../types/math';
import { getGradeById, UI_COPY } from '../data/curriculum';
import { InlineMathText } from './MathFormula';

interface ConceptRailProps {
  activeSession: SavedSession | null;
  history: SavedSession[];
  script: DarijaScript;
  onSelectSession: (session: SavedSession) => void;
  onOpenHistoryTab: () => void;
}

export function ConceptRail({
  activeSession,
  history,
  script,
  onSelectSession,
  onOpenHistoryTab,
}: ConceptRailProps) {
  const [showHint, setShowHint] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);

  const isArabic = script === 'arabic';
  const t = UI_COPY[script];

  useEffect(() => {
    setShowHint(false);
    setShowAnswer(false);
  }, [activeSession?.id]);

  const recentItems = history.slice(0, 4);

  return (
    <aside
      dir={isArabic ? 'rtl' : 'ltr'}
      className={`space-y-5 ${isArabic ? 'arabic-prose' : ''}`}
    >
      {/* Active Exercise Study Cards */}
      {activeSession && (
        <>
          {/* Core Concept / Rule */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
              <BookOpen className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
              <span>{t.conceptTitle}</span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
              <InlineMathText text={activeSession.explanation.concept} />
            </p>
          </section>

          {/* Common Mistake / Tip (amber hairline card, icon + text label) */}
          {activeSession.explanation.tip && (
            <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-900">
                <AlertTriangle className="h-4 w-4 text-amber-600" aria-hidden="true" />
                <span>{t.tipTitle}</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-amber-950">
                <InlineMathText text={activeSession.explanation.tip} />
              </p>
            </section>
          )}

          {/* Bonus Mini Practice Question */}
          {activeSession.explanation.practiceQuestion?.question && (
            <section className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                <Lightbulb className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                <span>{t.practiceTitle}</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-800">
                <InlineMathText text={activeSession.explanation.practiceQuestion.question} />
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setShowHint((v) => !v)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 cursor-pointer"
                >
                  {showHint ? t.hideHint : t.showHint}
                </button>
                <button
                  type="button"
                  onClick={() => setShowAnswer((v) => !v)}
                  className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-slate-800 cursor-pointer"
                >
                  {showAnswer ? t.hideAnswer : t.showAnswer}
                </button>
              </div>

              {showHint && (
                <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2.5 text-xs leading-relaxed text-slate-700 border border-slate-200/80">
                  <InlineMathText text={activeSession.explanation.practiceQuestion.hint} />
                </p>
              )}

              {showAnswer && (
                <p className="mt-2.5 rounded-lg bg-emerald-50 px-3 py-2.5 text-xs leading-relaxed text-emerald-950 border border-emerald-200">
                  <InlineMathText text={activeSession.explanation.practiceQuestion.answer} />
                </p>
              )}
            </section>
          )}
        </>
      )}

      {/* Recent Local History */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
            <Clock className="h-4 w-4 text-slate-500" aria-hidden="true" />
            <span>{t.recentTitle}</span>
          </div>
          {history.length > 0 && (
            <button
              type="button"
              onClick={onOpenHistoryTab}
              className="text-xs font-medium text-[#0284C7] hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.seeAllExamples}
            </button>
          )}
        </div>

        {recentItems.length === 0 ? (
          <p className="mt-3 text-xs leading-relaxed text-slate-500">{t.emptyHistory}</p>
        ) : (
          <ul className="mt-3 divide-y divide-slate-100">
            {recentItems.map((item) => {
              const isSelected = activeSession?.id === item.id;
              const itemGrade = getGradeById(item.gradeId);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectSession(item)}
                    className={`group flex w-full items-center justify-between gap-2 py-2.5 text-start transition-colors cursor-pointer ${
                      isSelected ? 'text-[#0284C7]' : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold">
                        {item.explanation.title}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500 truncate">
                        {itemGrade.shortLabel[script]} · {item.explanation.topic}
                      </div>
                    </div>
                    {isArabic ? (
                      <ChevronLeft
                        className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-slate-700"
                        aria-hidden="true"
                      />
                    ) : (
                      <ChevronRight
                        className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-slate-700"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </aside>
  );
}
