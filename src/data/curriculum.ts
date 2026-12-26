import type { DarijaScript, GradeId, GradeOption, LessonExample, MathLevel } from '../types/math';

export const HERO_NOTEBOOK_IMAGE = '/src/assets/images/hero_math_notebook_1798309233470.jpg';
export const EMPTY_GEOMETRY_IMAGE = '/src/assets/images/empty_stage_geometry_1798309233548.jpg';

export const CYCLES: { id: MathLevel; label: Record<DarijaScript, string>; range: Record<DarijaScript, string> }[] = [
  {
    id: 'primary',
    label: { arabizi: 'Ibtida2i', arabic: 'الابتدائي' },
    range: { arabizi: 'Men 1er l 6eme', arabic: 'من الأول للسادس' },
  },
  {
    id: 'middle',
    label: { arabizi: 'I3dadi', arabic: 'الإعدادي' },
    range: { arabizi: '1AC · 2AC · 3AC', arabic: 'الأولى · الثانية · الثالثة' },
  },
  {
    id: 'high',
    label: { arabizi: 'Tanawi / Bac', arabic: 'الثانوي / الباك' },
    range: { arabizi: 'TC · 1Bac · 2Bac', arabic: 'جذع مشترك · أولى · ثانية باك' },
  },
];

export const GRADES: GradeOption[] = [
  // Primary
  {
    id: '1_prim',
    cycle: 'primary',
    label: { arabizi: '1er Ibtida2i (CP)', arabic: 'الأول ابتدائي' },
    shortLabel: { arabizi: '1er Ibtida2i', arabic: 'الأول ابتدائي' },
    focus: { arabizi: 'L’7sab l’basit · jam3 w tar7', arabic: 'الحساب البسيط · الجمع والطرح' },
  },
  {
    id: '2_prim',
    cycle: 'primary',
    label: { arabizi: '2eme Ibtida2i (CE1)', arabic: 'الثاني ابتدائي' },
    shortLabel: { arabizi: '2eme Ibtida2i', arabic: 'الثاني ابتدائي' },
    focus: { arabizi: 'Jam3 · tar7 · jadwel darb', arabic: 'الجمع · الطرح · جدول الضرب' },
  },
  {
    id: '3_prim',
    cycle: 'primary',
    label: { arabizi: '3eme Ibtida2i (CE2)', arabic: 'الثالث ابتدائي' },
    shortLabel: { arabizi: '3eme Ibtida2i', arabic: 'الثالث ابتدائي' },
    focus: { arabizi: 'Darb · qisma · mo7it', arabic: 'الضرب · القسمة · المحيط' },
  },
  {
    id: '4_prim',
    cycle: 'primary',
    label: { arabizi: '4eme Ibtida2i (CM1)', arabic: 'الرابع ابتدائي' },
    shortLabel: { arabizi: '4eme Ibtida2i', arabic: 'الرابع ابتدائي' },
    focus: { arabizi: 'A3dad 3achariya · kosour · misa7a', arabic: 'الأعداد العشرية · الكسور · المساحة' },
  },
  {
    id: '5_prim',
    cycle: 'primary',
    label: { arabizi: '5eme Ibtida2i (CM2)', arabic: 'الخامس ابتدائي' },
    shortLabel: { arabizi: '5eme Ibtida2i', arabic: 'الخامس ابتدائي' },
    focus: { arabizi: 'Kosour · tanasobiya · nisba', arabic: 'الكسور · التناسبية · النسبة المئوية' },
  },
  {
    id: '6_prim',
    cycle: 'primary',
    label: { arabizi: '6eme Ibtida2i (Iqlimi)', arabic: 'السادس ابتدائي (الإقليمي)' },
    shortLabel: { arabizi: '6eme Ibtida2i', arabic: 'السادس ابتدائي' },
    focus: { arabizi: 'Kosour · sor3a · 7ajm · nisba', arabic: 'الكسور · السرعة · الحجم · النسبة' },
  },
  // Middle
  {
    id: '1_ac',
    cycle: 'middle',
    label: { arabizi: '1ere Année (1AC)', arabic: 'الأولى إعدادي' },
    shortLabel: { arabizi: '1AC', arabic: 'الأولى إعدادي' },
    focus: { arabizi: 'A3dad nisbiya · nachr · mo3adalat', arabic: 'الأعداد النسبية · النشر · المعادلات' },
  },
  {
    id: '2_ac',
    cycle: 'middle',
    label: { arabizi: '2eme Année (2AC)', arabic: 'الثانية إعدادي' },
    shortLabel: { arabizi: '2AC', arabic: 'الثانية إعدادي' },
    focus: { arabizi: 'A3dad jodriya · qowa · moutalat', arabic: 'الأعداد الجذرية · القوى · المثلث' },
  },
  {
    id: '3_ac',
    cycle: 'middle',
    label: { arabizi: '3eme Année (3AC · Jihawi)', arabic: 'الثالثة إعدادي (الجهوي)' },
    shortLabel: { arabizi: '3AC', arabic: 'الثالثة إعدادي' },
    focus: { arabizi: 'Jodor · motatabiqat · Fitagors · Talès', arabic: 'الجذور · المتطابقات · فيتاغورس · طاليس' },
  },
  // High School
  {
    id: 'tc',
    cycle: 'high',
    label: { arabizi: 'Tronc Commun (TC)', arabic: 'الجذع المشترك' },
    shortLabel: { arabizi: 'Tronc Commun', arabic: 'الجذع المشترك' },
    focus: { arabizi: 'Majmou3at · 7odoudiyat · dawal', arabic: 'المجموعات · الحدوديات · الدوال' },
  },
  {
    id: '1_bac',
    cycle: 'high',
    label: { arabizi: '1ere Bac (Jihawi)', arabic: 'الأولى باك (الجهوي)' },
    shortLabel: { arabizi: '1Bac', arabic: 'الأولى باك' },
    focus: { arabizi: 'Mantiq · mottataliyat · ichtiqaq', arabic: 'المنطق · المتتاليات · الاشتقاق' },
  },
  {
    id: '2_bac',
    cycle: 'high',
    label: { arabizi: '2eme Bac (Watani)', arabic: 'الثانية باك (الوطني)' },
    shortLabel: { arabizi: '2Bac', arabic: 'الثانية باك' },
    focus: { arabizi: 'Nihayat · ln w exp · takamol · 3oqadiya', arabic: 'النهايات · اللوغاريتم · التكامل · العقدية' },
  },
];

