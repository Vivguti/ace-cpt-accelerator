'use client';
import { useState } from 'react';
import { Star } from 'lucide-react';

export function ConfidenceRater({ cardId, onRate }: { cardId: string; onRate: (rating: number) => void }) {
  const [hovered, setHovered] = useState(0);

  const labels = ['Not Sure', 'Shaky', 'Getting It', 'Confident', 'Mastered'];

  return (
    <div className="flex flex-col items-center gap-4 bg-secondary p-6 rounded-xl border border-gray-200 dark:border-gray-800 w-full max-w-md mx-auto">
      <div className="text-sm font-medium text-muted-foreground mb-2">How well did you know this?</div>
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((rating) => (
          <button
            key={rating}
            onMouseEnter={() => setHovered(rating)}
            onMouseLeave={() => setHovered(0)}
            onClick={() => onRate(rating)}
            className="p-2 transition-transform hover:scale-110"
          >
            <Star 
              size={32} 
              className={rating <= hovered ? 'fill-accent text-accent' : 'text-gray-300 dark:text-gray-600'} 
            />
          </button>
        ))}
      </div>
      <div className="h-4 text-sm font-bold text-primary">
        {hovered > 0 ? labels[hovered - 1] : ''}
      </div>
    </div>
  );
}
