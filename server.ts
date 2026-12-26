import express from 'express';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-helium';

type MathLevel = 'primary' | 'middle' | 'high';
type DarijaScript = 'arabizi' | 'arabic';

interface ImagePayload {
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  data: string;
}

interface FollowUpHistoryItem {
  role: 'user' | 'assistant';
  text: string;
  formula?: string;
}

const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_BASE64_LENGTH = 6 * 1024 * 1024; // ~4.5 MB decoded image
const MAX_QUESTION_LENGTH = 2000;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const err = new Error('MISSING_API_KEY');
    throw err;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

const GRADE_DESCRIPTIONS: Record<string, string> = {
  // Primary (Ibtida2i)
  '1_prim': 'Moroccan 1st Grade Primary (الأول ابتدائي / CP). Focus strictly on counting, basic addition/subtraction up to 99, simple comparisons, and basic shapes. Use concrete everyday examples (apples, candies, dirhams). No multiplication/division/fractions.',
  '2_prim': 'Moroccan 2nd Grade Primary (الثاني ابتدائي / CE1). Addition/subtraction up to 999, intro to multiplication tables (2-5), simple word problems, measuring length/time.',
  '3_prim': 'Moroccan 3rd Grade Primary (الثالث ابتدائي / CE2). Multiplication tables, basic division, simple fractions discovery, perimeter of rectangle/square, units (m, cm, kg, g).',
  '4_prim': 'Moroccan 4th Grade Primary (الرابع ابتدائي / CM1). Multi-digit multiplication/division, decimal numbers, basic fractions addition/comparison, area of rectangle/square, angles.',
  '5_prim': 'Moroccan 5th Grade Primary (الخامس ابتدائي / CM2). Operations with decimals and fractions, proportionality (tableaux de proportionnalité), percentages basics, triangles & circles, surface areas.',
  '6_prim': 'Moroccan 6th Grade Primary (السادس ابتدائي / 6ème — الامتحان الإقليمي). Fractions & decimals operations, percentages & discounts, speed/distance/time, scale (échelle), volume (cube, pavé droit, cylindre), proportionality.',
  // Middle (I3dadi)
  '1_ac': 'Moroccan 1st Year Middle School (الأولى إعدادي / 1AC). Signed/relative numbers (nombres relatifs), fractions, literal calculation & expanding/factoring, simple 1st-degree equations, angles & triangles, central symmetry, parallelogram.',
  '2_ac': 'Moroccan 2nd Year Middle School (الثانية إعدادي / 2AC). Rational numbers, powers (puissances), literal calculation & notable identities basics, equations, inequalities/order, triangle remarkable lines, right triangle & circle, vectors & translation basics.',
  '3_ac': 'Moroccan 3rd Year Middle School (الثالثة إعدادي / 3AC — الامتحان الجهوي). Square roots (racines carrées), notable identities (identités remarquables), powers, order & operations, equations & inequalities, systems of equations (systèmes), linear & affine functions, Pythagoras, Thales, trigonometry (sin/cos/tan), vectors & coordinates, solid geometry.',
  // High School (Tanawi)
  'tc': 'Moroccan Common Core High School (الجذع المشترك / Tronc Commun). Arithmetic in N, sets & intervals, order in R, equations/inequalities/systems, polynomials, vectors & straight line in the plane, trigonometry (circle), functions basics & parabolas/hyperbolas.',
  '1_bac': 'Moroccan 1st Year Bac (أولى باك / 1Bac — الجهوي). Logic, numerical functions & variations, sequences (suites numériques), limits & continuity intro, derivatives (dérivation), barycenter, dot product (produit scalaire), trigonometry formulas, counting/combinatorics (dénombrement).',
  '2_bac': 'Moroccan 2nd Year Bac (ثانية باك / 2Bac — الامتحان الوطني). Limits & continuity, differentiability & function study (branches infinies, asymptotes), logarithmic & exponential functions (ln, exp), primitives & integrals, sequences & limits, complex numbers (nombres complexes), differential equations, probability, geometry in space.',
};

