'use client';
import { studyDays } from '@/data/curriculum';
import { CalendarGrid } from '@/components/study/CalendarGrid';
import { useProgress } from '@/hooks/useProgress';
import { CheckCircle2, Circle, Clock, BookOpen, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const weekTitles = [
  'Week 1 — Foundations: Anatomy, Physiology & Assessment',
  'Week 2 — Science: Energy, Muscles, Movement & Screening',
  'Week 3 — Programming: Design, Behavior Change & Nutrition',
  'Week 4 — Mastery: Special Populations, Legal & Exam Prep',
];

// Removed weekColors to maintain minimalistic theme

export default function StudyPlanPage() {
  const { progress, mounted, getCompletedDaysCount } = useProgress();

  const completedDays = mounted ? getCompletedDaysCount() : 0;
  const progressPercent = Math.round((completedDays / 30) * 100);
  const currentDay = completedDays + 1;

  return (
    <div className="space-y-10 animate-fade-up">
      <div>
        <h1 className="text-3xl font-black mb-2">Your 30-Day Study Plan</h1>
        <p className="text-muted-foreground">
          A complete ACE-CPT exam preparation curriculum. Day by day, topic by topic.
        </p>
      </div>

      {/* Overall Progress */}
      <div className="glass-panel p-6">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <div>
            <div className="text-4xl font-black mb-1">
              {progressPercent}% <span className="text-muted-foreground text-xl font-normal">complete</span>
            </div>
            <p className="text-muted-foreground text-sm">
              {completedDays} of 30 days finished · Currently on Day {Math.min(currentDay, 30)}
            </p>
          </div>
          <Link
            href={`/dashboard/study-plan/${Math.min(currentDay, 30)}`}
            className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-bold hover:scale-105 transition-transform"
          >
            <BookOpen size={18} /> Continue Studying <ArrowRight size={16} />
          </Link>
        </div>
        <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="glass-panel p-6">
        <h2 className="text-xl font-bold mb-6">30-Day Calendar Overview</h2>
        <CalendarGrid
          studyDays={studyDays}
          completions={progress.dayCompletions}
          currentDay={currentDay}
        />
      </div>

      {/* Week-by-week breakdown */}
      {[1, 2, 3, 4].map(week => {
        const weekDays = studyDays.filter(d => d.week === week);
        const weekCompleted = weekDays.filter(d => progress.dayCompletions[d.dayNumber]).length;

        return (
          <div key={week} className="glass-panel p-6 bg-stone-50/50 border border-border/50">
            <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-primary mb-1">
                  Week {week}
                </div>
                <h2 className="text-xl font-bold">{weekTitles[week - 1]}</h2>
              </div>
              <div className="text-right">
                <div className="text-2xl font-black text-stone-700">{weekCompleted}/7</div>
                <div className="text-xs text-muted-foreground">days complete</div>
              </div>
            </div>

            <div className="space-y-2">
              {weekDays.map(day => {
                const isCompleted = mounted && progress.dayCompletions[day.dayNumber];
                const isCurrent = day.dayNumber === currentDay;

                return (
                  <Link
                    key={day.dayNumber}
                    href={`/dashboard/study-plan/${day.dayNumber}`}
                    className={`flex items-center gap-4 p-4 rounded-xl transition-all hover:-translate-y-0.5 ${
                      isCurrent
                        ? 'bg-primary/15 border border-primary/30'
                        : isCompleted
                        ? 'bg-muted/30 border border-border/50'
                        : 'bg-muted/20 border border-border/30'
                    }`}
                  >
                    {isCompleted
                      ? <CheckCircle2 size={22} className="text-primary shrink-0" />
                      : isCurrent
                      ? <div className="w-5.5 h-5.5 rounded-full border-2 border-primary shrink-0 flex items-center justify-center">
                          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                        </div>
                      : <Circle size={22} className="text-muted-foreground/40 shrink-0" />
                    }

                    <div className="flex-1 min-w-0">
                      <div className={`text-xs font-bold uppercase tracking-wider mb-0.5 ${isCurrent ? 'text-primary' : 'text-muted-foreground'}`}>
                        Day {day.dayNumber}
                        {isCurrent && ' · Today'}
                      </div>
                      <div className="font-semibold truncate">{day.title}</div>
                    </div>

                    <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                      <Clock size={12} />
                      {day.estimatedMinutes}m
                    </div>

                    <ArrowRight size={16} className="text-muted-foreground/50 shrink-0" />
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