export function getGradeById(gradeId: GradeId): GradeOption {
  return GRADES.find((g) => g.id === gradeId) ?? GRADES[8]; // default 3AC fallback
}

// Curated Moroccan curriculum lessons & exercises mapped strictly to the relevant grade(s)
export const LESSON_EXAMPLES: LessonExample[] = [
  // 1_prim
  {
    id: 'p1-add',
    level: 'primary',
    grades: ['1_prim'],
    topic: { arabizi: 'Jam3', arabic: 'الجمع' },
    title: { arabizi: 'Jam3 b l’a3dad sghar', arabic: 'الجمع بالأعداد الصغيرة' },
    expression: '24 + 13 = ?',
    prompt: {
      arabizi: 'Kifach n7seb 24 + 13 b tariqa sahla?',
      arabic: 'كيفاش نحسب 24 + 13 بطريقة ساهلة؟',
    },
  },
  {
    id: 'p1-sub',
    level: 'primary',
    grades: ['1_prim'],
    topic: { arabizi: 'Tar7', arabic: 'الطرح' },
    title: { arabizi: 'Mas2ala dyal teffa7', arabic: 'مسألة ديال التفاح' },
    expression: '18 - 7 = ?',
    prompt: {
      arabizi: '3andi 18 teffa7a, klina 7. Ch7al bqa?',
      arabic: 'عندي 18 تفاحة، كلينا 7. شحال بقى؟',
    },
  },
  // 2_prim
  {
    id: 'p2-mult',
    level: 'primary',
    grades: ['2_prim'],
    topic: { arabizi: 'Darb', arabic: 'الضرب' },
    title: { arabizi: 'Fhem jadwel darb dyal 4', arabic: 'فهم جدول الضرب ديال 4' },
    expression: '4 \\times 6 = ?',
    prompt: {
      arabizi: 'Kifach n7seb 4 × 6 bla ma n7fed ghir hakkak?',
      arabic: 'كيفاش نحسب 4 × 6 بلا ما نحفظ غير هكاك؟',
    },
  },
  {
    id: 'p2-sub',
    level: 'primary',
    grades: ['2_prim'],
    topic: { arabizi: 'Tar7', arabic: 'الطرح' },
    title: { arabizi: 'Tar7 b l’i7tifad', arabic: 'الطرح بالاحتفاظ' },
    expression: '52 - 27 = ?',
    prompt: {
      arabizi: 'Kifach n7seb 52 - 27 b tariqa sahla?',
      arabic: 'كيفاش نحسب 52 - 27 بطريقة ساهلة؟',
    },
  },
  // 3_prim
  {
    id: 'p3-div',
    level: 'primary',
    grades: ['3_prim'],
    topic: { arabizi: 'Qisma', arabic: 'القسمة' },
    title: { arabizi: 'Qisma motasawiya', arabic: 'القسمة المتساوية' },
    expression: '36 \\div 4 = ?',
    prompt: {
      arabizi: 'Bghit nqsem 36 7alwa 3la 4 drari b ttasawi. Ch7al yakhod kol wa7d?',
      arabic: 'بغيت نقسم 36 حلوة على 4 دراري بالتساوي. شحال ياخذ كل واحد؟',
    },
  },
  {
    id: 'p3-perim',
    level: 'primary',
    grades: ['3_prim'],
    topic: { arabizi: 'Handasa', arabic: 'الهندسة' },
    title: { arabizi: 'Mo7it l’mostatil', arabic: 'محيط المستطيل' },
    expression: 'P = 2 \\times (8 + 5)',
    prompt: {
      arabizi: 'Mostatil toul dyalo 8 cm w l’3ard 5 cm. Chno howa l’mo7it dyalo?',
      arabic: 'مستطيل الطول ديالو 8 cm والعرض 5 cm. شنو هو المحيط ديالو؟',
    },
  },
  // 4_prim
  {
    id: 'p4-frac',
    level: 'primary',
    grades: ['4_prim'],
    topic: { arabizi: 'Kosour', arabic: 'الكسور' },
    title: { arabizi: 'Jam3 kosour b nafs l’maqam', arabic: 'جمع كسور بنفس المقام' },
    expression: '\\frac{2}{5} + \\frac{1}{5}',
    prompt: {
      arabizi: 'Chra7 liya kifach n7seb 2/5 + 1/5 b mital dyal pizza.',
      arabic: 'شرح ليا كيفاش نحسب 2/5 + 1/5 بمثال ديال بيتزا.',
    },
  },
  {
    id: 'p4-area',
    level: 'primary',
    grades: ['4_prim'],
    topic: { arabizi: 'Misa7a', arabic: 'المساحة' },
    title: { arabizi: 'Misa7a dyal mostatil', arabic: 'مساحة المستطيل' },
    expression: 'S = 12 \\times 7',
    prompt: {
      arabizi: 'Bit toulha 12 m w 3ardha 7 m. Ch7al l’misa7a dyalha?',
      arabic: 'بيت طولها 12 m وعرضها 7 m. شحال المساحة ديالها؟',
    },
  },
  // 5_prim
  {
    id: 'p5-frac-diff',
    level: 'primary',
    grades: ['5_prim'],
    topic: { arabizi: 'Kosour', arabic: 'الكسور' },
    title: { arabizi: 'Taw7id l’maqamat', arabic: 'توحيد المقامات' },
    expression: '\\frac{2}{3} + \\frac{1}{4}',
    prompt: {
      arabizi: 'Kifach n7seb 2/3 + 1/4 w nwa7ed l’maqamat?',
      arabic: 'كيفاش نحسب 2/3 + 1/4 ونوحد المقامات؟',
    },
  },
  {
    id: 'p5-prop',
    level: 'primary',
    grades: ['5_prim'],
    topic: { arabizi: 'Tanasobiya', arabic: 'التناسبية' },
    title: { arabizi: 'Jadwel tanasobiya', arabic: 'جدول التناسبية' },
    expression: '3\\text{ kg} \\to 24\\text{ DH}',
    prompt: {
      arabizi: '3 kg dyal limoun b 24 DH. Ch7al taman dyal 5 kg?',
      arabic: '3 kg ديال الليمون بـ 24 درهم. شحال ثمن ديال 5 kg؟',
    },
  },
  // 6_prim
  {
    id: 'p6-discount',
    level: 'primary',
    grades: ['6_prim'],
    topic: { arabizi: 'Nisba mi2awiya', arabic: 'النسبة المئوية' },
    title: { arabizi: 'Takhfid b nisba mi2awiya', arabic: 'التخفيض بالنسبة المئوية' },
    expression: '250 - 20\\%',
    prompt: {
      arabizi: 'Cartable b 250 DH fih takhfid dyal 20%. Ch7al ghadi ykhelles?',
      arabic: 'كارتابل بـ 250 درهم فيه تخفيض ديال 20%. شحال غادي يخلص؟',
    },
  },
  {
    id: 'p6-speed',
    level: 'primary',
    grades: ['6_prim'],
    topic: { arabizi: 'Sor3a', arabic: 'السرعة المتوسطة' },
    title: { arabizi: 'Masafa w sor3a', arabic: 'المسافة والسرعة' },
    expression: 'd = v \\times t',
    prompt: {
      arabizi: 'Tonobil mchat b 80 km/h lmoddat 2h30min. Ch7al l’masafa li qat3at?',
      arabic: 'طوموبيل مشات بـ 80 km/h لمدة ساعتين ونصف. شحال المسافة اللي قطعت؟',
    },
  },
  {
    id: 'p6-vol',
    level: 'primary',
    grades: ['6_prim'],
    topic: { arabizi: '7ajm', arabic: 'الحجم' },
    title: { arabizi: '7ajm motawazi l’mostatilat', arabic: 'حجم متوازي المستطيلات' },
    expression: 'V = 6 \\times 4 \\times 3',
    prompt: {
      arabizi: 'Chra7 liya kifach n7seb l’7ajm dyal sandoq toul 6m, 3ard 4m, irtifa3 3m.',
      arabic: 'شرح ليا كيفاش نحسب حجم صندوق طوله 6m وعرضه 4m وارتفاعه 3m.',
    },
  },
  // 1_ac
  {
    id: 'm1-rel',
    level: 'middle',
    grades: ['1_ac'],
    topic: { arabizi: 'A3dad nisbiya', arabic: 'الأعداد النسبية' },
    title: { arabizi: 'Jam3 a3dad saliba w mojaba', arabic: 'جمع أعداد سالبة وموجبة' },
    expression: '(-7) + 12 - (-4)',
    prompt: {
      arabizi: 'Kifach n7seb (-7) + 12 - (-4) bla ma nkhlet l’icharat?',
      arabic: 'كيفاش نحسب (-7) + 12 - (-4) بلا ما نخلط الإشارات؟',
    },
  },
  {
    id: 'm1-eq',
    level: 'middle',
    grades: ['1_ac'],
    topic: { arabizi: 'Mo3adalat', arabic: 'المعادلات' },
    title: { arabizi: 'Awl mo3adala b x', arabic: 'أول معادلة بـ x' },
    expression: '2x + 5 = 13',
    prompt: {
      arabizi: 'Chra7 liya kifach n7el l’mo3adala 2x + 5 = 13.',
      arabic: 'شرح ليا كيفاش نحل المعادلة 2x + 5 = 13.',
    },
  },
  {
    id: 'm1-exp',
    level: 'middle',
    grades: ['1_ac'],
    topic: { arabizi: 'Nachr', arabic: 'النشر والتعميل' },
    title: { arabizi: 'Nachr w tabsit', arabic: 'النشر والتبسيط' },
    expression: '3(x + 4) - 2x',
    prompt: {
      arabizi: 'Kifach nnchor w nbesset 3(x + 4) - 2x?',
      arabic: 'كيفاش ننشر ونبسط 3(x + 4) - 2x؟',
    },
  },
  // 2_ac
  {
    id: 'm2-pow',
    level: 'middle',
    grades: ['2_ac'],
    topic: { arabizi: 'Qowa', arabic: 'القوى' },
    title: { arabizi: 'Qawa3id dyal l’qowa', arabic: 'قواعد القوى' },
    expression: '\\frac{2^5 \\times 2^{-2}}{2^2}',
    prompt: {
      arabizi: 'Chra7 liya kifach nbesset (2^5 × 2^-2) / 2^2.',
      arabic: 'شرح ليا كيفاش نبسط (2^5 × 2^-2) / 2^2.',
    },
  },
  {
    id: 'm2-rat',
    level: 'middle',
    grades: ['2_ac'],
    topic: { arabizi: 'A3dad jodriya', arabic: 'الأعداد الجذرية' },
    title: { arabizi: 'Darb w qismat kosour', arabic: 'ضرب وقسمة الكسور' },
    expression: '\\frac{-3}{4} \\div \\frac{9}{8}',
    prompt: {
      arabizi: 'Kifach n7seb (-3/4) ÷ (9/8)?',
      arabic: 'كيفاش نحسب (-3/4) ÷ (9/8)؟',
    },
  },
  {
    id: 'm2-eq2',
    level: 'middle',
    grades: ['2_ac'],
    topic: { arabizi: 'Mo3adalat', arabic: 'المعادلات' },
    title: { arabizi: 'Mo3adala fiha x f joj jihat', arabic: 'معادلة فيها x فجوج جهات' },
    expression: '5x - 3 = 2x + 9',
    prompt: {
      arabizi: 'Kifach n7el l’mo3adala 5x - 3 = 2x + 9?',
      arabic: 'كيفاش نحل المعادلة 5x - 3 = 2x + 9؟',
    },
  },
  // 3_ac
  {
    id: 'm3-rac',
    level: 'middle',
    grades: ['3_ac'],
    topic: { arabizi: 'Jodor morabba3a', arabic: 'الجذور المربعة' },
    title: { arabizi: 'Tabsit l’jodor morabba3a', arabic: 'تبسيط الجذور المربعة' },
    expression: '\\sqrt{50} + 3\\sqrt{8} - \\sqrt{18}',
    prompt: {
      arabizi: 'Kifach nbesset √50 + 3√8 - √18 l l’jihawi?',
      arabic: 'كيفاش نبسط √50 + 3√8 - √18 للجهوي؟',
    },
  },
  {
    id: 'm3-id',
    level: 'middle',
    grades: ['3_ac'],
    topic: { arabizi: 'Motatabiqat', arabic: 'المتطابقات الهامة' },
    title: { arabizi: 'Nachr b motatabiqa hamma', arabic: 'النشر بمتطابقة هامة' },
    expression: '(2x - 3)^2',
    prompt: {
      arabizi: 'Chra7 liya kifach nnchor (2x - 3)² b l’motatabiqa hamma.',
      arabic: 'شرح ليا كيفاش ننشر (2x - 3)² بالمتطابقة الهامة.',
    },
  },
  {
    id: 'm3-pyth',
    level: 'middle',
    grades: ['3_ac'],
    topic: { arabizi: 'Fitagors', arabic: 'مبرهنة فيتاغورس' },
    title: { arabizi: '7sab l’watar f motallat qa2im', arabic: 'حساب الوتر في مثلث قائم' },
    expression: 'AB^2 + AC^2 = BC^2',
    prompt: {
      arabizi: 'ABC motallat qa2im zawiya f A, AB = 6 cm w AC = 8 cm. Ch7al toul dyal BC?',
      arabic: 'ABC مثلث قائم الزاوية في A، حيث AB = 6 cm و AC = 8 cm. شحال طول BC؟',
    },
  },
  {
    id: 'm3-sys',
    level: 'middle',
    grades: ['3_ac'],
    topic: { arabizi: 'Nadma', arabic: 'النظمة' },
    title: { arabizi: '7el nadma b tariqa sahla', arabic: 'حل نظمة بطريقة ساهلة' },
    expression: '\\begin{cases} x + y = 10 \\\\ 2x - y = 5 \\end{cases}',
    prompt: {
      arabizi: 'Kifach n7el had nadma: x + y = 10 w 2x - y = 5?',
      arabic: 'كيفاش نحل هاد النظمة: x + y = 10 و 2x - y = 5؟',
    },
  },
  // tc
  {
    id: 'h0-poly',
    level: 'high',
    grades: ['tc'],
    topic: { arabizi: '7odoudiyat', arabic: 'الحدوديات' },
    title: { arabizi: 'Ta3mil 7odoudiya', arabic: 'تعميل حدودية' },
    expression: 'x^2 - 5x + 6 = 0',
    prompt: {
      arabizi: 'Kifach n7el l’mo3adala x² - 5x + 6 = 0 b Delta?',
      arabic: 'كيفاش نحل المعادلة x² - 5x + 6 = 0 باستعمال ديلتا؟',
    },
  },
  {
    id: 'h0-inter',
    level: 'high',
    grades: ['tc'],
    topic: { arabizi: 'Majalat', arabic: 'الترتيب والمجالات' },
    title: { arabizi: 'Taqatou3 w itti7ad majalat', arabic: 'تقاطع واتحاد المجالات' },
    expression: '[-2, 5] \\cap ]1, 8]',
    prompt: {
      arabizi: 'Chra7 liya kifach nlqa [-2, 5] ∩ ]1, 8] w [-2, 5] ∪ ]1, 8].',
      arabic: 'شرح ليا كيفاش نلقى [-2, 5] ∩ ]1, 8] و [-2, 5] ∪ ]1, 8].',
    },
  },
  // 1_bac
  {
    id: 'h1-suite',
    level: 'high',
    grades: ['1_bac'],
    topic: { arabizi: 'Mottataliyat', arabic: 'المتتاليات' },
    title: { arabizi: 'Mottataliya 7isabiya', arabic: 'متتالية حسابية' },
    expression: 'u_n = u_0 + nr',
    prompt: {
      arabizi: 'u_n mottataliya 7isabiya b u_0 = 3 w r = 2. Kifach n7seb u_10 w majmou3 men u_0 l u_10?',
      arabic: 'u_n متتالية حسابية حيث u_0 = 3 و r = 2. كيفاش نحسب u_10 والمجموع من u_0 حتى u_10؟',
    },
  },
  {
    id: 'h1-deriv',
    level: 'high',
    grades: ['1_bac'],
    topic: { arabizi: 'Ichtiqaq', arabic: 'الاشتقاق' },
    title: { arabizi: '7sab l’mochtaqa f(x)', arabic: 'حساب المشتقة f\'(x)' },
    expression: 'f(x) = x^3 - 3x^2 + 4',
    prompt: {
      arabizi: 'Kifach n7seb l’mochtaqa dyal f(x) = x³ - 3x² + 4 w ndir jadwal taghayorat?',
      arabic: 'كيفاش نحسب المشتقة ديال f(x) = x³ - 3x² + 4 وندير جدول التغيرات؟',
    },
  },
  // 2_bac
  {
    id: 'h2-lim',
    level: 'high',
    grades: ['2_bac'],
    topic: { arabizi: 'Nihayat', arabic: 'النهايات' },
    title: { arabizi: 'Nihaya fiha chakl ghayr mo7addad', arabic: 'نهاية فيها شكل غير محدد' },
    expression: '\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}',
    prompt: {
      arabizi: 'Kifach n7seb lim (x² - 4) / (x - 2) melli x kayqarrab l 2?',
      arabic: 'كيفاش نحسب lim (x² - 4) / (x - 2) ملي x كيؤول لـ 2؟',
    },
  },
  {
    id: 'h2-ln',
    level: 'high',
    grades: ['2_bac'],
    topic: { arabizi: 'Logarithm ln', arabic: 'الدالة اللوغاريتمية' },
    title: { arabizi: '7el mo3adala b ln(x)', arabic: 'حل معادلة فيها ln(x)' },
    expression: '\\ln(x - 1) = 0',
    prompt: {
      arabizi: 'Kifach n7el l’mo3adala ln(x - 1) = 0 b majal ta3rif?',
      arabic: 'كيفاش نحل المعادلة ln(x - 1) = 0 مع مجموعة التعريف؟',
    },
  },
  {
    id: 'h2-int',
    level: 'high',
    grades: ['2_bac'],
    topic: { arabizi: 'Takamol', arabic: 'التكامل' },
    title: { arabizi: '7sab takamol basit', arabic: 'حساب تكامل بسيط' },
    expression: '\\int_0^2 (3x^2 + 1)\\,dx',
    prompt: {
      arabizi: 'Chra7 liya kifach n7seb takamol men 0 l 2 dyal (3x² + 1) dx.',
      arabic: 'شرح ليا كيفاش نحسب التكامل من 0 لـ 2 ديال (3x² + 1) dx.',
    },
  },
];