function getLevelGuidance(level: MathLevel, gradeId?: string): string {
  if (gradeId && GRADE_DESCRIPTIONS[gradeId]) {
    return `Exact Moroccan curriculum grade: ${GRADE_DESCRIPTIONS[gradeId]}\nSTRICT SCOPE RULE: Stay strictly within this grade's level and methods. Do NOT introduce advanced theorems or shortcuts from higher grades that this student has not studied yet.`;
  }
  switch (level) {
    case 'primary':
      return 'Student level: Moroccan Primary School (Ibtida2i, ages 6-12). Use very simple, encouraging, concrete everyday examples (like apples, dirhams, pizzas, candies). Keep steps super small and crystal clear.';
    case 'middle':
      return 'Student level: Moroccan Middle School / Collège (I3dadi, ages 12-15). Balance friendly intuitive Darija with accurate school math terms (fractions, equations, Pythagoras, Thales, powers, proportionalité).';
    case 'high':
      return 'Student level: Moroccan High School / Lycée / Bac (Tanawi, ages 15-18). Keep the explanation warm and natural in Darija while staying mathematically rigorous (functions, limits, derivatives, integrals, probability, vectors, complex numbers).';
  }
}

function getScriptGuidance(script: DarijaScript): string {
  if (script === 'arabic') {
    return `LANGUAGE RULE (CRITICAL): Write ALL explanations, titles, labels, tips, hints, and text strictly in Moroccan Darija using ARABIC SCRIPT (الدارجة المغربية بالحروف العربية).
Examples of natural Moroccan Darija in Arabic script: "دبا غادي نقلبو على قيمة x", "ديما ملي كنحولو شي عدد للجهة الأخرى كنبدلو ليه الإشارة", "مزيان! الجواب النهائي هو:".
Do NOT write English or French paragraphs (you may briefly mention standard Moroccan school term in parentheses like المعادلة or المشتقة when helpful).
Write mathematical expressions strictly in clean LaTeX using standard symbols and Western digits (0-9) inside the formula fields and wrapped in $...$ if placed inside prose.`;
  }
  return `LANGUAGE RULE (CRITICAL): Write ALL explanations, titles, labels, tips, hints, and text strictly in Moroccan Darija using LATIN SCRIPT / Arabizi (7orof latiniya with numbers 3, 7, 9, 5, 2 where natural).
Examples of natural Moroccan Darija in Arabizi: "Daba ghadi n9allbo 3la l'9ima dyal x", "Melli kan7owlo chi 3adad l'jiha l'okhra, kanbeddlo lih l'ichara", "Mzyan! L'jawab niha2i howa:".
Avoid English/French paragraphs (you may briefly keep familiar Moroccan math terms like fraction, racine, dérivée when clearer for students).
Write mathematical expressions strictly in clean LaTeX using standard Western digits (0-9) inside the formula fields and wrapped in $...$ if placed inside prose.`;
}

function buildExplainSystemInstruction(level: MathLevel, script: DarijaScript, gradeId?: string): string {
  return `You are MathDarija, a patient, warm, brilliant Moroccan math tutor helping students understand mathematics step by step.
${getLevelGuidance(level, gradeId)}
${getScriptGuidance(script)}

TEACHING STYLE:
- Never dump a wall of text. Break the solution into logical, bite-sized steps (usually 2 to 6 steps).
- Explain the "why" behind each step like a supportive older brother/sister or great Moroccan teacher sitting beside the student.
- Double-check all arithmetic and algebraic manipulations carefully before producing the final answer!
- If an image is provided, first read the exact mathematical problem from the image accurately and write it into "detectedQuestion". If no image is provided, copy or clean up the user's question into "detectedQuestion".
- If the image or question is NOT math-related or is unreadable, still return valid JSON explaining kindly in Darija that you need a clear math question or clearer photo, with 1 short step explaining what to do next and empty formula fields.
- Inside "formula" fields, output pure LaTeX WITHOUT surrounding $ signs (example: "2x + 5 = 13" or "\\frac{2}{3} + \\frac{1}{4} = \\frac{11}{12}").
- Inside prose strings ("explanation", "concept", "tip", "hint"), wrap short inline math in single dollar signs like "$x = 4$" so it renders cleanly.`;
}

