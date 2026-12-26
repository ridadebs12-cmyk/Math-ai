import { useRef, useState } from 'react';
import { Camera, Send, X, Sigma, GraduationCap, Loader2 } from 'lucide-react';
import type { DarijaScript, GradeOption, ImageAttachment } from '../types/math';
import { MATH_SYMBOLS, UI_COPY } from '../data/curriculum';
import { prepareMathImage } from '../utils/image';

interface QuestionComposerProps {
  question: string;
  image: ImageAttachment | null;
  script: DarijaScript;
  grade: GradeOption;
  isLoading: boolean;
  onChangeQuestion: (val: string) => void;
  onChangeImage: (img: ImageAttachment | null) => void;
  onChangeScript: (script: DarijaScript) => void;
  onOpenGradePicker: () => void;
  onSubmit: () => void;
  onValidationError: (msg: string) => void;
  compact?: boolean;
}

export function QuestionComposer({
  question,
  image,
  script,
  grade,
  isLoading,
  onChangeQuestion,
  onChangeImage,
  onChangeScript,
  onOpenGradePicker,
  onSubmit,
  onValidationError,
  compact = false,
}: QuestionComposerProps) {
  const [showSymbols, setShowSymbols] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const isArabic = script === 'arabic';
  const t = UI_COPY[script];

  const handleInsertSymbol = (symbol: string) => {
    const el = textareaRef.current;
    if (!el) {
      onChangeQuestion(question + symbol);
      return;
    }
    const start = el.selectionStart ?? question.length;
    const end = el.selectionEnd ?? question.length;
    const next = question.slice(0, start) + symbol + question.slice(end);
    onChangeQuestion(next);
    requestAnimationFrame(() => {
      el.focus();
      const cursor = symbol === '()' || symbol === '√(' ? start + symbol.length - 1 : start + symbol.length;
      el.setSelectionRange(cursor, cursor);
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const processed = await prepareMathImage(file);
      onChangeImage(processed);
    } catch {
      onValidationError(t.errorImageType);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!isLoading) onSubmit();
    }
  };

  return (
    <div
      dir={isArabic ? 'rtl' : 'ltr'}
      className={`rounded-2xl border border-slate-200 bg-white ${compact ? 'p-4' : 'p-5 sm:p-6'}`}
    >
      {/* Workspace control bar: exact grade button + script toggle */}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={onOpenGradePicker}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 cursor-pointer min-h-[36px] whitespace-nowrap shrink-0"
        >
          <GraduationCap className="h-3.5 w-3.5 text-[#0284C7]" aria-hidden="true" />
          <span className="font-semibold text-slate-900">{grade.shortLabel[script]}</span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span className="text-slate-500">{t.changeGrade}</span>
        </button>

        <div
          className="flex items-center gap-0.5 rounded-lg bg-slate-100 p-0.5"
          role="group"
          aria-label="Darija script"
        >
          <button
            type="button"
            onClick={() => onChangeScript('arabizi')}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              script === 'arabizi'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Arabizi
          </button>
          <button
            type="button"
            onClick={() => onChangeScript('arabic')}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              script === 'arabic'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            العربية
          </button>
        </div>
      </div>

      {/* Main question textarea */}
      <textarea
        ref={textareaRef}
        value={question}
        onChange={(e) => onChangeQuestion(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={t.placeholder}
        rows={compact ? 2 : 3}
        disabled={isLoading}
        aria-label={t.placeholder}
        className={`w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-[15px] leading-relaxed text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#0284C7] focus:bg-white focus:outline-none disabled:opacity-60 ${
          isArabic ? 'arabic-prose' : ''
        }`}
      />

      {/* Uploaded image preview */}
      {image && (
        <div className="mt-3 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-2.5">
          <img
            src={image.previewUrl}
            alt="Exercise attachment preview"
            className="h-14 w-14 rounded-lg border border-slate-200 object-cover bg-white shrink-0"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium text-slate-800">{image.name}</p>
            <p className="text-[11px] text-slate-500">
              {isArabic ? 'غادي نقراو التمرين من هاد الصورة' : 'Ghadi nqraw tamrin men had sora'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onChangeImage(null)}
            aria-label={isArabic ? 'حيد الصورة' : '7ayed sora'}
            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Quick math symbol strip */}
      {showSymbols && (
        <div
          dir="ltr"
          className="mt-3 flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-2"
        >
          {MATH_SYMBOLS.map((sym) => (
            <button
              key={sym.display}
              type="button"
              title={sym.title}
              onClick={() => handleInsertSymbol(sym.insert)}
              className="font-mono-math min-h-[34px] min-w-[36px] rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-sm font-medium text-slate-800 transition-colors hover:border-[#0284C7] hover:text-[#0284C7] cursor-pointer"
            >
              {sym.display}
            </button>
          ))}
        </div>
      )}

      {/* Footer actions */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            disabled={isLoading}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 cursor-pointer disabled:opacity-50 min-h-[40px] whitespace-nowrap shrink-0"
          >
            <Camera className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            <span>{t.uploadPhoto}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowSymbols((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer min-h-[40px] whitespace-nowrap shrink-0 ${
              showSymbols
                ? 'border-[#0284C7] bg-[#0284C7]/[0.06] text-[#0369A1]'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Sigma className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.mathSymbols}</span>
          </button>
        </div>

        <button
          type="button"
          disabled={isLoading || (!question.trim() && !image)}
          onClick={onSubmit}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0284C7] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0369A1] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 cursor-pointer min-h-[42px] whitespace-nowrap shrink-0"
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className={`h-4 w-4 ${isArabic ? 'rotate-180' : ''}`} aria-hidden="true" />
          )}
          <span>{t.submitBtn}</span>
        </button>
      </div>
    </div>
  );
}
