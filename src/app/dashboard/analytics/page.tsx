'use client';
import { useProgress } from '@/hooks/useProgress';
import { CompetencyRadar } from '@/components/charts/CompetencyRadar';
import { ProgressDonut } from '@/components/charts/ProgressDonut';
import { StreakChart } from '@/components/charts/StreakChart';
import { ProgressRing } from '@/components/study/ProgressRing';
import { TrendingUp, Calendar, Flame, Target, Brain, Trophy, RotateCcw } from 'lucide-react';
import { flashcards } from '@/data/flashcards';
import { questions } from '@/data/questions';

function StatRow({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-border/50 last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="text-right">
        <div className="font-bold">{value}</div>
        {sub && <div className="text-xs text-muted-foreground">{sub}</div>}
      </div>
    </div>
  );
}

export default function AnalyticsPage() {
  const { progress, mounted, resetProgress, getCompletedDaysCount, getCompetencyAccuracy } = useProgress();

  if (!mounted) {
    return (
      <div className="animate-pulse space-y-8">
        <div className="h-8 w-64 bg-muted rounded-lg" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-32 bg-muted rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  const completedDays = getCompletedDaysCount();
  const totalAnswered = Object.keys(progress.questionResults).length;
  const correctAnswers = Object.values(progress.questionResults).filter(Boolean).length;
  const accuracy = totalAnswered > 0 ? Math.round((correctAnswers / totalAnswered) * 100) : 0;
  const masteredCards = Object.values(progress.flashcardConfidence).filter(v => v >= 4).length;
  const cardMastery = flashcards.length > 0 ? Math.round((masteredCards / flashcards.length) * 100) : 0;

  return (
    <div className="space-y-8 animate-fade-up">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-black mb-1">Analytics Dashboard</h1>
          <p className="text-muted-foreground">Track your progress across all study areas</p>
        </div>
        <button
          onClick={() => {
            if (confirm('Reset all progress? This cannot be undone.')) {
              resetProgress();
            }
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-full border border-red-500/30 text-red-400 text-sm hover:bg-red-500/10 transition-colors"
        >
          <RotateCcw size={14} /> Reset Progress
        </button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-panel p-5">
          <Flame size={24} className="text-amber-500 mb-3" />
          <div className="text-3xl font-black mb-1">{progress.streak}</div>
          <div className="text-sm text-muted-foreground">Day Streak</div>
        </div>
        <div className="glass-panel p-5">
          <Calendar size={24} className="text-primary mb-3" />
          <div className="text-3xl font-black mb-1">{completedDays}/30</div>
          <div className="text-sm text-muted-foreground">Days Complete</div>
        </div>
        <div className="glass-panel p-5">
          <Brain size={24} className="text-[#6B3A8A] mb-3" />
          <div className="text-3xl font-black mb-1">{cardMastery}%</div>
          <div className="text-sm text-muted-foreground">Card Mastery</div>
        </div>
        <div className="glass-panel p-5">
          <Target size={24} className="text-primary mb-3" />
          <div className="text-3xl font-black mb-1">{accuracy}%</div>
          <div className="text-sm text-muted-foreground">Quiz Accuracy</div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-panel p-6 flex flex-col items-center">
          <h2 className="text-lg font-bold w-full mb-4">30-Day Progress</h2>
          <ProgressRing
            percentage={Math.round((completedDays / 30) * 100)}
            size={160}
            label={`${completedDays}`}
            sublabel="days done"
          />
        </div>

        <div className="glass-panel p-6">
          <h2 className="text-lg font-bold mb-4">Competency Breakdown</h2>
          <CompetencyRadar />
        </div>

        <div className="glass-panel p-6">
          <h2 className="text-lg font-bold mb-4">Flashcard Progress</h2>
          <ProgressDonut />
        </div>
      </div>

      {/* Streak Chart */}
      <div className="glass-panel p-6">
        <h2 className="text-lg font-bold mb-4">Study Activity</h2>
        <StreakChart />
      </div>

      {/* Detailed Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <TrendingUp size={20} className="text-primary" /> Study Statistics
          </h3>
          <StatRow label="Total Cards" value={`${flashcards.length}`} sub="flashcards available" />
          <StatRow label="Cards Reviewed" value={`${Object.keys(progress.flashcardConfidence).length}`} />
          <StatRow label="Cards Mastered" value={`${masteredCards}`} sub="4+ confidence stars" />
          <StatRow label="Total Questions" value={`${questions.length}`} sub="in question bank" />
          <StatRow label="Questions Attempted" value={`${totalAnswered}`} />
          <StatRow label="Correct Answers" value={`${correctAnswers}`} />
        </div>

        <div className="glass-panel p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Trophy size={20} className="text-amber-500" /> Assessment Scores
          </h3>
          {[1, 2, 3, 4].map(week => {
            const score = progress.weeklyScores[week];
            return (
              <StatRow
                key={week}
                label={`Week ${week} Assessment`}
                value={score !== undefined ? `${score.toFixed(1)}%` : '—'}
                sub={score !== undefined ? (score >= 70 ? '✅ Passed' : '⚠️ Needs review') : 'Not taken'}
              />
            );
          })}
          <StatRow
            label="Practice Exam"
            value={progress.practiceExamScore !== undefined ? `${progress.practiceExamScore.toFixed(1)}%` : '—'}
            sub={progress.practiceExamScore !== undefined
              ? (progress.practiceExamScore >= 70 ? '✅ Passing' : '⚠️ Below passing')
              : 'Not taken'}
          />
        </div>
      </div>

      {/* Competency Accuracy */}
      <div className="glass-panel p-6">
        <h3 className="text-lg font-bold mb-4">Competency Accuracy</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { key: 'exercise-science', label: 'Exercise Science' },
            { key: 'anatomy-biomechanics', label: 'Anatomy & Biomechanics' },
            { key: 'fitness-assessment', label: 'Fitness Assessment' },
            { key: 'program-design', label: 'Program Design' },
            { key: 'behavior-change', label: 'Behavior Change' },
            { key: 'special-populations', label: 'Special Populations' },
            { key: 'professional-responsibilities', label: 'Professional' },
          ].map(({ key, label }) => {
            const acc = getCompetencyAccuracy(key);
            return (
              <div key={key} className="flex items-center gap-3">
                <div className="text-sm text-muted-foreground w-40 shrink-0">{label}</div>
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${acc}%` }}
                  />
                </div>
                <div className="text-sm font-bold w-12 text-right">
                  {acc > 0 ? `${acc}%` : '—'}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
