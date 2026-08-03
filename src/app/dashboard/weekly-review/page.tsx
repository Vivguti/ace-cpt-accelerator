'use client';
import { useState } from 'react';
import { weeklyAssessments } from '@/data/weekly-assessments';
import { QuizInterface } from '@/components/study/QuizInterface';
import { useProgress } from '@/hooks/useProgress';
import { BarChart2, CheckCircle2, BookOpen } from 'lucide-react';
import type { Question } from '@/types';

// Normalize weekly questions: data uses `correctAnswer`, QuizInterface needs `correctIndex`
function normalize(questions: Record<string, unknown>[]): Question[] {
  return questions.map(q => ({
    id:                    (q.id as string)                       ?? '',
    text:                  (q.text as string)                     ?? '',
    options:               (q.options as string[])                ?? [],
    correctIndex:          ((q.correctIndex ?? q.correctAnswer) as number) ?? 0,
    explanation:           (q.explanation as string)              ?? '',
    distractorExplanations: [],
    competency:            ((q.competency ?? 'exercise-science') as import('@/types').Competency),
    difficulty:            ((q.difficulty ?? 'medium') as 'easy' | 'medium' | 'hard'),
    type:                  ((q.type ?? 'conceptual') as 'conceptual' | 'application' | 'scenario'),
    tags:                  (q.tags as string[])                   ?? [],
  }));
}

const WEEK_COLORS = [
  'border-l-4 border-[#5C3D1E]/40 bg-[#5C3D1E]/5',
  'border-l-4 border-[#6B3A8A]/40 bg-[#6B3A8A]/5',
  'border-l-4 border-[#B5651D]/40 bg-[#B5651D]/5',
  'border-l-4 border-[#5C8A3C]/40 bg-[#5C8A3C]/5',
];

export default function WeeklyReviewPage() {
  const { progress, mounted, saveWeeklyScore } = useProgress();
  const [selectedWeek, setSelectedWeek] = useState<number | null>(null);
  const [quizMode, setQuizMode] = useState(false);

  const handleComplete = (score: number) => {
    if (selectedWeek) {
      saveWeeklyScore(selectedWeek, score);
      setQuizMode(false);
    }
  };

  if (quizMode && selectedWeek !== null) {
    const assessment = weeklyAssessments[selectedWeek - 1];
    const questions = normalize((assessment?.questions ?? []) as Record<string, unknown>[]);

    return (
      <div className="animate-fade-up space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black text-foreground">Week {selectedWeek} Assessment</h1>
            <p className="text-muted-foreground mt-1">{assessment?.title}</p>
          </div>
          <button
            onClick={() => setQuizMode(false)}
            className="px-5 py-2.5 rounded-full border border-border text-sm font-semibold text-foreground hover:bg-muted transition-colors"
          >
            ← Back
          </button>
        </div>
        <QuizInterface
          questions={questions}
          mode="practice"
          onComplete={handleComplete}
        />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-up">
      <div>
        <h1 className="text-3xl font-black mb-2 text-foreground">Weekly Assessments</h1>
        <p className="text-muted-foreground">Test your knowledge after each week of study</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {weeklyAssessments.map((assessment, i) => {
          const week = i + 1;
          const score = mounted ? progress.weeklyScores[week] : undefined;
          const hasScore = score !== undefined;

          return (
            <div key={week} className={`glass-panel p-6 ${WEEK_COLORS[i]}`}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-primary mb-2">Week {week}</div>
                  <h3 className="text-xl font-bold text-foreground">{assessment.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{assessment.description}</p>
                </div>
                {hasScore && (
                  <div className="text-right shrink-0 ml-4">
                    <div className={`text-2xl font-black ${score >= 70 ? 'text-[#5C8A3C]' : 'text-[#B5651D]'}`}>
                      {score.toFixed(0)}%
                    </div>
                    {score >= 70
                      ? <div className="text-xs text-[#5C8A3C] flex items-center gap-1"><CheckCircle2 size={12} />Passed</div>
                      : <div className="text-xs text-[#B5651D]">Needs Review</div>
                    }
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <BookOpen size={14} />
                  {assessment.questions.length} questions
                </span>
                <button
                  onClick={() => { setSelectedWeek(week); setQuizMode(true); }}
                  className="px-5 py-2.5 bg-primary text-primary-foreground rounded-full text-sm font-bold hover:opacity-90 transition-opacity"
                >
                  {hasScore ? 'Retake' : 'Start'} Assessment
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {weeklyAssessments.length === 0 && (
        <div className="glass-panel p-16 text-center">
          <BarChart2 size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">Weekly assessments loading...</p>
        </div>
      )}
    </div>
  );
}
