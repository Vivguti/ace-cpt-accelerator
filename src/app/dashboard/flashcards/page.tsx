'use client';
import { useState, useMemo } from 'react';
import { flashcards } from '@/data/flashcards';
import { FlashcardViewer } from '@/components/study/FlashcardViewer';
import { useProgress } from '@/hooks/useProgress';
import { Layers, Zap, RotateCcw, Filter } from 'lucide-react';
import type { Competency, Difficulty } from '@/types';

const competencyOptions: { label: string; value: Competency | 'all' }[] = [
  { label: 'All Topics', value: 'all' },
  { label: 'Exercise Science', value: 'exercise-science' },
  { label: 'Anatomy & Biomechanics', value: 'anatomy-biomechanics' },
  { label: 'Fitness Assessment', value: 'fitness-assessment' },
  { label: 'Program Design', value: 'program-design' },
  { label: 'Behavior Change', value: 'behavior-change' },
  { label: 'Special Populations', value: 'special-populations' },
  { label: 'Professional', value: 'professional-responsibilities' },
];

const difficultyOptions: { label: string; value: Difficulty | 'all' }[] = [
  { label: 'All Levels', value: 'all' },
  { label: 'Easy', value: 'easy' },
  { label: 'Medium', value: 'medium' },
  { label: 'Hard', value: 'hard' },
];

export default function FlashcardsPage() {
  const { progress, mounted } = useProgress();
  const [selectedCompetency, setSelectedCompetency] = useState<Competency | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'all'>('all');
  const [sessionKey, setSessionKey] = useState(0);

  const filteredCards = useMemo(() => {
    return flashcards.filter(card => {
      const matchComp = selectedCompetency === 'all' || card.competency === selectedCompetency;
      const matchDiff = selectedDifficulty === 'all' || card.difficulty === selectedDifficulty;
      return matchComp && matchDiff;
    });
  }, [selectedCompetency, selectedDifficulty]);

  const masteredCount = mounted
    ? Object.entries(progress.flashcardConfidence).filter(([, v]) => v >= 4).length
    : 0;

  const avgConfidence = mounted && Object.keys(progress.flashcardConfidence).length > 0
    ? Math.round(
        Object.values(progress.flashcardConfidence).reduce((a, b) => a + b, 0) /
        Object.keys(progress.flashcardConfidence).length * 20
      )
    : 0;

  return (
    <div className="space-y-8 animate-fade-up">
      <div>
        <h1 className="text-3xl font-black mb-2">Flashcard Deck</h1>
        <p className="text-muted-foreground">{flashcards.length} cards across 7 competency areas</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-panel p-5">
          <div className="flex items-center gap-3 mb-2">
            <Zap size={20} className="text-accent" />
            <span className="text-sm font-medium text-muted-foreground">Total Cards</span>
          </div>
          <div className="text-3xl font-black">{flashcards.length}</div>
        </div>
        <div className="glass-panel p-5">
          <div className="flex items-center gap-3 mb-2">
            <Layers size={20} className="text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Mastered (4+ stars)</span>
          </div>
          <div className="text-3xl font-black text-primary">{masteredCount}</div>
        </div>
        <div className="glass-panel p-5">
          <div className="flex items-center gap-3 mb-2">
            <RotateCcw size={20} className="text-stone-700" />
            <span className="text-sm font-medium text-muted-foreground">Avg Confidence</span>
          </div>
          <div className="text-3xl font-black text-stone-800">{avgConfidence}%</div>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-panel p-5">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={16} className="text-primary" />
          <span className="font-semibold">Filter Cards</span>
          <span className="text-sm text-muted-foreground ml-2">({filteredCards.length} cards selected)</span>
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="flex flex-wrap gap-2">
            {competencyOptions.map(opt => (
              <button
                key={opt.value}
                onClick={() => { setSelectedCompetency(opt.value); setSessionKey(k => k + 1); }}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  selectedCompetency === opt.value
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 pt-2 border-t border-border w-full">
            {difficultyOptions.map(opt => (
              <button
                key={opt.value}
                onClick={() => { setSelectedDifficulty(opt.value); setSessionKey(k => k + 1); }}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  selectedDifficulty === opt.value
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Flashcard Viewer */}
      {filteredCards.length > 0 ? (
        <FlashcardViewer key={sessionKey} cards={filteredCards} />
      ) : (
        <div className="glass-panel p-16 text-center">
          <p className="text-muted-foreground">No cards match your filters. Try a different selection.</p>
        </div>
      )}
    </div>
  );
}
