"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

interface Flashcard {
  id: string;
  front: string;
  back: string;
  category: string;
}

export function FlashcardViewer({ cards }: { cards: Flashcard[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  if (cards.length === 0) return <div>No flashcards available.</div>;
  if (isFinished) return <div className="text-center font-semibold text-xl p-12 bg-white rounded-3xl border shadow-sm">Review Session Complete! 🎉</div>;

  const currentCard = cards[currentIndex];

  const handleFlip = () => setIsFlipped(!isFlipped);

  const handleNext = (confidence: number) => {
    // In a real app, send confidence to DB here to calculate next review date.
    setIsFlipped(false);
    setTimeout(() => {
      if (currentIndex < cards.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        setIsFinished(true);
      }
    }, 150);
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
      <div className="text-xs font-bold text-stone-400 mb-6 tracking-widest uppercase">
        {currentCard.category} • {currentIndex + 1} OF {cards.length}
      </div>
      
      <div 
        className="relative w-full aspect-[4/3] md:aspect-[16/10] cursor-pointer perspective-1000"
        onClick={handleFlip}
      >
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={isFlipped ? "back" : "front"}
            initial={{ rotateX: isFlipped ? -90 : 90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            exit={{ rotateX: isFlipped ? 90 : -90, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <div className={`w-full h-full rounded-3xl p-8 md:p-12 flex items-center justify-center text-center shadow-sm border border-stone-200 transition-colors ${isFlipped ? 'bg-stone-50 text-stone-800' : 'bg-white text-stone-900 shadow-md'}`}>
               <p className={`font-medium leading-relaxed ${isFlipped ? 'text-xl md:text-2xl' : 'text-2xl md:text-3xl'}`}>
                 {isFlipped ? currentCard.back : currentCard.front}
               </p>
               {!isFlipped && (
                  <div className="absolute bottom-6 text-xs text-stone-400 font-medium tracking-wide">
                     Click to flip
                  </div>
               )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className={`mt-8 flex gap-4 transition-all duration-300 ${isFlipped ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
        <Button variant="outline" size="lg" className="border-rose-200 text-rose-600 hover:bg-rose-50 hover:border-rose-300 px-8" onClick={(e) => { e.stopPropagation(); handleNext(1); }}>
          Hard
        </Button>
        <Button variant="outline" size="lg" className="border-amber-200 text-amber-600 hover:bg-amber-50 hover:border-amber-300 px-8" onClick={(e) => { e.stopPropagation(); handleNext(3); }}>
          Good
        </Button>
        <Button variant="outline" size="lg" className="border-emerald-200 text-emerald-600 hover:bg-emerald-50 hover:border-emerald-300 px-8" onClick={(e) => { e.stopPropagation(); handleNext(5); }}>
          Easy
        </Button>
      </div>
    </div>
  );
}
