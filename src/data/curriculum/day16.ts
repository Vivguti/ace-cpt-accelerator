import type { StudyDay } from '@/types';

const day16: StudyDay = {
  dayNumber: 16,
  title: 'Resistance Training Programming — Foundations',
  week: 3,
  subtitle: 'Mastering the ACE IFT Resistance Model, Variables, and Progressive Overload',
  estimatedMinutes: 150,
  topics: [
    'ACE IFT Resistance Training Phases',
    'Training Variables (Sets, Reps, Tempo, Rest)',
    'Progressive Overload & SAID Principle',
    'Periodization Models',
    'Exercise Order and Selection',
    '1RM Estimation Formula'
  ],
  objectives: [
    'Describe the four phases of the ACE IFT Resistance Training model.',
    'Select appropriate training variables (reps, sets, loads) for specific client goals like endurance, hypertrophy, and strength.',
    'Explain the SAID principle and methods of progressive overload.',
    'Differentiate between linear, undulating, and block periodization.',
    'Design foundational resistance programs with correct exercise ordering.',
    'Calculate a 1-Rep Max estimation using the Epley formula.'
  ],
  keyTerms: [
    {
      term: 'Phase 1: Stability & Mobility',
      definition: 'The foundational phase of the ACE IFT Resistance model. It focuses on correcting postural imbalances, improving joint stability (especially core, scapulothoracic, and lumbar), and increasing joint mobility. Training involves low loads, high repetitions, slow tempos, and often utilizes body weight or unstable environments.'
    },
    {
      term: 'Progressive Overload',
      definition: 'The systematic, gradual increase of physiological stress placed upon the body during exercise training. For adaptations (like muscle growth or strength gains) to occur, the body must be forced to adapt to a tension that is above and beyond what it has previously experienced. This can be achieved by increasing weight, volume, or frequency, or decreasing rest.'
    },
    {
      term: 'SAID Principle',
      definition: 'Specific Adaptation to Imposed Demands. This principle states that the human body will adapt specifically to the type of demand placed upon it. If you train with heavy weights for low reps, you will adapt by gaining maximal strength; if you train with light weights for high reps, you adapt by gaining muscular endurance.'
    },
    {
      term: 'Periodization',
      definition: 'The planned, systematic variation of training variables (volume and intensity) over a specified timeframe. It is designed to prevent plateaus, avoid overtraining, and peak performance for a specific goal or event. Common types include linear, undulating, and block periodization.'
    },
    {
      term: 'Tempo',
      definition: 'The speed or rhythm at which an exercise is performed, usually expressed as a 4-digit code (e.g., 4-0-1-0). The numbers represent the duration in seconds of the eccentric phase, the isometric pause at the bottom, the concentric phase, and the isometric pause at the top.'
    }
  ],
  lessons: [
    {id: 'd16_l1',
      title: 'The ACE IFT Resistance Training Phases',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          title: 'Core Stability Training Progression',
          content: `flowchart LR
    S1["Stage 1\nIsolation\nBracing, Dead Bug\nBird Dog"] --> S2["Stage 2\nStatic Stability\nPlank, Side Plank\nGlute Bridge"]
    S2 --> S3["Stage 3\nDynamic Stability\nPallof Press\nCable Chops"]
    S3 --> S4["Stage 4\nFunctional Integration\nDeadlift, Squat\nCarry variations"]
    style S1 fill:#22c55e,color:#000
    style S2 fill:#f59e0b,color:#000
    style S3 fill:#ef4444,color:#fff
    style S4 fill:#7c3aed,color:#fff`
        },
        {
          type: "text",
          content: `The ACE IFT Resistance Training model ensures clients build a safe foundation before lifting heavy or explosive loads.

| Phase | Name | Primary Focus | Typical Variables | Client Profile |
| :--- | :--- | :--- | :--- | :--- |
| **Phase 1** | Stability & Mobility | Correcting posture, core function, joint health. | Bodyweight, 12-20+ reps, slow tempo, daily or multiple times a week. | Beginners, post-rehab, sedentary individuals. |
| **Phase 2** | Movement Training | Mastering the 5 primary movement patterns (bend/lift, single-leg, push, pull, rotate). | Light/moderate loads, 8-12 reps, focus on motor control. | Those with good mobility but lacking movement competence. |
| **Phase 3** | Load Training | Muscular endurance, hypertrophy, and maximal strength. | Moderate/heavy loads, specific rep ranges based on goals, progressive overload. | Intermediate/advanced clients with specific body comp or strength goals. |
| **Phase 4** | Performance Training | Speed, agility, quickness, power, and reactivity. | Explosive tempo, low reps (1-6), plyometrics. | Athletes or highly conditioned clients. |`
        }
      ]
    },
    {id: 'd16_l2',
      title: 'Training Variables Deep Dive: The Goal Matrix',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `Programming requires manipulating volume (sets × reps) and intensity (% 1RM).

| Goal | Repetitions | Intensity (% 1RM) | Sets | Rest Interval | Tempo Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Muscular Endurance** | 15-20+ | 50-70% | 2-3 | 30-60 seconds | 4-0-2-0 (Slow) |
| **Hypertrophy (Muscle Growth)**| 6-12 | 67-85% | 3-6 | 30-90 seconds | 3-0-1-0 (Moderate) |
| **Maximal Strength** | 1-5 | 85-100% | 2-6 | 2-5 minutes | 2-0-1-0 (Controlled) |
| **Power (Explosive)** | 1-5 | 30-45% (speed focus) | 3-5 | 2-5 minutes | x-0-x-0 (Explosive) |

*Note: Tempo format = Eccentric (lowering) - Pause - Concentric (lifting) - Pause.*`
        }
      ]
    },
    {id: 'd16_l3',
      title: 'The SAID Principle Explained',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `The SAID principle (Specific Adaptation to Imposed Demands) is the cornerstone of exercise programming. Your body is a highly efficient machine; it only builds what it specifically needs to survive the stress you give it.

**Examples:**
*   **The Marathoner vs. Powerlifter:** If you force your body to run 20 miles (imposed demand), it will shed unnecessary muscle mass and increase mitochondrial density to become lighter and more oxygen-efficient (specific adaptation). If you force it to squat 400 lbs, it will increase myofibril size and neuromuscular efficiency to move heavy loads.
*   **The Range of Motion Rule:** If you only do half-squats, your nervous system and muscles will only adapt to generate force in that limited range. To be strong in a deep squat, you must train the deep squat.
*   **Velocity Specificity:** If you want to jump higher (fast velocity), doing slow, grinding leg presses will have limited carryover compared to explosive jump squats.`
        }
      ]
    },
    {id: 'd16_l4',
      title: 'Mastering Periodization Models',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `Periodization keeps training fresh and forces continuous adaptation.

| Type | How It Works | Best For | Original Analogy |
| :--- | :--- | :--- | :--- |
| **Linear Periodization** | Progressively increasing intensity (weight) while decreasing volume (reps) over weeks or months. | Beginners, peaking for a specific powerlifting meet. | Building a pyramid: You start with a wide, high-volume base and slowly build up to a heavy, low-volume peak. |
| **Undulating Periodization** | Microcycle (daily or weekly) variations in volume and intensity. E.g., Monday=Strength(5 reps), Wed=Hypertrophy(10 reps), Fri=Endurance(15 reps). | Intermediate/Advanced, athletes needing multiple traits. | Cross-training your muscles weekly to avoid boredom and hit all energy systems simultaneously. |
| **Block Periodization** | Breaking training into distinct 3-4 week 'blocks' focused intensely on one specific trait (e.g., a Hypertrophy block, then a Strength block, then a Power block). | Advanced athletes, athletes with long off-seasons. | Going to college: You take a semester (block) focused on Math, then a semester focused on Science, mastering one before moving on. |`
        }
      ]
    },
    {id: 'd16_l5',
      title: 'Exercise Order Rationale',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `The order of exercises in a workout dictates the energy available to perform them safely and effectively. The golden rules of exercise order:

1.  **Power before Strength:** Plyometrics, Olympic lifts, and jumps require a fresh central nervous system (CNS). Always do these first when fatigue is zero.
2.  **Compound before Isolation:** Multi-joint exercises (Squats, Deadlifts, Bench Press) require massive energy and stabilize multiple joints. If you exhaust your triceps with kickbacks before bench pressing, your bench press will fail prematurely due to tricep fatigue, not chest fatigue.
3.  **Large Muscles before Small Muscles:** Train legs and back before biceps and calves.
4.  **High Intensity before Low Intensity:** Do your heaviest sets early in the workout.`
        }
      ]
    },
    {id: 'd16_l6',
      title: 'Methods of Progressive Overload',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `Adding weight is not the only way to progress a client. If a client is stuck, pull a different lever:
*   **Load (Intensity):** Increase the weight lifted.
*   **Volume:** Increase the number of repetitions or sets.
*   **Density (Rest):** Decrease the rest periods between sets while maintaining the same weight and reps.
*   **Frequency:** Train the muscle group more times per week.
*   **Complexity:** Move from a stable machine to a free weight, or bilateral to unilateral (e.g., Leg Press to Barbell Squat to Bulgarian Split Squat).
*   **Range of Motion:** Squat slightly deeper with the same weight.
*   **Tempo:** Increase the time under tension by slowing down the eccentric (lowering) phase.`
        }
      ]
    },
    {id: 'd16_l7',
      title: '1RM Estimation: The Epley Formula',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `Testing a true 1-Repetition Maximum (1RM) is dangerous for beginners. Instead, we use submaximal testing and estimation formulas. The most common is the Epley Formula.

**Formula: 1RM = Weight Lifted × (1 + (Reps / 30))**

*Example:* Your client performs a barbell squat with 135 lbs for 8 repetitions before reaching technical failure.
1. Divide reps by 30: 8 / 30 = 0.266
2. Add 1: 1 + 0.266 = 1.266
3. Multiply by weight: 135 × 1.266 = **171 lbs.**

Your client's estimated 1RM is roughly 171 lbs. You can now calculate their training zones (e.g., 75% of 171 = ~128 lbs for hypertrophy training).`
        }
      ]
    },
    {id: 'd16_l8',
      title: 'Client Example: Starter Program for a 28-Year-Old Male',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `**The Client:** Mark, 28 years old. Cleared for exercise, decent mobility, but has never lifted weights. Goal: Build muscle and get stronger.

**Phase:** Start in **Phase 2: Movement Training** (assuming Phase 1 mobility assessments were cleared). We must teach him *how* to move before loading him heavily.

**The 4-Week Plan (Full Body, 3x/week):**
*   **Focus:** Mastering the 5 primary movement patterns.
*   **Variables:** 2-3 sets, 10-12 reps, light-moderate load, 60 seconds rest, controlled tempo (3-0-1-0) to focus on motor learning.

**Sample Workout A:**
1.  **Bend/Lift:** Goblet Squat (teaches torso positioning better than barbell).
2.  **Push:** Push-ups (modify to knees or incline if needed to maintain perfect plank).
3.  **Pull:** TRX Rows or Cable Rows (focus on scapular retraction).
4.  **Single-Leg:** Stationary Lunges (split squat).
5.  **Core/Rotation:** Pallof Press (anti-rotation core stability).

*Progression over 4 weeks:* Keep the exercises exactly the same. Focus on improving form, increasing range of motion, and slightly increasing weight only when 3 sets of 12 reps are completed with perfect technique.`
        }
      ]
    }
  ],
  flashcardIds: ['rt_1', 'rt_2', 'rt_3', 'rt_4', 'rt_5'],
  questionIds: ['q_day16_1', 'q_day16_2', 'q_day16_3'],
  reflectionPrompt: 'Think about your own workouts. Are you applying the SAID principle effectively toward your goals, or are your training variables misaligned with what you actually want to achieve?',
  checklist: [
    'Memorize the sets/reps/rest matrix for endurance, hypertrophy, strength, and power.',
    'Understand the rationale behind exercise order (compound before isolation).',
    'Review the different types of periodization.',
    'Practice calculating a 1RM using the Epley formula.'
  ],
  confidenceAreas: [
    'IFT Resistance Phases',
    'Training Variables',
    'SAID Principle',
    'Exercise Programming Rules'
  ]
};

export default day16;
export { day16 };