export const MATH_SYMBOLS: { display: string; insert: string; title: string }[] = [
  { display: '+', insert: ' + ', title: 'Jam3' },
  { display: '−', insert: ' - ', title: 'Tar7' },
  { display: '×', insert: ' × ', title: 'Darb' },
  { display: '÷', insert: ' ÷ ', title: 'Qisma' },
  { display: '=', insert: ' = ', title: 'Yosawi' },
  { display: 'x²', insert: '²', title: 'Morabba3' },
  { display: '√', insert: '√(', title: 'Jodr' },
  { display: 'a/b', insert: '/', title: 'Kasr' },
  { display: 'π', insert: 'π', title: 'Pi' },
  { display: '≤', insert: ' ≤ ', title: 'Asghar aw yosawi' },
  { display: '≥', insert: ' ≥ ', title: 'Akbar aw yosawi' },
  { display: '( )', insert: '()', title: 'Aqwas' },
];

export const UI_COPY: Record<
  DarijaScript,
  {
    navAsk: string;
    navExamples: string;
    navHistory: string;
    navHow: string;
    newQuestion: string;
    onboardingTitle: string;
    onboardingSubtitle: string;
    onboardingCta: string;
    changeGrade: string;
    heroTitle: string;
    heroSubtitle: string;
    noLoginNote: string;
    placeholder: string;
    uploadPhoto: string;
    mathSymbols: string;
    submitBtn: string;
    loadingTitle: string;
    loadingSubtitle: string;
    startersTitle: string;
    seeAllExamples: string;
    modeStepByStep: string;
    modeAllSteps: string;
    prevStep: string;
    nextStep: string;
    showFinal: string;
    finalAnswerLabel: string;
    stepWord: string;
    conceptTitle: string;
    tipTitle: string;
    practiceTitle: string;
    showHint: string;
    hideHint: string;
    showAnswer: string;
    hideAnswer: string;
    followUpTitle: string;
    followUpPlaceholder: string;
    followUpSend: string;
    followUpSuggestions: string[];
    recentTitle: string;
    emptyHistory: string;
    clearAll: string;
    confirmClear: string;
    cancel: string;
    deleteItem: string;
    examplesPageTitle: string;
    examplesPageSubtitle: string;
    showMyGradeOnly: string;
    showAllGrades: string;
    tryThis: string;
    howTitle: string;
    howSubtitle: string;
    retry: string;
    errorImageType: string;
    errorEmpty: string;
  }
