import { useState } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import type { DarijaScript } from '../types/math';
import { HERO_NOTEBOOK_IMAGE, UI_COPY } from '../data/curriculum';

interface HowItWorksViewProps {
  script: DarijaScript;
  onStartAsking: () => void;
  onOpenGradePicker: () => void;
}

export function HowItWorksView({
  script,
  onStartAsking,
  onOpenGradePicker,
}: HowItWorksViewProps) {
  const [imgError, setImgError] = useState(false);
  const isArabic = script === 'arabic';
  const t = UI_COPY[script];

  const steps = isArabic
    ? [
        {
          num: '01',
          title: 'اختار المستوى ديالك مرة وحدة',
          body: 'أول مرة كتدخل للتطبيق كيسولك شنو هو القسم ديالك (ابتدائي، إعدادي، ولا ثانوي) باش يجيب ليك الشرح والدروس اللي كتخصك بالضبط.',
        },
        {
          num: '02',
          title: 'كتب السؤال ولا صور التمرين',
          body: 'تقدر تكتب التمرين ديالك ولا تزيد صورة واضحة من الدفتر ديالك، وختار واش بغيتي الشرح بالدارجة بالحروف العربية ولا Arabizi.',
        },
        {
          num: '03',
          title: 'افهم خطوة بخطوة وجرب تمرين مشابه',
          body: 'كل حل مقسم لخطوات صغار مع القانون، نصيحة باش ما تغلطش، وتمرين صغير كتختابر بيه راسك — وكتقدر تسول أي سؤال إضافي.',
        },
      ]
    : [
        {
          num: '01',
          title: 'Khtar l’mostawa dyalk marra wa7da',
          body: 'Awl marra katdkhol l’app kaysowlek 3la l’9ism dyalk (Ibtida2i, I3dadi, wla Tanawi) bach yjib lik doros w char7 mdbotin bla zyada.',
        },
        {
          num: '02',
          title: 'Kteb so2al wla sawro men dftar',
          body: 'T9der tkteb tamrin dyalk wla tzid sora wada7a men dftar dyalk, w tkhtar wach bghiti char7 b Arabizi wla b l’7orof l’3arabiya.',
        },
        {
          num: '03',
          title: 'Fhem khatwa b khatwa w jerreb tamrin sghir',
          body: 'Kol 7el mqassem l khatwat sghar m3a l’qanoun, nasi7a bach ma tghletch, w tamrin sghir l l’ikhtibar — w t9der tsowl ay so2al idafi.',
        },
      ];

  return (
    <div
      dir={isArabic ? 'rtl' : 'ltr'}
      className={`mx-auto max-w-[1160px] px-4 py-8 sm:px-6 lg:px-8 ${isArabic ? 'arabic-prose' : ''}`}
    >
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-medium text-slate-500">{t.noLoginNote}</p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
            {t.howTitle}
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{t.howSubtitle}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStartAsking}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0284C7] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0369A1] cursor-pointer min-h-[44px]"
            >
              <span>{t.newQuestion}</span>
              {isArabic ? (
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={onOpenGradePicker}
              className="rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer min-h-[44px]"
            >
              {t.changeGrade}
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {!imgError ? (
              <img
                src={HERO_NOTEBOOK_IMAGE}
                alt="Graph paper math study notebook with compass and pencil"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-64 w-full object-cover lg:h-full"
              />
            ) : (
              <div className="flex h-64 w-full items-center justify-center bg-slate-100 lg:h-full">
                <span className="font-display text-xl font-bold text-slate-400">MathDarija</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3 clean numbered steps */}
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {steps.map((step) => (
          <div key={step.num} className="rounded-2xl border border-slate-200 bg-white p-6">
            <span className="font-mono-math text-xs font-semibold text-[#0284C7]">{step.num}</span>
            <h2 className="mt-2 font-display text-lg font-bold text-slate-900">{step.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
