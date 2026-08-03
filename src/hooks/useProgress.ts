'use client';
import { useState, useEffect } from 'react';
import type { UserProgress } from '@/types';

const STORAGE_KEY = 'ace-cpt-progress';
const VERSION_KEY = 'ace-cpt-version';
const CURRENT_VERSION = '2';

const defaultProgress: UserProgress = {
  dayCompletions: {},
  flashcardConfidence: {},
  questionResults: {},
  streak: 0,
  lastStudied: '',
  weeklyScores: {},
};

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Version-gated load: wipe stale data from old builds
    const storedVersion = localStorage.getItem(VERSION_KEY);
    if (storedVersion !== CURRENT_VERSION) {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.setItem(VERSION_KEY, CURRENT_VERSION);
      setProgress(defaultProgress);
      return;
    }
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setProgress(JSON.parse(saved));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  const saveProgress = (newProgress: UserProgress) => {
    setProgress(newProgress);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newProgress));
  };

  const markDayComplete = (dayNumber: number) => {
    saveProgress({
      ...progress,
      dayCompletions: { ...progress.dayCompletions, [dayNumber]: true },
      lastStudied: new Date().toISOString()
    });
  };

  const setFlashcardConfidence = (cardId: string, confidence: number) => {
    saveProgress({
      ...progress,
      flashcardConfidence: { ...progress.flashcardConfidence, [cardId]: confidence }
    });
  };

  const recordAnswer = (questionId: string, isCorrect: boolean) => {
    saveProgress({
      ...progress,
      questionResults: { ...progress.questionResults, [questionId]: isCorrect }
    });
  };

  const saveWeeklyScore = (week: number, score: number) => {
    saveProgress({
      ...progress,
      weeklyScores: { ...progress.weeklyScores, [week]: score }
    });
  };

  const savePracticeExamScore = (score: number) => {
    saveProgress({
      ...progress,
      practiceExamScore: score
    });
  };

  const getCompletedDaysCount = () => {
    return Object.values(progress.dayCompletions).filter(Boolean).length;
  };

  const getWeekProgress = (week: number) => {
    // 1-7, 8-14, 15-21, 22-28
    const start = (week - 1) * 7 + 1;
    const end = week === 4 ? 30 : start + 6;
    let completed = 0;
    let total = end - start + 1;
    for (let i = start; i <= end; i++) {
      if (progress.dayCompletions[i]) completed++;
    }
    return (completed / total) * 100;
  };

  const getCompetencyAccuracy = (competency: string) => {
    return 75; // Mock for now
  };

  const resetProgress = () => {
    saveProgress(defaultProgress);
  };

  return {
    progress,
    mounted,
    markDayComplete,
    setFlashcardConfidence,
    recordAnswer,
    saveWeeklyScore,
    savePracticeExamScore,
    getCompletedDaysCount,
    getWeekProgress,
    getCompetencyAccuracy,
    resetProgress
  };
}
