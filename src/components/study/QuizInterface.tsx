'use client';
import { useState } from 'react';
import type { Question } from '@/types';
import { TagBadge } from '../ui/TagBadge';
import { Flag, CheckCircle, XCircle } from 'lucide-react';

interface QuizInterfaceProps {
  questions: Question[];
  mode?: 'practice' | 'exam';
  onComplete?: (score: number) => void;
}

export function QuizInterface({ questions, mode = 'practice', onComplete }: QuizInterfaceProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [completed, setCompleted] = useState(false);
  
  if (!questions || questions.length === 0) return <div>No questions available.</div>;

  const q = questions[currentIndex];
  const answered = answers[currentIndex] !== undefined;
  const isCorrect = answered && answers[currentIndex] === q.correctIndex;

  const handleSelect = (idx: number) => {
    if (mode === 'practice' && answered) return;
    setAnswers({ ...answers, [currentIndex]: idx });
    if (mode === 'practice') {
      setShowExplanation(true);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(c => c + 1);
      setShowExplanation(false);
    } else {
      setCompleted(true);
      const score = Object.keys(answers).reduce((acc, curr) => {
        return acc + (answers[Number(curr)] === questions[Number(curr)].correctIndex ? 1 : 0);
      }, 0);
      const percentage = Math.round((score / questions.length) * 100);
      if (onComplete) onComplete(percentage);
    }
  };

  if (completed) {
    const score = Object.keys(answers).reduce((acc, curr) => acc + (answers[Number(curr)] === questions[Number(curr)].correctIndex ? 1 : 0), 0);
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="glass-panel p-10 text-center max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Quiz Completed</h2>
        <div className="text-6xl font-bold mb-4 gradient-text">{percentage}%</div>
        <p className="text-muted-foreground mb-8">You got {score} out of {questions.length} correct.</p>
        <button onClick={() => { setCompleted(false); setCurrentIndex(0); setAnswers({}); setShowExplanation(false); }} className="px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90">
          Retake Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto w-full">
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2">
          {q.competency && <TagBadge label={q.competency.replace(/-/g, ' ')} />}
          {q.difficulty && <TagBadge label={q.difficulty} color={q.difficulty === 'hard' ? 'red' : q.difficulty === 'medium' ? 'amber' : 'green'} />}
        </div>
        <div className="text-sm font-medium text-foreground">Question {currentIndex + 1} of {questions.length}</div>
      </div>

      <div className="glass-panel p-6 md:p-8 mb-6">
        <h3 className="text-xl md:text-2xl font-semibold mb-8 leading-relaxed">{q.text}</h3>
        
        <div className="space-y-3">
          {q.options.map((opt, idx) => {
            const isSelected = answers[currentIndex] === idx;
            let btnClass = "w-full text-left p-4 rounded-lg border transition-all flex items-center gap-4 ";
            
            if (mode === 'practice' && answered) {
              if (idx === q.correctIndex) {
                btnClass += "bg-green-500/10 border-green-500 text-green-700 dark:text-green-400";
              } else if (isSelected) {
                btnClass += "bg-red-500/10 border-red-500 text-red-700 dark:text-red-400";
              } else {
                btnClass += "bg-secondary border-transparent opacity-50";
              }
            } else {
              if (isSelected) {
                btnClass += "bg-primary/10 border-primary";
              } else {
                btnClass += "bg-secondary border-transparent hover:border-primary/50";
              }
            }

            return (
              <button key={idx} onClick={() => handleSelect(idx)} disabled={mode === 'practice' && answered} className={btnClass}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold bg-background text-foreground shrink-0 border border-current shadow-sm">
                  {String.fromCharCode(65 + idx)}
                </div>
                <div className="flex-1 text-lg">{opt}</div>
                {mode === 'practice' && answered && idx === q.correctIndex && <CheckCircle className="text-green-500" />}
                {mode === 'practice' && answered && isSelected && idx !== q.correctIndex && <XCircle className="text-red-500" />}
              </button>
            );
          })}
        </div>
      </div>

      {showExplanation && (
        <div className="glass-panel p-6 mb-6 bg-secondary/50 border-primary/20 animate-in slide-in-from-top-4">
          <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
            {isCorrect ? <span className="text-green-500 flex items-center gap-2"><CheckCircle size={20}/> Correct!</span> : <span className="text-red-500 flex items-center gap-2"><XCircle size={20}/> Incorrect</span>}
          </h4>
          <p className="text-muted-foreground leading-relaxed">{q.explanation}</p>
        </div>
      )}

      <div className="flex justify-between items-center">
        <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors p-2">
          <Flag size={18} /> Flag for review
        </button>
        <button 
          onClick={nextQuestion} 
          disabled={!answered && mode === 'practice'}
          className="px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors"
        >
          {currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
        </button>
      </div>
    </div>
  );
}
