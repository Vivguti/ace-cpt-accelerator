'use client';
import { useParams, useRouter } from 'next/navigation';
import { studyDays } from '@/data/curriculum';
import { LessonViewer } from '@/components/study/LessonViewer';
import { useProgress } from '@/hooks/useProgress';
import {
  ChevronLeft, ChevronRight, Clock, Target, BookOpen,
  Layers, CheckCircle2, Circle, Lightbulb
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function StudyDayPage() {
  const params = useParams();
  const router = useRouter();
  const dayNumber = parseInt(params.dayId as string, 10);
  const { progress, markDayComplete, mounted } = useProgress();
  const [checklistItems, setChecklistItems] = useState<Record<number, boolean>>({});

  const day = studyDays.find(d => d.dayNumber === dayNumber);

  if (!day) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center">
        <div className="text-6xl mb-6">📚</div>
        <h1 className="text-3xl font-bold mb-4">Day {dayNumber} Coming Soon</h1>
        <p className="text-muted-foreground mb-8 max-w-md">
          This lesson is being prepared. Check back soon!
        </p>
        <Link href="/dashboard/study-plan" className="px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium">
          Back to Study Plan
        </Link>
      </div>
    );
  }

  const isCompleted = mounted ? progress.dayCompletions[dayNumber] : false;
  const prevDay = dayNumber > 1 ? dayNumber - 1 : null;
  const nextDay = dayNumber < 30 ? dayNumber + 1 : null;

  const weekColors = {
    1: 'from-primary/10 to-transparent',
    2: 'from-stone-500/10 to-transparent',
    3: 'from-accent/10 to-transparent',
    4: 'from-stone-400/10 to-transparent',
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-up">
      {/* Navigation breadcrumb */}
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard/study-plan"
          className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <ChevronLeft size={16} /> Back to Study Plan
        </Link>
        <div className="flex items-center gap-3">
          {prevDay && (
            <button
              onClick={() => router.push(`/dashboard/study-plan/${prevDay}`)}
              className="flex items-center gap-1 text-sm px-4 py-2 rounded-full border border-border hover:bg-muted transition-colors"
            >
              <ChevronLeft size={14} /> Day {prevDay}
            </button>
          )}
          {nextDay && (
            <button
              onClick={() => router.push(`/dashboard/study-plan/${nextDay}`)}
              className="flex items-center gap-1 text-sm px-4 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Day {nextDay} <ChevronRight size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Day Header */}
      <div className={`glass-panel p-8 bg-gradient-to-r ${weekColors[day.week] || weekColors[1]} relative overflow-hidden`}>
        <div className="absolute top-4 right-6 text-8xl font-black text-white/5 select-none">
          {String(dayNumber).padStart(2, '0')}
        </div>
        <div className="flex items-start justify-between flex-wrap gap-4 relative">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/20 px-3 py-1 rounded-full">
                Week {day.week} · Day {dayNumber}
              </span>
              {isCompleted && (
                <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full flex items-center gap-1">
                  <CheckCircle2 size={12} /> Complete
                </span>
              )}
            </div>
            <h1 className="text-4xl font-black mb-2">{day.title}</h1>
            <p className="text-lg text-muted-foreground">{day.subtitle}</p>
          </div>
          <div className="flex items-center gap-2 text-sm shrink-0">
            <Clock size={16} className="text-primary" />
            <span className="font-medium">{day.estimatedMinutes} min</span>
          </div>
        </div>

        {/* Objectives */}
        <div className="mt-6 flex flex-wrap gap-2">
          {day.objectives.slice(0, 3).map((obj, i) => (
            <span key={i} className="text-xs px-3 py-1.5 bg-white/10 rounded-full border border-white/10">
              {obj}
            </span>
          ))}
        </div>
      </div>

      {/* Key Terms */}
      {day.keyTerms.length > 0 && (
        <div className="glass-panel p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Target size={20} className="text-primary" /> Key Terms
          </h2>
          <Accordion className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {day.keyTerms.map((term, i) => (
              <AccordionItem key={i} value={String(i)} className="rounded-xl bg-muted/40 border border-border/50 px-0">
                <AccordionTrigger className="font-semibold text-primary p-4 hover:no-underline text-left">
                  {term.term}
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4 text-sm text-muted-foreground leading-relaxed border-t border-border/50 pt-4 mt-1">
                  {term.definition}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      )}

      {/* Lessons */}
      {day.lessons.map((lesson, i) => (
        <div key={lesson.id} className="glass-panel p-8">
          {day.lessons.length > 1 && (
            <div className="flex items-center gap-2 mb-6 text-sm text-muted-foreground">
              <BookOpen size={16} className="text-primary" />
              <span>Lesson {i + 1} of {day.lessons.length}</span>
            </div>
          )}
          <LessonViewer lesson={lesson} />
        </div>
      ))}

      {/* Flashcard Assignment */}
      {day.flashcardIds.length > 0 && (
        <div className="glass-panel p-6 border border-primary/20">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Layers size={24} className="text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold mb-1">Flashcard Assignment</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Review {day.flashcardIds.length} flashcards from today's material to reinforce your learning.
              </p>
              <Link
                href="/dashboard/flashcards"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Open Flashcard Deck <Layers size={14} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Daily Checklist */}
      {day.checklist.length > 0 && (
        <div className="glass-panel p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <CheckCircle2 size={20} className="text-primary" /> Daily Checklist
          </h3>
          <ul className="space-y-3">
            {day.checklist.map((item, i) => (
              <li
                key={i}
                className="flex items-center gap-3 cursor-pointer group"
                onClick={() => setChecklistItems(prev => ({ ...prev, [i]: !prev[i] }))}
              >
                {checklistItems[i]
                  ? <CheckCircle2 size={20} className="text-primary shrink-0" />
                  : <Circle size={20} className="text-muted-foreground shrink-0 group-hover:text-primary transition-colors" />
                }
                <span className={checklistItems[i] ? 'line-through text-muted-foreground' : ''}>
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Reflection Prompt */}
      {day.reflectionPrompt && (
        <div className="glass-panel p-6 border border-accent/30">
          <div className="flex items-start gap-4">
            <Lightbulb size={24} className="text-accent shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="text-lg font-bold mb-2">Daily Reflection</h3>
              <p className="text-muted-foreground mb-4 italic">{day.reflectionPrompt}</p>
              <textarea
                placeholder="Write your thoughts here..."
                rows={4}
                className="w-full rounded-xl border border-border bg-muted/30 p-4 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted-foreground"
              />
            </div>
          </div>
        </div>
      )}

      {/* Complete Day Button */}
      <div className="glass-panel p-6 text-center">
        {isCompleted ? (
          <div className="flex flex-col items-center gap-3">
            <CheckCircle2 size={40} className="text-primary" />
            <p className="text-lg font-bold text-primary">Day {dayNumber} Complete! 🎉</p>
            {nextDay && (
              <Link
                href={`/dashboard/study-plan/${nextDay}`}
                className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-bold hover:bg-primary/90 transition-colors mt-2"
              >
                Continue to Day {nextDay} →
              </Link>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <p className="text-muted-foreground">Finished studying today's material?</p>
            <button
              onClick={() => markDayComplete(dayNumber)}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-bold hover:scale-105 transition-transform shadow-lg shadow-primary/25 animate-pulse-glow"
            >
              ✓ Mark Day {dayNumber} as Complete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
