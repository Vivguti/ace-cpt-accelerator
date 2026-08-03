'use client';
import { useState, useMemo } from 'react';
import { questions } from '@/data/questions';
import { QuizInterface } from '@/components/study/QuizInterface';
import { useProgress } from '@/hooks/useProgress';
import { Target, Trophy, HelpCircle, Filter, Shuffle } from 'lucide-react';
import type { Competency, Difficulty, QuestionType } from '@/types';

const competencyOptions = [
  { label: 'All Competencies', value: 'all' as const },
  { label: 'Exercise Science', value: 'exercise-science' as Competency },
  { label: 'Behavior Change', value: 'behavior-change' as Competency },
  { label: 'Program Design', value: 'program-design' as Competency },
  { label: 'Special Populations', value: 'special-populations' as Competency },
  { label: 'Professional', value: 'professional-responsibilities' as Competency },
];

const difficultyOptions = [
  { label: 'All Difficulties', value: 'all' as const },
  { label: 'Easy', value: 'easy' as Difficulty },
  { label: 'Medium', value: 'medium' as Difficulty },
  { label: 'Hard', value: 'hard' as Difficulty },
];

const typeOptions = [
  { label: 'All Types', value: 'all' as const },
  { label: 'Conceptual', value: 'conceptual' as QuestionType },
  { label: 'Application', value: 'application' as QuestionType },
  { label: 'Scenario', value: 'scenario' as QuestionType },
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function QuestionBankPage() {
  const { progress, mounted, recordAnswer } = useProgress();
  const [selectedCompetency, setSelectedCompetency] = useState<Competency | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'all'>('all');
  const [selectedType, setSelectedType] = useState<QuestionType | 'all'>('all');
  const [quizMode, setQuizMode] = useState<'browse' | 'practice'>('browse');
  const [sessionKey, setSessionKey] = useState(0);
  const [limit, setLimit] = useState(20);

  const totalAnswered = mounted ? Object.keys(progress.questionResults).length : 0;
  const correctAnswers = mounted
    ? Object.values(progress.questionResults).filter(Boolean).length
    : 0;
  const accuracy = totalAnswered > 0 ? Math.round((correctAnswers / totalAnswered) * 100) : 0;

  const filteredQuestions = useMemo(() => {
    return questions.filter(q => {
      const matchComp = selectedCompetency === 'all' || q.competency === selectedCompetency;
      const matchDiff = selectedDifficulty === 'all' || q.difficulty === selectedDifficulty;
      const matchType = selectedType === 'all' || q.type === selectedType;
      return matchComp && matchDiff && matchType;
    });
  }, [selectedCompetency, selectedDifficulty, selectedType]);

  const sessionQuestions = useMemo(() => {
    return shuffle(filteredQuestions).slice(0, limit);
  }, [filteredQuestions, limit, sessionKey]);

  if (quizMode === 'practice') {
    return (
      <div className="animate-fade-up">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-black">Practice Session</h1>
            <p className="text-muted-foreground">{sessionQuestions.length} questions selected</p>
          </div>
          <button
            onClick={() => setQuizMode('browse')}
            className="px-5 py-2.5 rounded-full border border-border text-sm font-medium hover:bg-muted transition-colors"
          >
            ← Back to Bank
          </button>
        </div>
        <QuizInterface
          questions={sessionQuestions}
          mode="practice"
          onComplete={(score) => {
            sessionQuestions.forEach((q, i) => {
              // record all answers as seen
              recordAnswer(q.id, i < Math.round(sessionQuestions.length * score / 100));
            });
          }}
        />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-up">
      <div>
        <h1 className="text-3xl font-black mb-2">Question Bank</h1>
        <p className="text-muted-foreground">
          {questions.length} original ACE-CPT style questions across all competency areas
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-panel p-5">
          <div className="flex items-center gap-3 mb-2">
            <HelpCircle size={20} className="text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Total Questions</span>
          </div>
          <div className="text-3xl font-black">{questions.length}</div>
        </div>
        <div className="glass-panel p-5">
          <div className="flex items-center gap-3 mb-2">
            <Target size={20} className="text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Questions Attempted</span>
          </div>
          <div className="text-3xl font-black text-primary">{totalAnswered}</div>
        </div>
        <div className="glass-panel p-5">
          <div className="flex items-center gap-3 mb-2">
            <Trophy size={20} className="text-amber-500" />
            <span className="text-sm font-medium text-muted-foreground">Overall Accuracy</span>
          </div>
          <div className="text-3xl font-black text-amber-400">
            {totalAnswered > 0 ? `${accuracy}%` : '—'}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-panel p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Filter size={16} className="text-primary" />
          <span className="font-semibold">Filter Questions</span>
          <span className="text-sm text-muted-foreground ml-2">({filteredQuestions.length} available)</span>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {competencyOptions.map(opt => (
              <button
                key={opt.value}
                onClick={() => setSelectedCompetency(opt.value)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  selectedCompetency === opt.value
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {difficultyOptions.map(opt => (
              <button
                key={opt.value}
                onClick={() => setSelectedDifficulty(opt.value)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  selectedDifficulty === opt.value
                    ? 'bg-amber-500 text-white'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {typeOptions.map(opt => (
              <button
                key={opt.value}
                onClick={() => setSelectedType(opt.value)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  selectedType === opt.value
                    ? 'bg-teal-500 text-white'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Session size */}
        <div className="flex items-center gap-4 pt-2 border-t border-border">
          <span className="text-sm font-medium">Session size:</span>
          {[10, 20, 30, 50].map(n => (
            <button
              key={n}
              onClick={() => setLimit(n)}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                limit === n ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      {/* Start Quiz */}
      <div className="glass-panel p-8 text-center">
        <div className="text-5xl mb-4">🎯</div>
        <h3 className="text-2xl font-bold mb-2">Ready to Practice?</h3>
        <p className="text-muted-foreground mb-6">
          {Math.min(limit, filteredQuestions.length)} questions · Practice mode with instant feedback
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <button
            onClick={() => { setSessionKey(k => k + 1); setQuizMode('practice'); }}
            disabled={filteredQuestions.length === 0}
            className="px-8 py-3.5 bg-primary text-primary-foreground rounded-full font-bold hover:scale-105 transition-transform shadow-lg shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Start Practice Session
          </button>
          <button
            onClick={() => setSessionKey(k => k + 1)}
            className="flex items-center gap-2 px-6 py-3.5 rounded-full border border-border font-medium hover:bg-muted transition-colors"
          >
            <Shuffle size={16} /> Shuffle
          </button>
        </div>
      </div>
    </div>
  );
}