> = {
  arabizi: {
    navAsk: 'Sowl',
    navExamples: 'Doros',
    navHistory: 'Tarikh',
    navHow: 'Kifach',
    newQuestion: 'So2al jdid',
    onboardingTitle: 'Chno howa l’mostawa dirasi dyalk?',
    onboardingSubtitle:
      'Khtar l’9ism dyalk bach nchra7 lik l’math b darija 3la qed mostawak, w njib lik ghir doros li khtassek bla zyada.',
    onboardingCta: 'Bda daba',
    changeGrade: 'Beddel l’mostawa',
    heroTitle: 'Sowl l’math, nfehmo b darija.',
    heroSubtitle:
      'Kteb ay tamrin wla sawro men dftar dyalk. Ghadi nchra7 lik khatwa b khatwa bla tsjil dokhol.',
    noLoginNote: 'Bla compte · Bla tsjil dokhol · Kolchi kaybqa f jihazeck',
    placeholder: 'Matal: Kifach n7el l’mo3adala 2x + 5 = 13?',
    uploadPhoto: 'Zid sora',
    mathSymbols: 'Romouz',
    submitBtn: 'Chra7 liya',
    loadingTitle: 'Kanssowbo lik char7...',
    loadingSubtitle: 'Kankhaddmo l’khatwat b darija 3la qed mostawak.',
    startersTitle: 'Doros w tamarin dyal mostawak',
    seeAllExamples: 'Chof kolchi',
    modeStepByStep: 'Khatwa b khatwa',
    modeAllSteps: 'Kolchi marra wa7da',
    prevStep: 'Li qbel',
    nextStep: 'L’khatwa jaya',
    showFinal: 'Chof l’jawab',
    finalAnswerLabel: 'L’jawab niha2i',
    stepWord: 'Khatwa',
    conceptTitle: 'L’qanoun / L’fikra',
    tipTitle: '7di rasek men had l’ghalat',
    practiceTitle: 'Tamrin sghir lik',
    showHint: 'Talmi7',
    hideHint: 'Khbi talmi7',
    showAnswer: 'Chof l’jawab',
    hideAnswer: 'Khbi l’jawab',
    followUpTitle: 'Bghiti tfhem kter?',
    followUpPlaceholder: 'Sowl ay 7aja ma fhemtihach f had char7...',
    followUpSend: 'Sowl',
    followUpSuggestions: [
      'Ma fhemtch l’khatwa l’akhira',
      '3tini tariqa ashal',
      '3lach beddelna l’ichara?',
    ],
    recentTitle: 'Akher so2alat dyalk',
    emptyHistory: 'Mazal ma sowlti 7ta chi so2al. Bda b awal tamrin!',
    clearAll: 'Mse7 kolchi',
    confirmClear: 'Met2aked? Mse7',
    cancel: 'Lghi',
    deleteItem: 'Mse7',
    examplesPageTitle: 'Doros w tamarin mdbotin',
    examplesPageSubtitle: 'Khtar ay tamrin bach ychra7 lik l’app khatwa b khatwa b darija.',
    showMyGradeOnly: 'Ghir mostaway',
    showAllGrades: 'Kol l’mostawayat',
    tryThis: 'Chra7 hada',
    howTitle: 'Kifach khddama MathDarija?',
    howSubtitle: 'App sahla bach ay tilmid ydkhol w ysta3melha nichan bla compte w bla tsjil.',
    retry: '3awed jerreb',
    errorImageType: 'Khtar sora JPG, PNG wla WebP.',
    errorEmpty: 'Kteb so2al dyalk wla zid sora dyal tamrin.',
  },
  arabic: {
    navAsk: 'سول',
    navExamples: 'الدروس',
    navHistory: 'التاريخ',
    navHow: 'كيفاش',
    newQuestion: 'سؤال جديد',
    onboardingTitle: 'شنو هو المستوى الدراسي ديالك؟',
    onboardingSubtitle:
      'اختار القسم ديالك باش نشرح ليك الماط بالدارجة على قد مستواك، ونجيب ليك غير الدروس اللي كتخصك بلا زيادة.',
    onboardingCta: 'بدا دابا',
    changeGrade: 'بدل المستوى',
    heroTitle: 'سول الماط، نفهمو بالدارجة.',
    heroSubtitle:
      'كتب أي تمرين ولا صورو من الدفتر ديالك. غادي نشرح ليك خطوة بخطوة بلا تسجيل دخول.',
    noLoginNote: 'بلا حساب · بلا تسجيل دخول · كلشي كيبقى فجهازك',
    placeholder: 'مثال: كيفاش نحل المعادلة 2x + 5 = 13؟',
    uploadPhoto: 'زيد صورة',
    mathSymbols: 'رموز',
    submitBtn: 'شرح ليا',
    loadingTitle: 'كنوجد ليك الشرح...',
    loadingSubtitle: 'كنقادو الخطوات بالدارجة على قد مستواك.',
    startersTitle: 'دروس وتمارين ديال مستواك',
    seeAllExamples: 'شوف كلشي',
    modeStepByStep: 'خطوة بخطوة',
    modeAllSteps: 'كلشي مرة وحدة',
    prevStep: 'اللي قبل',
    nextStep: 'الخطوة الجاية',
    showFinal: 'شوف الجواب',
    finalAnswerLabel: 'الجواب النهائي',
    stepWord: 'خطوة',
    conceptTitle: 'القانون / الفكرة',
    tipTitle: 'حضي راسك من هاد الغلط',
    practiceTitle: 'تمرين صغير ليك',
    showHint: 'تلميح',
    hideHint: 'خبي التلميح',
    showAnswer: 'شوف الجواب',
    hideAnswer: 'خبي الجواب',
    followUpTitle: 'بغيتي تفهم أكثر؟',
    followUpPlaceholder: 'سول أي حاجة ما فهمتيهاش فهاد الشرح...',
    followUpSend: 'سول',
    followUpSuggestions: [
      'ما فهمتش الخطوة الأخيرة',
      'عطيني طريقة أسهل',
      'علاش بدلنا الإشارة؟',
    ],
    recentTitle: 'آخر الأسئلة ديالك',
    emptyHistory: 'مازال ما سولتي حتى شي سؤال. بدا بأول تمرين!',
    clearAll: 'مسح كلشي',
    confirmClear: 'متأكد؟ مسح',
    cancel: 'إلغاء',
    deleteItem: 'مسح',
    examplesPageTitle: 'دروس وتمارين مضبوطة',
    examplesPageSubtitle: 'اختار أي تمرين باش يشرحو ليك التطبيق خطوة بخطوة بالدارجة.',
    showMyGradeOnly: 'غير مستواي',
    showAllGrades: 'كل المستويات',
    tryThis: 'شرح هذا',
    howTitle: 'كيفاش خدامة MathDarija؟',
    howSubtitle: 'تطبيق ساهل باش أي تلميذ يدخل ويستعملو نيشان بلا حساب وبلا تسجيل.',
    retry: 'عاود جرب',
    errorImageType: 'اختار صورة JPG أو PNG أو WebP.',
    errorEmpty: 'كتب السؤال ديالك ولا زيد صورة ديال التمرين.',
  },
};
