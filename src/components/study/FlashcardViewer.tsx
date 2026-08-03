'use client';
import { useState, useEffect } from 'react';
import type { Flashcard } from '@/types';
import { ConfidenceRater } from './ConfidenceRater';
import { ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
import { TagBadge } from '../ui/TagBadge';

export function FlashcardViewer({ cards, onComplete }: { cards: Flashcard[]; onComplete?: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (completed) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped(f => !f);
      } else if (e.code === 'ArrowLeft' && !isFlipped) {
        prevCard();
      } else if (e.code === 'ArrowRight' && !isFlipped) {
        nextCard();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, isFlipped, completed]);

  if (!cards || cards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-16 text-center">
        <div className="text-6xl mb-6">🃏</div>
        <h3 className="text-xl font-bold mb-2">No Cards Found</h3>
        <p className="text-muted-foreground">No flashcards match your current filters.</p>
      </div>
    );
  }

  if (completed) {
    return (
      <div className="flex flex-col items-center justify-center p-16 text-center space-y-6">
        <div className="text-6xl">🎉</div>
        <h2 className="text-3xl font-bold gradient-text">Session Complete!</h2>
        <p className="text-muted-foreground text-lg">You reviewed all {cards.length} cards.</p>
        <button
          onClick={() => { setCompleted(false); setCurrentIndex(0); setIsFlipped(false); }}
          className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-bold hover:opacity-90 transition-opacity"
        >
          Study Again
        </button>
      </div>
    );
  }

  const card = cards[currentIndex];

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      if (currentIndex < cards.length - 1) {
        setCurrentIndex(c => c + 1);
      } else {
        setCompleted(true);
        if (onComplete) onComplete();
      }
    }, 200);
  };

  const prevCard = () => {
    if (currentIndex > 0) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex(c => c - 1), 200);
    }
  };

  const diffColor = card.difficulty === 'hard' ? 'red' : card.difficulty === 'medium' ? 'amber' : 'green';

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center gap-6">
      {/* Progress */}
      <div className="w-full flex items-center gap-4 px-2">
        <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
          {currentIndex + 1} / {cards.length}
        </span>
        <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${((currentIndex + 1) / cards.length) * 100}%` }}
          />
        </div>
        <span className="text-xs text-muted-foreground">Space to flip</span>
      </div>

      {/* Card */}
      <div
        className="flip-card w-full cursor-pointer"
        style={{ height: '340px' }}
        onClick={() => setIsFlipped(f => !f)}
      >
        <div className={`flip-card-inner w-full h-full ${isFlipped ? 'flipped' : ''}`}>
          {/* Front */}
          <div className="flip-card-front absolute inset-0 rounded-2xl border border-border bg-card shadow-xl p-8 flex flex-col">
            <div className="flex justify-between items-start">
              <TagBadge label={card.competency.replace(/-/g, ' ')} color="teal" />
              <TagBadge label={card.difficulty} color={diffColor as 'red' | 'amber' | 'green'} />
            </div>
            <div className="flex-1 flex items-center justify-center text-xl md:text-2xl font-semibold text-center leading-relaxed mt-4">
              {card.front}
            </div>
            <div className="flex justify-center items-center gap-2 text-muted-foreground/50 mt-4">
              <RotateCw size={18} />
              <span className="text-xs">Click or press Space to reveal</span>
            </div>
          </div>

          {/* Back */}
          <div className="flip-card-back absolute inset-0 rounded-2xl border border-primary/30 bg-primary/5 shadow-xl p-8 flex flex-col">
            <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
              <div className="text-lg md:text-xl font-bold leading-relaxed">{card.back}</div>
              {card.hint && (
                <div className="text-sm text-muted-foreground bg-background/70 rounded-xl px-4 py-3 italic">
                  💡 {card.hint}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      {isFlipped ? (
        <div className="w-full animate-fade-up">
          <ConfidenceRater cardId={card.id} onRate={() => nextCard()} />
        </div>
      ) : (
        <div className="flex gap-4 w-full items-center justify-between">
          <button
            onClick={prevCard}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary text-secondary-foreground font-medium disabled:opacity-30 hover:bg-secondary/80 transition-colors"
          >
            <ChevronLeft size={18} /> Prev
          </button>
          <button
            onClick={() => setIsFlipped(true)}
            className="px-8 py-2.5 rounded-full bg-primary text-primary-foreground font-bold hover:opacity-90 transition-opacity"
          >
            Flip Card
          </button>
          <button
            onClick={nextCard}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary text-secondary-foreground font-medium hover:bg-secondary/80 transition-colors"
          >
            Next <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
