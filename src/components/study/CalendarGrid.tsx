'use client';
import { useRouter } from 'next/navigation';
import type { StudyDay } from '@/types';
import { CheckCircle } from 'lucide-react';

interface CalendarGridProps {
  studyDays?: StudyDay[];
  completions: Record<number, boolean>;
  currentDay?: number;
}

export function CalendarGrid({ studyDays = [], completions, currentDay = 1 }: CalendarGridProps) {
  const router = useRouter();

  // Mock days if empty
  const days = studyDays.length ? studyDays : Array.from({length: 30}, (_, i) => ({
    dayNumber: i + 1,
    title: `Day ${i + 1}`,
    week: Math.ceil((i + 1) / 7) as 1|2|3|4,
    subtitle: 'Placeholder topic',
    estimatedMinutes: 60,
    topics: [], objectives: [], keyTerms: [], lessons: [], flashcardIds: [], questionIds: [], reflectionPrompt: '', checklist: [], confidenceAreas: []
  }));

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3 sm:gap-4">
      {days.slice(0, 30).map((day) => {
        const isCompleted = completions[day.dayNumber];
        const isToday = day.dayNumber === currentDay;
        
        let classes = "glass-panel p-4 cursor-pointer hover:border-primary/50 transition-all flex flex-col h-32 relative overflow-hidden group ";
        if (isCompleted) classes += "bg-primary/5 border-primary/20 ";
        else if (isToday) classes += "border-accent shadow-[0_0_15px_rgba(245,158,11,0.2)] ";
        else classes += "hover:-translate-y-1 ";

        return (
          <div key={day.dayNumber} onClick={() => router.push(`/dashboard/study-plan/${day.dayNumber}`)} className={classes}>
            {isCompleted && (
              <div className="absolute top-2 right-2 text-primary">
                <CheckCircle size={16} />
              </div>
            )}
            <div className="text-sm font-bold text-muted-foreground mb-1">DAY {day.dayNumber}</div>
            <div className="font-semibold text-sm leading-tight flex-1">{day.title}</div>
            
            <div className={`h-1 w-full mt-auto rounded-full ${isCompleted ? 'bg-primary' : isToday ? 'bg-accent' : 'bg-gray-200 dark:bg-gray-700'}`}></div>
          </div>
        );
      })}
    </div>
  );
}
