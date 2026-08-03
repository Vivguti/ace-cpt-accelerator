'use client';
import { useState, useEffect, useRef } from 'react';
import { questions } from '@/data/questions';
import { QuizInterface } from '@/components/study/QuizInterface';
import { useProgress } from '@/hooks/useProgress';
import { ClipboardList, Clock, Trophy, AlertTriangle, CheckCircle2, Timer } from 'lucide-react';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Use up to 150 questions for the exam (or all if less)
const EXAM_QUESTIONS = shuffle(questions).slice(0, Math.min(150, questions.length));
const DURATION_SECONDS = 180 * 60; // 3 hours

function useTimer(active: boolean, totalSeconds: number) {
  const [remaining, setRemaining] = useState(totalSeconds);
  const ref = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!active) return;
    ref.current = setInterval(() => {
      setRemaining(r => Math.max(0, r - 1));
    }, 1000);
    return () => { if (ref.current) clearInterval(ref.current); };
  }, [active]);

  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  const display = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const pct = (remaining / totalSeconds) * 100;
  const isWarning = remaining < 600; // last 10 min
  const isExpired = remaining === 0;

  return { display, pct, isWarning, isExpired };
}

type Screen = 'intro' | 'exam' | 'complete';

export default function PracticeExamPage() {
  const { progress, mounted, savePracticeExamScore } = useProgress();
  const [screen, setScreen] = useState<Screen>('intro');
  const [finalScore, setFinalScore] = useState<number | null>(null);
  const timer = useTimer(screen === 'exam', DURATION_SECONDS);

  const handleComplete = (score: number) => {
    setFinalScore(score);
    savePracticeExamScore(score);
    setScreen('complete');
  };

  if (screen === 'intro') {
    return (
      <div className="max-w-3xl mx-auto animate-fade-up">
        <div className="text-center mb-12">
          <div className="inline-flex p-4 bg-primary/20 rounded-full mb-6">
            <ClipboardList size={48} className="text-primary" />
          </div>
          <h1 className="text-4xl font-black mb-4">ACE-CPT Full Practice Exam</h1>
          <p className="text-xl text-muted-foreground">
            Simulate the real ACE-CPT exam experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="glass-panel p-6 text-center">
            <ClipboardList size={32} className="text-primary mx-auto mb-3" />
            <div className="text-3xl font-black mb-1">{EXAM_QUESTIONS.length}</div>
            <div className="text-sm text-muted-foreground">Questions</div>
          </div>
          <div className="glass-panel p-6 text-center">
            <Clock size={32} className="text-primary mx-auto mb-3" />
            <div className="text-3xl font-black mb-1">3 hrs</div>
            <div className="text-sm text-muted-foreground">Time Limit</div>
          </div>
          <div className="glass-panel p-6 text-center">
            <Trophy size={32} className="text-amber-500 mx-auto mb-3" />
            <div className="text-3xl font-black mb-1">70%</div>
            <div className="text-sm text-muted-foreground">Passing Score</div>
          </div>
        </div>

        <div className="glass-panel p-6 mb-8 border border-amber-500/30">
          <div className="flex gap-3">
            <AlertTriangle size={20} className="text-amber-500 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-amber-400 mb-2">Exam Mode Rules</h3>
              <ul className="text-sm text-muted-foreground space-y-1.5 list-disc list-inside">
                <li>No immediate feedback — answers revealed after submission</li>
                <li>You can flag questions to review before submitting</li>
                <li>Timer runs continuously — plan your time wisely</li>
                <li>Aim for 70% or higher to simulate a passing score</li>
                <li>Review all questions before the timer expires</li>
              </ul>
            </div>
          </div>
        </div>

        {mounted && progress.practiceExamScore !== undefined && (
          <div className="glass-panel p-4 mb-6 flex items-center gap-3 border border-primary/20">
            <CheckCircle2 size={20} className="text-primary" />
            <span className="text-sm">
              Previous score: <span className="font-bold text-primary">{progress.practiceExamScore.toFixed(1)}%</span>
            </span>
          </div>
        )}

        <div className="text-center">
          <button
            onClick={() => setScreen('exam')}
            className="px-10 py-4 bg-primary text-primary-foreground text-lg rounded-full font-black hover:scale-105 transition-transform shadow-xl shadow-primary/30 animate-pulse-glow"
          >
            Begin Practice Exam →
          </button>
          <p className="text-xs text-muted-foreground mt-4">
            Make sure you have 3 hours of uninterrupted study time.
          </p>
        </div>
      </div>
    );
  }

  if (screen === 'exam') {
    return (
      <div className="animate-fade-up">
        {/* Exam header with timer */}
        <div className="sticky top-0 z-40 glass-panel px-6 py-3 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ClipboardList size={20} className="text-primary" />
            <span className="font-bold">ACE-CPT Practice Exam</span>
          </div>
          <div className={`flex items-center gap-2 font-mono font-bold text-lg ${
            timer.isWarning ? 'text-red-500' : timer.pct < 50 ? 'text-amber-500' : 'text-primary'
          }`}>
            <Timer size={18} />
            {timer.display}
            {timer.isWarning && <span className="text-xs animate-pulse">⚠ Low Time</span>}
          </div>
        </div>

        <QuizInterface
          questions={EXAM_QUESTIONS}
          mode="exam"
          onComplete={handleComplete}
        />
      </div>
    );
  }

  // Complete screen
  const passed = finalScore !== null && finalScore >= 70;
  return (
    <div className="max-w-2xl mx-auto text-center animate-fade-up py-12">
      <div className="text-7xl mb-6">{passed ? '🎉' : '📚'}</div>
      <h1 className="text-4xl font-black mb-4">
        {passed ? 'Excellent Work!' : 'Keep Studying!'}
      </h1>
      <div className="text-6xl font-black mb-2" style={{
        color: (finalScore ?? 0) >= 70 ? '#00d4aa' : (finalScore ?? 0) >= 60 ? '#f59e0b' : '#ef4444'
      }}>
        {finalScore?.toFixed(1)}%
      </div>
      <p className="text-xl text-muted-foreground mb-8">
        {passed
          ? "You're on track to pass the ACE-CPT! Keep reviewing weak areas."
          : "Keep studying! Focus on your weakest competency areas."}
      </p>

      <div className="glass-panel p-6 mb-8 text-left">
        <h3 className="font-bold mb-4">Score Breakdown</h3>
        <div className="space-y-2 text-sm text-muted-foreground">
          <p>• Questions: {EXAM_QUESTIONS.length}</p>
          <p>• Passing threshold: 70%</p>
          <p>• Your score: {finalScore?.toFixed(1)}%</p>
          <p>• Status: {passed ? '✅ PASS' : '❌ NEEDS IMPROVEMENT'}</p>
        </div>
      </div>

      <div className="flex justify-center gap-4 flex-wrap">
        <button
          onClick={() => { setFinalScore(null); setScreen('intro'); }}
          className="px-8 py-3.5 bg-primary text-primary-foreground rounded-full font-bold hover:scale-105 transition-transform"
        >
          Retake Exam
        </button>
        <a
          href="/dashboard/question-bank"
          className="px-8 py-3.5 border border-border rounded-full font-medium hover:bg-muted transition-colors"
        >
          Practice by Topic
        </a>
      </div>
    </div>
  );
}
