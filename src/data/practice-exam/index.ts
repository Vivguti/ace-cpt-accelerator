import { practiceExamPart1 } from './part1';
import { practiceExamQuestionsPart2 } from './part2';
import { practiceExamPart3 } from './part3';
import { Question } from '@/types';

// Map part1
const p1: Question[] = (practiceExamPart1 as any[]).map(q => ({
  id: String(q.id),
  text: q.text || q.question,
  options: q.options,
  correctIndex: q.correctAnswer !== undefined ? q.correctAnswer : q.options.indexOf(q.answer),
  explanation: q.explanation,
  distractorExplanations: [],
  competency: 'fitness-assessment',
  difficulty: 'medium',
  type: 'conceptual',
  tags: []
}));

// Map part2
const p2: Question[] = (practiceExamQuestionsPart2 as any[]).map(q => ({
  id: 'p2_' + String(q.id),
  text: q.question || q.text,
  options: q.options,
  correctIndex: q.correctAnswer !== undefined ? q.correctAnswer : q.options.indexOf(q.answer),
  explanation: q.explanation,
  distractorExplanations: [],
  competency: q.competency || 'exercise-science',
  difficulty: 'medium',
  type: 'application',
  tags: []
}));

// Map part3
const p3: Question[] = (practiceExamPart3 as any[]).map(q => ({
  id: 'p3_' + String(q.id),
  text: q.text || q.question,
  options: q.options,
  correctIndex: q.correctAnswer !== undefined ? q.correctAnswer : q.options.indexOf(q.answer),
  explanation: q.explanation,
  distractorExplanations: [],
  competency: 'program-design',
  difficulty: 'medium',
  type: 'scenario',
  tags: []
}));

export const practiceExam = {
  title: 'ACE-CPT Full 150-Question Practice Exam',
  description: 'A comprehensive practice exam covering all four ACE-CPT content domains. Modeled after the current exam format.',
  durationMinutes: 180,
  passingScore: 70,
  questions: [...p1, ...p2, ...p3]
};
export default practiceExam;
