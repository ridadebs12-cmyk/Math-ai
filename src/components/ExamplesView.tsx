import { useState } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import type { DarijaScript, GradeOption, LessonExample, MathLevel } from '../types/math';
import { CYCLES, LESSON_EXAMPLES, UI_COPY } from '../data/curriculum';
import { MathFormula } from './MathFormula';

interface ExamplesViewProps {
  script: DarijaScript;
  grade: GradeOption;
  onSelectExample: (example: LessonExample) => void;
  onOpenGradePicker: () => void;
}

export function ExamplesView({
  script,
  grade,
  onSelectExample,
  onOpenGradePicker,
}: ExamplesViewProps) {
  const [scope, setScope] = useState<'my_grade' | 'all'>('my_grade');
  const [cycleFilter, setCycleFilter] = useState<'all' | MathLevel>('all');

  const isArabic = script === 'arabic';
  const t = UI_COPY[script];

  const myGradeExamples = LESSON_EXAMPLES.filter((ex) => ex.grades.includes(grade.id));
  const filteredExamples =
    scope === 'my_grade'
      ? myGradeExamples
      : cycleFilter === 'all'
        ? LESSON_EXAMPLES
        : LESSON_EXAMPLES.filter((ex) => ex.level === cycleFilter);

  return (
    <div
      dir={isArabic ? 'rtl' : 'ltr'}
      className={`mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8 ${isArabic ? 'arabic-prose' : ''}`}
    >
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs text-slate-500">
            {grade.label[script]} ·{' '}
            <button
              type="button"
              onClick={onOpenGradePicker}
              className="font-medium text-[#0284C7] hover:underline cursor-pointer"
            >
              {t.changeGrade}
            </button>
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900">
            {t.examplesPageTitle}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">{t.examplesPageSubtitle}</p>
        </div>

        {/* Scope segmented control: defaults strictly to learner's selected grade */}
        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 self-start md:self-auto">
          <button
            type="button"
            onClick={() => setScope('my_grade')}
            className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              scope === 'my_grade'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.showMyGradeOnly} ({myGradeExamples.length})
          </button>
          <button
            type="button"
            onClick={() => setScope('all')}
            className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              scope === 'all'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.showAllGrades}
          </button>
        </div>
      </div>

      {/* Secondary cycle filter only shown when browsing all grades */}
      {scope === 'all' && (
        <div className="mt-5 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCycleFilter('all')}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              cycleFilter === 'all'
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
            }`}
          >
            {isArabic ? 'الكل' : 'Kolchi'}
          </button>
          {CYCLES.map((cycle) => (
            <button
              key={cycle.id}
              type="button"
              onClick={() => setCycleFilter(cycle.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                cycleFilter === cycle.id
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              {cycle.label[script]}
            </button>
          ))}
        </div>
      )}

      {/* Grid of lesson exercise cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredExamples.map((example) => (
          <button
            key={example.id}
            type="button"
            onClick={() => onSelectExample(example)}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-start transition-colors hover:border-[#0284C7] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
          >
            <div>
              <div className="text-xs text-slate-500">
                {example.topic[script]}
              </div>
              <h2 className="mt-1.5 text-[15px] font-semibold text-slate-900 group-hover:text-[#0369A1]">
                {example.title[script]}
              </h2>

              <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-4">
                <MathFormula latex={example.expression} displayMode className="text-slate-900" />
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-600">
                {example.prompt[script]}
              </p>
            </div>

            <div className="mt-5 flex items-center gap-1.5 border-t border-slate-100 pt-3.5 text-xs font-semibold text-[#0284C7]">
              <span>{t.tryThis}</span>
              {isArabic ? (
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
              ) : (
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
