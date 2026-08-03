export type SectionType = 'text' | 'diagram' | 'table' | 'tip' | 'warning' | 'mnemonic' | 'example' | 'quiz' | 'checklist' | 'reflection';

export interface LessonSection {
  type: SectionType;
  title?: string;
  content: string;
}

export interface Lesson {
  id: string;
  title: string;
  estimatedMinutes: number;
  sections: LessonSection[];
}

export interface StudyDay {
  dayNumber: number;
  title: string;
  week: 1 | 2 | 3 | 4;
  subtitle: string;
  estimatedMinutes: number;
  topics: string[];
  objectives: string[];
  keyTerms: { term: string; definition: string }[];
  lessons: Lesson[];
  flashcardIds: string[];
  questionIds: string[];
  reflectionPrompt: string;
  checklist: string[];
  confidenceAreas: string[];
}

export type Difficulty = 'easy' | 'medium' | 'hard';
export type Competency = 'exercise-science' | 'anatomy-biomechanics' | 'fitness-assessment' | 'program-design' | 'behavior-change' | 'special-populations' | 'professional-responsibilities';
export type QuestionType = 'conceptual' | 'application' | 'scenario';

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  competency: Competency;
  difficulty: Difficulty;
  tags: string[];
  hint?: string;
}

export interface DistractorExplanation {
  optionIndex: number;
  text: string;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  distractorExplanations: DistractorExplanation[];
  competency: Competency;
  difficulty: Difficulty;
  type: QuestionType;
  tags: string[];
}

export interface WeeklyAssessment {
  week: number;
  title: string;
  description: string;
  questions: Question[];
}

export interface UserProgress {
  dayCompletions: Record<number, boolean>;
  flashcardConfidence: Record<string, number>;
  questionResults: Record<string, boolean>;
  streak: number;
  lastStudied: string;
  weeklyScores: Record<number, number>;
  practiceExamScore?: number;
}

export interface AnatomyEntry {
  id: string;
  name: string;
  group: 'upper-body' | 'lower-body' | 'core';
  subGroup: string;
  primaryAction: string;
  secondaryActions: string[];
  originConcept: string;
  insertionConcept: string;
  synergists: string[];
  antagonists: string[];
  role: 'agonist' | 'antagonist' | 'stabilizer' | 'synergist';
  commonExercises: string[];
  asciiDiagram: string;
  mnemonic: string;
  examTip: string;
  practiceQuestions: { question: string; answer: string }[];
}
