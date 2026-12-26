import { useState } from 'react';
import { ArrowRight, ArrowLeft, Check } from 'lucide-react';
import type { DarijaScript, GradeId, MathLevel } from '../types/math';
import { CYCLES, GRADES, HERO_NOTEBOOK_IMAGE, UI_COPY } from '../data/curriculum';

interface OnboardingViewProps {
  initialScript: DarijaScript;
  initialGradeId?: GradeId;
  onChangeScript: (script: DarijaScript) => void;
  onComplete: (gradeId: GradeId, cycle: MathLevel) => void;
}

export function OnboardingView({
  initialScript,
  initialGradeId,
  onChangeScript,
  onComplete,
}: OnboardingViewProps) {
  const initialGrade = initialGradeId ? GRADES.find((g) => g.id === initialGradeId) : undefined;
  const [selectedCycle, setSelectedCycle] = useState<MathLevel>(initialGrade?.cycle ?? 'middle');
  const [selectedGrade, setSelectedGrade] = useState<GradeId | null>(initialGrade?.id ?? null);
  const [imageError, setImageError] = useState(false);

  const isArabic = initialScript === 'arabic';
  const t = UI_COPY[initialScript];
  const cycleGrades = GRADES.filter((g) => g.cycle === selectedCycle);

  const handleCycleClick = (cycle: MathLevel) => {
    setSelectedCycle(cycle);
    if (selectedGrade) {
      const stillInCycle = GRADES.some((g) => g.id === selectedGrade && g.cycle === cycle);
      if (!stillInCycle) setSelectedGrade(null);
    }
  };

  const handleContinue = () => {
    if (!selectedGrade) return;
    onComplete(selectedGrade, selectedCycle);
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] bg-graph-paper flex flex-col">
      {/* Minimal clean header row */}
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8 py-5">
        <span className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
          MathDarija
        </span>

        {/* Interactive script switcher */}
        <div
          className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1"
          role="group"
          aria-label="Language script"
        >
          <button
            type="button"
            onClick={() => onChangeScript('arabizi')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              initialScript === 'arabizi'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Arabizi
          </button>
          <button
            type="button"
            onClick={() => onChangeScript('arabic')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              initialScript === 'arabic'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            العربية
          </button>
        </div>
      </div>

      {/* Balanced 2-column onboarding split */}
      <div className="mx-auto flex w-full max-w-[1200px] flex-1 items-center px-4 pb-12 pt-4 sm:px-6 lg:px-8">
        <div className="grid w-full grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Selection Panel */}
          <section
            dir={isArabic ? 'rtl' : 'ltr'}
            className={`lg:col-span-7 flex flex-col justify-center rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 ${
              isArabic ? 'arabic-prose' : ''
            }`}
          >
            <p className="text-xs font-medium text-slate-500">
              {t.noLoginNote}
            </p>

            <h1 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.65rem)] font-bold leading-[1.15] tracking-tight text-slate-900 text-balance">
              {t.onboardingTitle}
            </h1>

            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-slate-600">
              {t.onboardingSubtitle}
            </p>

            {/* Step 1: Cycle segmented tabs */}
            <div className="mt-8">
              <div className="mb-2.5 text-xs font-semibold text-slate-700">
                {isArabic ? '1. اختار السلك الدراسي' : '1. Khtar silak dirasi'}
              </div>
              <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-100 p-1">
                {CYCLES.map((cycle) => {
                  const active = selectedCycle === cycle.id;
                  return (
                    <button
                      key={cycle.id}
                      type="button"
                      onClick={() => handleCycleClick(cycle.id)}
                      className={`rounded-lg px-2 py-2.5 text-center transition-all cursor-pointer min-h-[44px] ${
                        active
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <div className="text-sm font-semibold whitespace-nowrap truncate">
                        {cycle.label[initialScript]}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500 whitespace-nowrap truncate hidden sm:block">
                        {cycle.range[initialScript]}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Exact Grade Picker */}
            <div className="mt-6">
              <div className="mb-2.5 text-xs font-semibold text-slate-700">
                {isArabic ? '2. اختار القسم ديالك بالضبط' : '2. Khtar l’9ism dyalk b debt'}
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {cycleGrades.map((grade) => {
                  const isSelected = selectedGrade === grade.id;
                  return (
                    <button
                      key={grade.id}
                      type="button"
                      onClick={() => setSelectedGrade(grade.id)}
                      className={`group flex items-start justify-between gap-3 rounded-xl border p-4 text-start transition-all cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                        isSelected
                          ? 'border-[#0284C7] bg-[#0284C7]/[0.05]'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="min-w-0">
                        <div
                          className={`text-sm font-semibold ${
                            isSelected ? 'text-[#0369A1]' : 'text-slate-900'
                          }`}
                        >
                          {grade.label[initialScript]}
                        </div>
                        <div className="mt-1 text-xs text-slate-500 leading-snug">
                          {grade.focus[initialScript]}
                        </div>
                      </div>
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isSelected
                            ? 'border-[#0284C7] bg-[#0284C7] text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                        aria-hidden="true"
                      >
                        {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action footer */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
              <div className="text-xs text-slate-500">
                {selectedGrade
                  ? isArabic
                    ? `اختاريتي: ${GRADES.find((g) => g.id === selectedGrade)?.label.arabic}`
                    : `Khtariti: ${GRADES.find((g) => g.id === selectedGrade)?.label.arabizi}`
                  : isArabic
                    ? 'اختار القسم باش تكمل'
                    : 'Khtar l’9ism bach tkemmel'}
              </div>
              <button
                type="button"
                disabled={!selectedGrade}
                onClick={handleContinue}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0284C7] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0369A1] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 cursor-pointer min-h-[44px] whitespace-nowrap shrink-0"
              >
                <span>{t.onboardingCta}</span>
                {isArabic ? (
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </section>

          {/* Editorial visual panel matching height */}
          <aside className="lg:col-span-5 flex">
            <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-white flex flex-col">
              {!imageError ? (
                <img
                  src={HERO_NOTEBOOK_IMAGE}
                  alt="Graph paper math notebook with compass, ruler, and geometric drawings"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-64 w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-64 w-full flex-1 items-center justify-center bg-gradient-to-br from-slate-100 via-sky-50 to-slate-200 lg:h-full">
                  <svg
                    className="h-24 w-24 text-[#0284C7]/60"
                    viewBox="0 0 100 100"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="50" cy="50" r="36" />
                    <polygon points="50,14 82,72 18,72" />
                    <line x1="50" y1="14" x2="50" y2="72" strokeDasharray="3 3" />
                  </svg>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-6 pt-16">
                <div
                  dir={isArabic ? 'rtl' : 'ltr'}
                  className={`text-white ${isArabic ? 'arabic-prose' : ''}`}
                >
                  <p className="text-sm font-semibold leading-snug">
                    {isArabic
                      ? 'كل تلميذ كياخذ الشرح والدروس اللي كتخص القسم ديالو بالضبط.'
                      : 'Kol tilmid kayakhod char7 w doros li khtassen b l’9ism dyalo b debt.'}
                  </p>
                  <p className="mt-1 text-xs text-slate-200">
                    {isArabic
                      ? 'تقدر تبدل المستوى ديالك فأي وقت بضغطة وحدة.'
                      : 'T9der tbeddel l’mostawa dyalk f ay waqt b daghta wa7da.'}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
