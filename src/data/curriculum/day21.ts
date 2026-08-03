import type { StudyDay } from '@/types';

const day21: StudyDay = {
  dayNumber: 21,
  title: 'Week 3 Review + Assessment',
  week: 3,
  subtitle: 'Synthesizing Programming, Behavior Change, and Coaching Skills',
  estimatedMinutes: 120,
  topics: [
    'Cardio & Resistance Programming Mastery',
    'Behavior Change Theory Application',
    'Motivational Interviewing Skills',
    'Week 3 Comprehensive Review',
    'Assessment Readiness'
  ],
  objectives: [
    'Synthesize the ACE IFT models for both Cardiorespiratory and Resistance training.',
    'Accurately identify stages of change from client dialogue.',
    'Apply FITT-VP parameters across varying client goals.',
    'Demonstrate retention of Week 3 key facts and concepts.',
    'Prepare for Week 4 specialized topics.'
  ],
  keyTerms: [
    {
      term: 'Synthesis',
      definition: 'The combination of ideas to form a theory or system. In this context, combining your knowledge of anatomy, physiology, and behavioral psychology to design a holistic, individualized client program.'
    },
    {
      term: 'Decision Tree',
      definition: 'A flowchart-like model of decisions and their possible consequences, used to systematically determine the appropriate starting phase or intervention for a client based on their assessments and goals.'
    }
  ],
  lessons: [
    {id: 'd21_l1',
      title: 'Week 3 Highlights Summary',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          title: 'Nutrition Fundamentals for Trainers',
          content: `pie title Macronutrient Calorie Distribution (Typical Active Client)
    "Carbohydrates (4 kcal/g)" : 50
    "Protein (4 kcal/g)" : 25
    "Fat (9 kcal/g)" : 25`
        },
        {
          type: "text",
          content: `**Day 15: Cardiorespiratory Programming**
We learned the 4 phases of the ACE IFT Cardio model. We mastered the Talk Test to identify VT1 (speech takes effort) and VT2 (speech is limited to short phrases). We applied the FITT-VP principle and used the Karvonen formula (HRR) to calculate precise target heart rates.

**Day 16: Resistance Training Foundations**
We explored the 4 phases of the ACE IFT Resistance model, starting with Stability/Mobility and progressing to Movement, Load, and Performance. We covered the SAID principle, progressive overload, and the variables (sets/reps/rest) required for endurance, hypertrophy, and strength.

**Day 17: Advanced Resistance Training**
We pushed into high performance with HIIT protocols and precise Work-to-Rest ratios. We broke down the Stretch-Shortening Cycle (SSC) in plyometrics, emphasizing the amortization phase and safe landing mechanics. We also touched on complex training (strength paired with power).

**Day 18: Flexibility & Recovery**
We reviewed ACSM flexibility guidelines, differentiating between pre-workout dynamic stretching and post-workout static/PNF stretching. We learned SMR (foam rolling) protocols for autogenic inhibition and discussed the critical signs of Overtraining Syndrome and the paramount importance of sleep.

**Day 19: Behavior Change Theory**
We dove into psychology, mastering the Transtheoretical Model (Stages of Change). We explored the 4 sources of self-efficacy (past performance being the strongest), the habit loop (cue-routine-reward), and Self-Determination Theory (autonomy, competence, relatedness).

**Day 20: Motivational Interviewing & Goals**
We practiced the art of communication using OARS (Open questions, Affirmations, Reflections, Summaries). We learned to listen for Change Talk, use the Readiness Ruler, and construct bulletproof SMART goals.`
        }
      ]
    },
    {id: 'd21_l2',
      title: 'Program Design Decision Tree',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `Use this logical flow when taking on a new client:

\`\`\`text
[ NEW CLIENT INTERVIEW & CLEARANCE ]
            |
            v
[ ASSESSMENTS: Posture, Movement, Aerobic Base ]
            |
    ---------------------------------
    |                               |
[ FAILS MOBILITY / NO BASE ]   [ PASSES BASIC SCREENS ]
    |                               |
    v                               v
[ IFT PHASE 1 ]                [ IFT PHASE 2/3 ]
* Core/Joint Stability         * Teach 5 Movement Patterns
* Sub-VT1 Cardio (Zone 1)      * Progress to Load Training
* High Reps/Bodyweight         * VT1 to VT2 Cardio Intervals
* Build Habit/Self-Efficacy    * Specific Goal Programming (Hypertrophy/Strength)
\`\`\` `
        }
      ]
    },
    {id: 'd21_l3',
      title: 'FITT-VP Ultimate Comparison Table',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `| Variable | Cardiorespiratory (General Health) | Resistance (Hypertrophy Focus) | Flexibility (Static) |
| :--- | :--- | :--- | :--- |
| **Frequency** | 3-5 days/week | 2-3 days/week per muscle group | ≥ 2-3 days/week (daily best) |
| **Intensity** | Moderate (RPE 3-4, below VT1) | 67-85% 1RM (RPE 7-8) | To point of slight tension |
| **Time (Duration)**| 30-60 min/day (150 min/wk total) | 3-6 sets, 6-12 reps per exercise | 10-30 sec hold, 60s total/muscle |
| **Type** | Rhythmic, large muscles (walking) | Multi-joint and single-joint lifts | Static, isolating specific joints |
| **Volume** | >500-1000 MET-mins/week | Variable based on sets x reps x load | 2-4 reps per stretch |
| **Progression**| Increase duration first, max 10%/wk | Increase weight, reps, or decrease rest | Reach deeper range over weeks |`
        }
      ]
    },
    {id: 'd21_l4',
      title: 'Training Variable Quick Reference',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `Memorize this matrix for the exam:

*   **Muscular Endurance:** 15-20+ reps | 50-70% 1RM | 2-3 sets | 30-60s rest
*   **Hypertrophy:** 6-12 reps | 67-85% 1RM | 3-6 sets | 30-90s rest
*   **Maximal Strength:** 1-5 reps | 85-100% 1RM | 2-6 sets | 2-5 min rest
*   **Power:** 1-5 reps | 30-45% 1RM (fast) | 3-5 sets | 2-5 min rest`
        }
      ]
    },
    {id: 'd21_l5',
      title: 'Behavior Change Stage Identification Quiz',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `Test your ability to spot the stage of change. (Answers at bottom)

1.  "I bought a gym membership yesterday and I have an orientation tomorrow."
2.  "My doctor says I have pre-diabetes, but I feel fine. I don't have time to cook."
3.  "I've been tracking my macros and lifting three times a week for 8 months now."
4.  "I know I need to lose weight for my knees, but I just hate sweating."
5.  "I've been going to Zumba classes twice a week for the last 6 weeks!"

*Answers: 1. Preparation, 2. Precontemplation, 3. Maintenance, 4. Contemplation, 5. Action.*`
        }
      ]
    },
    {id: 'd21_l6',
      title: 'Top 25 Week 3 Must-Know Facts',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `1. VT1 is the crossover point where speaking requires noticeable effort.
2. VT2 is the lactate threshold; speech is limited to short phrases.
3. Karvonen formula uses Heart Rate Reserve (Max HR - Resting HR).
4. The talk test is the most practical way to measure intensity.
5. FITT-VP progression should not exceed 10% per week.
6. Phase 1 Resistance focuses on stability and mobility (posture).
7. Phase 3 Resistance focuses on load (hypertrophy/strength).
8. Compound exercises must precede isolation exercises.
9. SAID stands for Specific Adaptation to Imposed Demands.
10. Epley formula for 1RM: Weight x (1 + (Reps/30)).
11. A 1:3 Work-to-Rest ratio is optimal for power/ATP replenishment.
12. The amortization phase in plyometrics must be as brief as possible.
13. Complex training pairs a heavy lift with a biomechanically similar explosive move.
14. Hold static stretches for 10-30 seconds (longer for older adults).
15. Dynamic stretching is for warm-ups; static is for cool-downs.
16. SMR uses autogenic inhibition to release muscle tension.
17. Elevated morning resting heart rate is an early sign of overtraining.
18. Precontemplation stage = no intent to change in the next 6 months.
19. Decisional balance is most critical during the Contemplation stage.
20. Past performance accomplishments are the strongest source of self-efficacy.
21. OARS = Open questions, Affirmations, Reflections, Summaries.
22. "I want to exercise" is Change Talk (Desire).
23. "I don't have time" is Sustain Talk.
24. SMART = Specific, Measurable, Achievable, Relevant, Time-bound.
25. 55% of communication regarding emotions is nonverbal (body language).`
        }
      ]
    },
    {id: 'd21_l7',
      title: '10 Review Q&A Pairs',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `**Q1: Which energy system is primarily targeted with a 1:5 work-to-rest ratio?**
A: The phosphagen (ATP-PC) system.

**Q2: If a client is performing 4 sets of 4 reps at 90% 1RM, what is their primary goal?**
A: Maximal strength.

**Q3: What type of periodization fluctuates volume and intensity on a daily or weekly basis?**
A: Undulating periodization.

**Q4: In the CRAC PNF stretch, what neurological mechanism allows for a deeper stretch?**
A: Reciprocal inhibition (contracting the opposing muscle forces the target muscle to relax).

**Q5: If a client says, "I might start walking next month," what stage of change are they in?**
A: Preparation (intention to act within 30 days).

**Q6: Asking "How important is this to you on a scale of 0 to 10?" is an example of what technique?**
A: The Readiness Ruler.

**Q7: Which source of self-efficacy involves seeing someone similar to yourself succeed?**
A: Vicarious experience.

**Q8: During the Talk Test, if a client can speak, but needs to take a breath in the middle of a standard sentence, where are they relative to the ventilatory thresholds?**
A: At or just slightly above VT1.

**Q9: What is the primary focus of Phase 2 of the ACE IFT Resistance Training model?**
A: Mastering the five primary movement patterns.

**Q10: Why should a trainer 'roll with resistance' rather than arguing when a client uses sustain talk?**
A: Arguing causes the client to defend their position more strongly, increasing resistance. Rolling with it decreases defensiveness.`
        }
      ]
    },
    {id: 'd21_l8',
      title: 'Preview of Week 4: Special Populations & The Business of Training',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `You have mastered the science of the human body and the art of programming. Next week is the final sprint!

In Week 4, we will cover how to modify all of these rules for Special Populations (pregnancy, seniors, youth, and clients with chronic diseases like diabetes and hypertension). Finally, we will cover the crucial legal, ethical, and business guidelines required to protect yourself and thrive in the fitness industry.`
        }
      ]
    }
  ],
  flashcardIds: ['wk3_rev_1', 'wk3_rev_2', 'wk3_rev_3', 'wk3_rev_4', 'wk3_rev_5'],
  questionIds: ['q_day21_1', 'q_day21_2', 'q_day21_3', 'q_day21_4', 'q_day21_5'],
  reflectionPrompt: 'You are 75% of the way through this accelerator. Which topic from Week 3 (Cardio, Resistance, or Psychology) do you feel most confident in, and which requires more review this weekend?',
  checklist: [
    'Complete the Week 3 Cumulative Assessment.',
    'Review any missed questions and cross-reference with the daily content.',
    'Ensure all flashcards for Days 15-20 are memorized.',
    'Take a well-deserved rest day before Week 4 begins.'
  ],
  confidenceAreas: [
    'Comprehensive Program Design',
    'Behavioral Psychology Integration',
    'Test-Taking Readiness',
    'Information Synthesis'
  ]
};

export default day21;
export { day21 };