function parseJsonSafe<T>(raw: string | undefined): T | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  try {
    return JSON.parse(trimmed) as T;
  } catch {
    const start = trimmed.indexOf('{');
    const end = trimmed.lastIndexOf('}');
    if (start !== -1 && end > start) {
      try {
        return JSON.parse(trimmed.slice(start, end + 1)) as T;
      } catch {
        return null;
      }
    }
    return null;
  }
}

function normalizeLevel(value: unknown): MathLevel {
  if (value === 'primary' || value === 'middle' || value === 'high') {
    return value;
  }
  return 'middle';
}

function normalizeScript(value: unknown): DarijaScript {
  return value === 'arabic' ? 'arabic' : 'arabizi';
}

function handleApiError(res: express.Response, error: unknown, script: DarijaScript) {
  const errObj = error as { message?: string; status?: number; code?: string };
  const msg = String(errObj?.message || '');
  const status = typeof errObj?.status === 'number' ? errObj.status : 500;

  if (msg === 'MISSING_API_KEY') {
    return res.status(503).json({
      error:
        script === 'arabic'
          ? 'السيرفر مازال ما مضبوطش بمفتاح API. خاصو يتزاد فـ Settings > Secrets.'
          : 'L’app mazal ma fihaach API key m’configuriya f Settings > Secrets.',
    });
  }

  if (status === 429 || msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
    return res.status(429).json({
      error:
        script === 'arabic'
          ? 'كاين ضغط كبير دابا. تسنى شوية وعاود جرب.'
          : 'Kayn daght kbir daba. Tsenna chwiya w 3awed jerreb.',
    });
  }

  if (
    status === 401 ||
    status === 403 ||
    msg.includes('PERMISSION_DENIED') ||
    msg.includes('API_KEY_INVALID')
  ) {
    return res.status(403).json({
      error:
        script === 'arabic'
          ? 'مشكل فمفتاح API. تأكد منو فـ Settings > Secrets.'
          : 'Mochkil f l’API key. T2akked menha f Settings > Secrets.',
    });
  }

  console.error('Gemini API error:', msg);
  return res.status(502).json({
    error:
      script === 'arabic'
        ? 'وقع مشكل فالاتصال. عاود جرب من بعد ثواني قليلة.'
        : 'Wqa3 mochil f l’ittisal. 3awed jerreb mn ba3d tawani qlila.',
  });
}

const explainSchema = {
  type: 'object',
  properties: {
    detectedQuestion: {
      type: 'string',
      description: 'The exact math question being solved (extracted from image if uploaded, or cleaned user prompt).',
    },
    title: {
      type: 'string',
      description: 'Short, friendly 3-7 word title in Moroccan Darija describing the problem.',
    },
    topic: {
      type: 'string',
      description: 'Short math topic name in Moroccan Darija (e.g., Mo3adalat, Kosour, Handasa / المعادلات، الكسور، الهندسة).',
    },
    concept: {
      type: 'string',
      description: 'One clear sentence in Moroccan Darija explaining the core rule or idea used here.',
    },
    steps: {
      type: 'array',
      description: '2 to 6 clear sequential solution steps.',
      items: {
        type: 'object',
        properties: {
          stepNumber: { type: 'integer' },
          label: {
            type: 'string',
            description: 'Short action heading for this step in Moroccan Darija (3-6 words).',
          },
          formula: {
            type: 'string',
            description: 'Pure LaTeX equation or math expression for this step WITHOUT surrounding $ signs. Leave empty string if purely conceptual.',
          },
          explanation: {
            type: 'string',
            description: 'Friendly, concise step explanation in Moroccan Darija. Wrap short inline math in $...$.',
          },
        },
        required: ['stepNumber', 'label', 'formula', 'explanation'],
      },
    },
    finalAnswer: {
      type: 'string',
      description: 'Pure LaTeX expression of the final answer WITHOUT surrounding $ signs.',
    },
    finalAnswerNote: {
      type: 'string',
      description: 'One encouraging sentence in Moroccan Darija summarizing the final result.',
    },
    tip: {
      type: 'string',
      description: 'Practical memory trick or common mistake warning in Moroccan Darija.',
    },
    practiceQuestion: {
      type: 'object',
      properties: {
        question: {
          type: 'string',
          description: 'A similar short bonus exercise in Moroccan Darija (use $...$ for math).',
        },
        hint: {
          type: 'string',
          description: 'A tiny nudge/hint in Moroccan Darija without giving away the answer.',
        },
        answer: {
          type: 'string',
          description: 'Short answer and quick explanation in Moroccan Darija (use $...$ for math).',
        },
      },
      required: ['question', 'hint', 'answer'],
    },
  },
  required: [
    'detectedQuestion',
    'title',
    'topic',
    'concept',
    'steps',
    'finalAnswer',
    'finalAnswerNote',
    'tip',
    'practiceQuestion',
  ],
};

