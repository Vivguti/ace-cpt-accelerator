import type { Question } from '@/types';

import { exerciseScienceQuestions } from './exercise-science';
import { behaviorChangeQuestions } from './behavior-change';
import { professionalResponsibilitiesQuestions } from './professional-responsibilities';
import { programDesignQuestions } from './program-design';
import { specialPopulationsQuestions } from './special-populations';

export const questions: Question[] = [
  ...exerciseScienceQuestions,
  ...behaviorChangeQuestions,
  ...professionalResponsibilitiesQuestions,
  ...programDesignQuestions,
  ...specialPopulationsQuestions,
] as Question[];

export {
  exerciseScienceQuestions,
  behaviorChangeQuestions,
  professionalResponsibilitiesQuestions,
  programDesignQuestions,
  specialPopulationsQuestions,
};

export default questions;
