import type { StudyDay } from '@/types';

const day29: StudyDay = {
  dayNumber: 29,
  title: 'Full 150-Question Practice Exam',
  week: 4,
  subtitle: 'The Ultimate Dress Rehearsal',
  estimatedMinutes: 240,
  topics: ['Practice Exam Execution', 'Test-Taking Strategy', 'Time Management'],
  objectives: [
    'Complete a full 150-question practice exam under timed conditions.',
    'Apply test-taking strategies to handle difficult or tricky questions.',
    'Familiarize yourself with the mental endurance required for the ACE-CPT exam.'
  ],
  keyTerms: [],
  lessons: [
    {
      id: 'd29_l2',
      title: 'ACE Exam Format',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          title: 'Final Review – High-Yield Formula Sheet',
          content: `flowchart TD
    A["📐 Key Formulas"] --> B["Max Heart Rate\n220 − Age"]
    A --> C["Target HR (Karvonen)\nHRR × Intensity% + HRrest"]
    A --> D["BMI\nWeight kg ÷ Height m²"]
    A --> E["1RM Epley Formula\nLoad × (1 + Reps ÷ 30)"]
    A --> F["VO₂max Estimate\nMiles × 1609 ÷ Time + 3.5"]
    A --> G["Calorie Deficit\n3,500 kcal = 1 lb fat"]
    style A fill:#00d4aa,color:#000
    style B fill:#fef3c7,color:#000
    style C fill:#fef3c7,color:#000
    style D fill:#fef3c7,color:#000
    style E fill:#fef3c7,color:#000
    style F fill:#fef3c7,color:#000
    style G fill:#fef3c7,color:#000`
        },
        {
          type: "text",
          content: `
### What to Expect
*   **Length:** 150 multiple-choice questions (25 are experimental and unscored, but you won't know which ones).
*   **Time:** 3 hours (180 minutes).
*   **Format:** Computer-based at a Pearson VUE test center (or online proctored).
*   **Scoring:** It is NOT adaptive (it's a fixed exam). You need a scaled score of 500 (approx. 70%) to pass.
*   **Domains:** 
    *   Client Interviews and Assessments (~20%)
    *   Exercise Science (~20%)
    *   Program Design and Implementation (~30%)
    *   Professional Practice (~30%)
      `
        }
      ]
    },
    {
      id: 'd29_l3',
      title: 'Test-Taking Strategy Guide',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### Strategies for Success
*   **Time Management:** 180 minutes / 150 questions = exactly 1.2 minutes (72 seconds) per question. Aim to answer in 60 seconds to leave 20-30 minutes at the end for review.
*   **Process of Elimination:** Even if you don't know the exact answer, you can almost always eliminate two distractors immediately.
*   **The "TRAINER Answer":** When stuck, ask yourself: "What would a responsible, caring, within-scope CPT do?" Usually, the safest, most client-centered answer is correct.
*   **Tricky Words:** Pay attention to capitalized words like "MOST appropriate", "BEST action", "FIRST thing". These imply multiple answers might be okay, but one is the *textbook* priority.
*   **Never Leave a Blank:** There is no penalty for guessing. An educated guess gives you a 25-50% chance; a blank is an automatic zero.
      `
        }
      ]
    },
    {
      id: 'd29_l4',
      title: 'Flagging Strategy',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
You will have the ability to "flag" questions for review. 
**Rule of thumb:** If you are staring at a question for more than 90 seconds, pick your best guess, flag it, and MOVE ON. Don't let one tricky biomechanics question drain your time and mental energy. Review flagged questions at the end if you have time.
      `
        }
      ]
    },
    {
      id: 'd29_l5',
      title: 'Mental Preparation and Pearson VUE Experience',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
*   **Mental Prep:** Treat exam day as just another study session. You've done the work. Breathe. 
*   **Pearson VUE Expectation:** Arrive early. You will go through a check-in process (ID check, photo, sometimes palm vein scan). All belongings go in a locker. You cannot bring notes. You will be provided with a whiteboard/scratch paper and marker. There is a brief tutorial before the exam clock starts.
      `
        }
      ]
    },
    {
      id: 'd29_l6',
      title: 'A Final Confidence Check',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
Before you start the practice exam, remind yourself of these 10 facts you definitely know:
1. Blood flows from right atrium to right ventricle.
2. Carbohydrates have 4 calories per gram.
3. Lordosis is an excessive lower back arch.
4. Beta-blockers require using RPE.
5. Sarcopenia is age-related muscle loss.
6. Target HR uses the Karvonen formula.
7. Agonist is the prime mover; antagonist opposes.
8. Sagittal plane = flexion/extension.
9. CPTs cannot prescribe diets.
10. Duty, Breach, Causation, Harm = Negligence.

You know this material. Now go prove it to yourself.
      `
        }
      ]
    }
  ],
  flashcardIds: ['fc_science_01', 'fc_anatomy_01', 'fc_assessment_01', 'fc_program_01', 'fc_behavior_01', 'fc_special_01', 'fc_professional_01'],
  questionIds: ['q_practice_001', 'q_practice_002', 'q_practice_003', 'q_practice_004', 'q_practice_150'], 
  reflectionPrompt: 'Navigate to /dashboard/practice-exam and complete the 150 questions. Once finished, reflect on your pacing: Did you feel rushed, or did you manage the 3 hours well?',
  checklist: [
    'Block out 3 uninterrupted hours.',
    'Take the full 150-question practice exam.',
    'Review all incorrect answers immediately after scoring.'
  ],
  confidenceAreas: ['Test Stamina', 'Time Management', 'Exam Strategy']
};

export default day29;
export { day29 };