const followUpSchema = {
  type: 'object',
  properties: {
    answer: {
      type: 'string',
      description: 'Clear, encouraging, direct answer in Moroccan Darija (2-4 concise sentences). Wrap inline math in $...$.',
    },
    formula: {
      type: 'string',
      description: 'Optional single pure LaTeX equation or expression illustrating the answer (WITHOUT surrounding $ signs). Empty string if not needed.',
    },
  },
  required: ['answer', 'formula'],
};

const app = express();
app.use(express.json({ limit: '8mb' }));

// Allow requests from standalone Capacitor Android builds and optional ALLOWED_ORIGIN
const ALLOWED_ORIGINS = new Set([
  'https://localhost',
  'http://localhost',
  'capacitor://localhost',
  ...(process.env.ALLOWED_ORIGIN ? [process.env.ALLOWED_ORIGIN.replace(/\/+$/, '')] : []),
]);

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/explain', async (req, res) => {
  const script = normalizeScript(req.body?.script);
  const level = normalizeLevel(req.body?.level);
  const gradeId =
    typeof req.body?.gradeId === 'string' && req.body.gradeId in GRADE_DESCRIPTIONS
      ? req.body.gradeId
      : undefined;
  const rawQuestion = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
  const rawImage = req.body?.image as Partial<ImagePayload> | undefined;

  if (rawQuestion.length > MAX_QUESTION_LENGTH) {
    return res.status(400).json({
      error:
        script === 'arabic'
          ? 'السؤال طويل بزاف. حاول تقصرو شوية.'
          : 'So2al twil bzaf. 7awel tqessro chwiya.',
    });
  }

  let validatedImage: ImagePayload | null = null;
  if (rawImage && typeof rawImage === 'object') {
    const mime = typeof rawImage.mimeType === 'string' ? rawImage.mimeType : '';
    const data = typeof rawImage.data === 'string' ? rawImage.data : '';
    if (!ALLOWED_IMAGE_TYPES.has(mime) || !data || data.length > MAX_BASE64_LENGTH) {
      return res.status(400).json({
        error:
          script === 'arabic'
            ? 'الصورة غير صالحة أو كبيرة بزاف. ستعمل صورة JPG أو PNG.'
            : 'Sora machi sal7a wla kbira bzaf. Sta3mel sora JPG wla PNG.',
      });
    }
    validatedImage = {
      mimeType: mime as ImagePayload['mimeType'],
      data,
    };
  }

  if (!rawQuestion && !validatedImage) {
    return res.status(400).json({
      error:
        script === 'arabic'
          ? 'كتب السؤال ديالك أو زيد صورة ديال التمرين باش نشرح لك.'
          : 'Kteb so2al dyalk wla zid sora dyal tamrin bach nchra7 lik.',
    });
  }

  try {
    const ai = getAiClient();
    const promptText = rawQuestion
      ? `Solve and explain this math problem step by step in Moroccan Darija:\n${rawQuestion}`
      : 'Read the math problem from the attached image carefully, then solve and explain it step by step in Moroccan Darija.';

    const input = validatedImage
      ? [
          {
            type: 'image' as const,
            mime_type: validatedImage.mimeType,
            data: validatedImage.data,
          },
          {
            type: 'text' as const,
            text: promptText,
          },
        ]
      : promptText;

    const interaction = await ai.interactions.create({
      model: MODEL_NAME,
      input,
      system_instruction: buildExplainSystemInstruction(level, script, gradeId),
      generation_config: {
        thinking_level: 'high',
      },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: explainSchema,
      },
      store: false,
    });

    const parsed = parseJsonSafe<Record<string, unknown>>(interaction.output_text);
    if (!parsed || !Array.isArray(parsed.steps) || parsed.steps.length === 0) {
      return res.status(502).json({
        error:
          script === 'arabic'
            ? 'ما قدرتش نقاد الشرح مزيان هاد المرة. عاود جرب السؤال.'
            : 'Ma qdertch nqad char7 mzyan had l’marra. 3awed jerreb so2al.',
      });
    }

    return res.json({ explanation: parsed });
  } catch (error) {
    return handleApiError(res, error, script);
  }
});

