import type { Flashcard } from '@/types';

import { exerciseScienceFlashcards } from './exercise-science';
import { anatomyBiomechanicsFlashcards } from './anatomy-biomechanics';
import { fitnessAssessmentFlashcards } from './fitness-assessment';
import { programDesignFlashcards } from './program-design';
import { behaviorChangeFlashcards } from './behavior-change';
import { specialPopulationsFlashcards } from './special-populations';
import { professionalResponsibilitiesFlashcards } from './professional-responsibilities';

export const flashcards: Flashcard[] = [
  ...exerciseScienceFlashcards,
  ...anatomyBiomechanicsFlashcards,
  ...fitnessAssessmentFlashcards,
  ...programDesignFlashcards,
  ...behaviorChangeFlashcards,
  ...specialPopulationsFlashcards,
  ...professionalResponsibilitiesFlashcards
];

export {
  exerciseScienceFlashcards,
  anatomyBiomechanicsFlashcards,
  fitnessAssessmentFlashcards,
  programDesignFlashcards,
  behaviorChangeFlashcards,
  specialPopulationsFlashcards,
  professionalResponsibilitiesFlashcards
};

export type { Flashcard };
