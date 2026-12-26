export type MathLevel = 'primary' | 'middle' | 'high';

export type GradeId =
  | '1_prim'
  | '2_prim'
  | '3_prim'
  | '4_prim'
  | '5_prim'
  | '6_prim'
  | '1_ac'
  | '2_ac'
  | '3_ac'
  | 'tc'
  | '1_bac'
  | '2_bac';

export type DarijaScript = 'arabizi' | 'arabic';

export type AppTab = 'ask' | 'examples' | 'history' | 'how';

export interface GradeOption {
  id: GradeId;
  cycle: MathLevel;
  label: Record<DarijaScript, string>;
  shortLabel: Record<DarijaScript, string>;
  focus: Record<DarijaScript, string>;
}

export interface ExplanationStep {
  stepNumber: number;
  label: string;
  formula: string;
  explanation: string;
}

export interface PracticeQuestion {
  question: string;
  hint: string;
  answer: string;
}

export interface MathExplanation {
  detectedQuestion: string;
  title: string;
  topic: string;
  concept: string;
  steps: ExplanationStep[];
  finalAnswer: string;
  finalAnswerNote: string;
  tip: string;
  practiceQuestion: PracticeQuestion;
}

export interface FollowUpMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  formula?: string;
  createdAt: number;
}

export interface SavedSession {
  id: string;
  createdAt: number;
  level: MathLevel;
  gradeId: GradeId;
  script: DarijaScript;
  originalQuestion: string;
  imagePreviewUrl?: string;
  explanation: MathExplanation;
  followUps: FollowUpMessage[];
}

export interface LessonExample {
  id: string;
  level: MathLevel;
  grades: GradeId[];
  topic: Record<DarijaScript, string>;
  title: Record<DarijaScript, string>;
  expression: string;
  prompt: Record<DarijaScript, string>;
}

export interface ImageAttachment {
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  data: string;
  previewUrl: string;
  name: string;
}
