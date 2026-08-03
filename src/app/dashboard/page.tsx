'use client';
import { CalendarGrid } from '@/components/study/CalendarGrid';
import { CompetencyRadar } from '@/components/charts/CompetencyRadar';
import { MetricCard } from '@/components/ui/MetricCard';
import { ProgressRing } from '@/components/study/ProgressRing';
import { useProgress } from '@/hooks/useProgress';
import {
  Flame, CheckCircle, Brain, Target,
  ArrowRight, BookOpen, Layers, HelpCircle, Rocket
} from 'lucide-react';
import Link from 'next/link';
import { studyDays } from '@/data/curriculum';

export default function DashboardOverview() {
  const { progress, mounted, getCompletedDaysCount } = useProgress();

  if (!mounted) return null;

  const daysCompleted  = getCompletedDaysCount();
  const currentDay     = Math.min(daysCompleted + 1, 30);
  const todaysDay      = studyDays.find(d => d.dayNumber === currentDay);
  const overallPct     = Math.round((daysCompleted / 30) * 100);
  const isFirstVisit   = daysCompleted === 0 && !progress.lastStudied;

  // Flashcard mastery: % of cards rated ≥ 4
  const cardIds        = Object.keys(progress.flashcardConfidence);
  const masteredCards  = cardIds.filter(k => progress.flashcardConfidence[k] >= 4).length;
  const masteryPct     = cardIds.length ? Math.round((masteredCards / cardIds.length) * 100) : 0;

  // Quiz accuracy: % correct answers
  const qIds           = Object.keys(progress.questionResults);
  const correctAnswers = qIds.filter(k => progress.questionResults[k]).length;
  const accuracyPct    = qIds.length ? Math.round((correctAnswers / qIds.length) * 100) : 0;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2 text-foreground">
          {isFirstVisit ? 'Welcome to ACE Accelerator! 🎓' : 'Welcome Back!'}
        </h1>
        <p className="text-muted-foreground">
          {isFirstVisit
            ? 'Your 30-day ACE-CPT exam prep journey starts now. Begin with Day 1 below.'
            : `You are on Day ${currentDay} of 30. Keep going — you're making great progress!`}
        </p>
      </div>

      {/* First-visit hero CTA */}
      {isFirstVisit && (
        <div className="glass-panel p-8 border-l-4 border-primary flex items-center gap-6">
          <div className="bg-primary/15 p-4 rounded-2xl shrink-0">
            <Rocket size={36} className="text-primary" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-foreground mb-1">Ready to start?</h2>
            <p className="text-muted-foreground text-sm mb-4">
              Day 1 covers the ACE IFT Model — the foundation of everything on your exam. Estimated: 60 min.
            </p>
            <Link
              href="/dashboard/study-plan/1"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-bold hover:opacity-90 transition-opacity"
            >
              Begin Day 1 <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      )}

      {/* Metric cards — always honest from real data */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard
          icon={Flame}
          value={progress.streak}
          label="Day Streak"
          color="text-[#B5651D]"
        />
        <MetricCard
          icon={CheckCircle}
          value={`${daysCompleted} / 30`}
          label="Days Completed"
          color="text-primary"
        />
        <MetricCard
          icon={Brain}
          value={cardIds.length === 0 ? '—' : `${masteryPct}%`}
          label="Flashcard Mastery"
          color="text-[#6B3A8A]"
          trend={masteryPct > 0 ? 'up' : 'neutral'}
        />
        <MetricCard
          icon={Target}
          value={qIds.length === 0 ? '—' : `${accuracyPct}%`}
          label="Quiz Accuracy"
          color="text-primary"
          trend={accuracyPct > 0 ? 'up' : 'neutral'}
        />
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">

          {/* Calendar */}
          <div className="glass-panel p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-foreground">30-Day Study Plan</h2>
              <Link
                href="/dashboard/study-plan"
                className="text-sm font-semibold text-primary hover:underline flex items-center gap-1"
              >
                View All Days <ArrowRight size={16} />
              </Link>
            </div>
            <CalendarGrid
              completions={progress.dayCompletions}
              currentDay={currentDay}
            />
          </div>

          {/* Today's action plan */}
          <div className="glass-panel p-6">
            <h2 className="text-xl font-bold mb-5 text-foreground">
              {isFirstVisit ? "Today's Starting Point" : `Day ${currentDay} — Today's Plan`}
            </h2>
            <div className="space-y-3">
              <Link
                href={`/dashboard/study-plan/${currentDay}`}
                className="flex items-center gap-4 p-4 bg-secondary/60 rounded-xl border border-primary/15 hover:border-primary/40 transition-colors group"
              >
                <div className="bg-primary/15 p-3 rounded-full text-primary shrink-0">
                  <BookOpen size={22} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-foreground group-hover:text-primary transition-colors">
                    Day {currentDay} — {todaysDay?.title ?? 'Study Lesson'}
                  </div>
                  <div className="text-sm text-muted-foreground mt-0.5">
                    {todaysDay?.estimatedMinutes ?? 60} min · {todaysDay?.topics.slice(0, 2).join(', ')}
                  </div>
                </div>
                <ArrowRight size={18} className="text-muted-foreground shrink-0" />
              </Link>

              <Link
                href="/dashboard/flashcards"
                className="flex items-center gap-4 p-4 bg-secondary/60 rounded-xl border border-border/50 hover:border-primary/40 transition-colors group"
              >
                <div className="bg-[#6B3A8A]/15 p-3 rounded-full text-[#6B3A8A] shrink-0">
                  <Layers size={22} />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-foreground group-hover:text-primary transition-colors">
                    Review Flashcards
                  </div>
                  <div className="text-sm text-muted-foreground mt-0.5">
                    {cardIds.length === 0 ? 'Start reviewing — no cards rated yet' : `${masteredCards} / ${cardIds.length} mastered`}
                  </div>
                </div>
                <ArrowRight size={18} className="text-muted-foreground shrink-0" />
              </Link>

              <Link
                href="/dashboard/question-bank"
                className="flex items-center gap-4 p-4 bg-secondary/60 rounded-xl border border-border/50 hover:border-primary/40 transition-colors group"
              >
                <div className="bg-[#5C8A3C]/15 p-3 rounded-full text-[#5C8A3C] shrink-0">
                  <HelpCircle size={22} />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-foreground group-hover:text-primary transition-colors">
                    Practice Questions
                  </div>
                  <div className="text-sm text-muted-foreground mt-0.5">
                    {qIds.length === 0 ? 'Answer your first question' : `${correctAnswers} correct out of ${qIds.length}`}
                  </div>
                </div>
                <ArrowRight size={18} className="text-muted-foreground shrink-0" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <div className="glass-panel p-6 flex flex-col items-center">
            <h2 className="text-xl font-bold w-full mb-6 text-foreground">Overall Progress</h2>
            <ProgressRing
              percentage={overallPct}
              size={180}
              label={`${overallPct}%`}
              sublabel={`${daysCompleted} / 30 days`}
            />
          </div>

          <div className="glass-panel p-6">
            <h2 className="text-xl font-bold mb-4 text-foreground">Competency Map</h2>
            {qIds.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground text-sm">
                <Brain size={32} className="mx-auto mb-3 opacity-40" />
                Answer practice questions to see your competency radar chart populate.
              </div>
            ) : (
              <CompetencyRadar />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