app.post('/api/followup', async (req, res) => {
  const script = normalizeScript(req.body?.script);
  const level = normalizeLevel(req.body?.level);
  const gradeId =
    typeof req.body?.gradeId === 'string' && req.body.gradeId in GRADE_DESCRIPTIONS
      ? req.body.gradeId
      : undefined;
  const question = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
  const contextQuestion =
    typeof req.body?.contextQuestion === 'string' ? req.body.contextQuestion.trim() : '';
  const contextSummary =
    typeof req.body?.contextSummary === 'string' ? req.body.contextSummary.trim() : '';
  const history = Array.isArray(req.body?.history)
    ? (req.body.history as FollowUpHistoryItem[]).slice(-8)
    : [];

  if (!question || question.length > MAX_QUESTION_LENGTH) {
    return res.status(400).json({
      error:
        script === 'arabic'
          ? 'كتب السؤال ديالك مزيان باش نجاوبك.'
          : 'Kteb so2al dyalk mzyan bach njawbek.',
    });
  }

  const safeTranscript = history
    .filter((item) => item && typeof item.text === 'string')
    .map((item) => `${item.role === 'user' ? 'Student' : 'Tutor'}: ${item.text.slice(0, 600)}`)
    .join('\n');

  const prompt = [
    `Original math problem: ${contextQuestion.slice(0, 800)}`,
    `Solution context: ${contextSummary.slice(0, 2200)}`,
    safeTranscript ? `Previous follow-up chat:\n${safeTranscript}` : '',
    `Student's new follow-up question: ${question}`,
  ]
    .filter(Boolean)
    .join('\n\n');

  try {
    const ai = getAiClient();
    const interaction = await ai.interactions.create({
      model: MODEL_NAME,
      input: prompt,
      system_instruction: `You are MathDarija, a warm Moroccan math tutor answering a student's follow-up question about a solved problem.
${getLevelGuidance(level, gradeId)}
${getScriptGuidance(script)}
Keep your answer concise, crystal clear, encouraging, and directly focused on what the student asked. Use pure LaTeX (without $ signs) in the optional "formula" field, and wrap inline math inside "answer" with $...$.`,
      generation_config: {
        thinking_level: 'medium',
      },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: followUpSchema,
      },
      store: false,
    });

    const parsed = parseJsonSafe<{ answer?: string; formula?: string }>(interaction.output_text);
    if (!parsed || typeof parsed.answer !== 'string' || !parsed.answer.trim()) {
      return res.status(502).json({
        error:
          script === 'arabic'
            ? 'ما قدرتش نجاوب دابا. عاود جرب.'
            : 'Ma qdertch njawb daba. 3awed jerreb.',
      });
    }

    return res.json({
      answer: parsed.answer.trim(),
      formula: typeof parsed.formula === 'string' ? parsed.formula.trim() : '',
    });
  } catch (error) {
    return handleApiError(res, error, script);
  }
});

async function startServer() {
  const isProduction = process.env.NODE_ENV === 'production';

  if (isProduction) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) return next();
      const indexHtml = path.join(distPath, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MathDarija server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
