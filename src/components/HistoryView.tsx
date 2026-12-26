import { useState } from 'react';
import { Trash2, ArrowRight, ArrowLeft } from 'lucide-react';
import type { DarijaScript, SavedSession } from '../types/math';
import { getGradeById, UI_COPY } from '../data/curriculum';
import { MathFormula } from './MathFormula';

interface HistoryViewProps {
  history: SavedSession[];
  script: DarijaScript;
  onSelectSession: (session: SavedSession) => void;
  onDeleteSession: (id: string) => void;
  onClearAll: () => void;
  onStartAsking: () => void;
}

export function HistoryView({
  history,
  script,
  onSelectSession,
  onDeleteSession,
  onClearAll,
  onStartAsking,
}: HistoryViewProps) {
  const [confirmingClear, setConfirmingClear] = useState(false);

  const isArabic = script === 'arabic';
  const t = UI_COPY[script];

  const formatDate = (ts: number) => {
    try {
      return new Intl.DateTimeFormat(isArabic ? 'ar-MA' : 'fr-MA', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(ts));
    } catch {
      return '';
    }
  };

  return (
    <div
      dir={isArabic ? 'rtl' : 'ltr'}
      className={`mx-auto max-w-[1000px] px-4 py-8 sm:px-6 lg:px-8 ${isArabic ? 'arabic-prose' : ''}`}
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">
            {t.recentTitle}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            {isArabic
              ? 'كل الأسئلة ديالك محفوظة غير فهاد الجهاز بوحدو، بلا حساب وبلا تسجيل.'
              : 'Kol so2alat dyalk ma7foudin ghir f had l’jihaz bohdo, bla compte w bla tsjil.'}
          </p>
        </div>

        {history.length > 0 && (
          <div className="flex items-center gap-2">
            {!confirmingClear ? (
              <button
                type="button"
                onClick={() => setConfirmingClear(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-red-300 hover:text-red-700 cursor-pointer min-h-[38px]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.clearAll}</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setConfirmingClear(false)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer min-h-[38px]"
                >
                  {t.cancel}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setConfirmingClear(false);
                  }}
                  className="rounded-lg bg-red-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-red-700 cursor-pointer min-h-[38px]"
                >
                  {t.confirmClear}
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {history.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm text-slate-600">{t.emptyHistory}</p>
          <button
            type="button"
            onClick={onStartAsking}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0284C7] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0369A1] cursor-pointer min-h-[42px]"
          >
            <span>{t.newQuestion}</span>
            {isArabic ? (
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {history.map((item) => {
            const itemGrade = getGradeById(item.gradeId);
            return (
              <article
                key={item.id}
                className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300 sm:flex-row sm:items-center sm:justify-between"
              >
                <button
                  type="button"
                  onClick={() => onSelectSession(item)}
                  className="min-w-0 flex-1 text-start cursor-pointer"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span>{itemGrade.shortLabel[script]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.explanation.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-math">{formatDate(item.createdAt)}</span>
                  </div>

                  <h2 className="mt-1.5 text-[15px] font-semibold text-slate-900">
                    {item.explanation.title}
                  </h2>

                  {item.explanation.finalAnswer && (
                    <div className="mt-2 inline-block rounded-lg border border-slate-100 bg-slate-50 px-3 py-1.5">
                      <MathFormula
                        latex={item.explanation.finalAnswer}
                        displayMode={false}
                        className="text-sm text-slate-800"
                      />
                    </div>
                  )}
                </button>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() => onSelectSession(item)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-[#0284C7] hover:text-[#0369A1] cursor-pointer min-h-[38px]"
                  >
                    <span>{isArabic ? 'فتح' : 'Fte7'}</span>
                    {isArabic ? (
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteSession(item.id)}
                    aria-label={t.deleteItem}
                    className="rounded-lg border border-slate-200 p-2 text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700 cursor-pointer min-h-[38px] min-w-[38px] flex items-center justify-center"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
