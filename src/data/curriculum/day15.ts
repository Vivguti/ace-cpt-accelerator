import type { StudyDay } from '@/types';

const day15: StudyDay = {
  dayNumber: 15,
  title: 'Cardiorespiratory Training Programming',
  week: 3,
  subtitle: 'Mastering the ACE IFT Cardiorespiratory Model and FITT-VP Principles',
  estimatedMinutes: 120,
  topics: [
    'ACE IFT Cardiorespiratory Model Phases',
    'Ventilatory Thresholds (VT1 and VT2)',
    'FITT-VP Principle for Cardio',
    'Karvonen Formula and Heart Rate Training',
    'Borg RPE Scale',
    'Warm-up and Cool-down Rationale'
  ],
  objectives: [
    'Identify and explain the four phases of the ACE IFT Cardiorespiratory Training model.',
    'Differentiate between VT1 and VT2 using the talk test.',
    'Apply the FITT-VP principle to design safe and effective cardiorespiratory programs.',
    'Calculate target heart rate using the Karvonen formula (Heart Rate Reserve method).',
    'Design cardio programs for various client levels.'
  ],
  keyTerms: [
    {
      term: 'First Ventilatory Threshold (VT1)',
      definition: 'The point during exercise at which breathing rate begins to increase disproportionately to the increase in oxygen consumption. It marks the transition from primarily fat oxidation to a mix of fat and carbohydrate oxidation. At this threshold, a person can still speak in full sentences, though it requires slightly more effort than at rest. Training at or below VT1 builds the aerobic base and is highly sustainable.'
    },
    {
      term: 'Second Ventilatory Threshold (VT2)',
      definition: 'Also known as the respiratory compensation threshold or lactate threshold, VT2 is the point at which lactic acid accumulates rapidly in the blood. Breathing becomes rapid and heavy, and speaking is limited to very short phrases or single words. Exercise at or above VT2 is highly intense, anaerobic, and can only be sustained for short durations.'
    },
    {
      term: 'Karvonen Formula',
      definition: 'A mathematical formula that helps determine target heart rate (THR) training zones. It uses maximum heart rate (MHR) and resting heart rate (RHR) to calculate heart rate reserve (HRR), which provides a more personalized target than using MHR alone. The formula is: THR = ((MHR - RHR) × % intensity) + RHR.'
    },
    {
      term: 'FITT-VP',
      definition: 'An acronym used to prescribe and progress exercise programs safely and effectively. It stands for Frequency, Intensity, Time, Type, Volume, and Progression. By systematically manipulating these variables, personal trainers can help clients achieve specific cardiorespiratory adaptations and prevent overtraining.'
    },
    {
      term: 'Borg RPE Scale',
      definition: 'The Rating of Perceived Exertion (RPE) scale is a subjective measure of exercise intensity. The classic Borg scale ranges from 6 to 20, where 6 represents no exertion and 20 represents maximal exertion. A modified 0 to 10 category ratio scale is also commonly used. RPE is particularly useful for clients taking medications that affect heart rate, such as beta-blockers.'
    }
  ],
  lessons: [
    {id: 'd15_l1',
      title: 'The ACE IFT Cardiorespiratory Continuum',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          title: 'Lower Body Anatomy Overview',
          content: `flowchart TD
    A["🦵 Lower Body Muscles"] --> B["Hip Extensors"]
    A --> C["Hip Flexors"]
    A --> D["Knee Extensors"]
    A --> E["Knee Flexors"]
    A --> F["Ankle Plantar Flexors"]
    B --> B1["Gluteus Maximus\nBiceps Femoris\nSemimembranosus\nSemitendinosus"]
    C --> C1["Iliopsoas\nRectus Femoris\nTensor Fascia Latae"]
    D --> D1["Quadriceps Group\n(4 muscles)"]
    E --> E1["Hamstrings Group\n(3 muscles)"]
    F --> F1["Gastrocnemius\nSoleus"]
    style A fill:#00d4aa,color:#000`
        },
        {
          type: "text",
          content: `The ACE Integrated Fitness Training (IFT) model for cardiorespiratory training is a systematic, progressive approach designed to improve health, fitness, and performance. It is divided into four distinct phases, though it functions as a continuum rather than rigid boxes.

\`\`\`text
[Aerobic Base] ---> [Aerobic Efficiency] ---> [Anaerobic Endurance] ---> [Anaerobic Power]
   Phase 1                 Phase 2                    Phase 3                    Phase 4
  Below VT1             At/Above VT1               Between VT1/VT2            Above VT2
  RPE 3-4 (0-10)        RPE 5-6 (0-10)             RPE 7-8 (0-10)             RPE 9-10
  Talk comfortably      Talk with effort           Short phrases only         Cannot talk
\`\`\`

**Phase 1: Aerobic Base Training**
The goal is to develop a foundational aerobic base. Exercise is performed below VT1, meaning the client can pass the talk test easily, speaking in full sentences. This zone (Zone 1) feels comfortable and is highly sustainable. It is the mandatory starting point for beginners, sedentary individuals, or those returning from a long hiatus.

**Phase 2: Aerobic Efficiency Training**
Once a client can sustain 20-30 minutes of Phase 1 training, they move to Phase 2. The focus shifts to increasing aerobic efficiency and fat oxidation. Training incorporates intervals at or slightly above VT1 (moving into Zone 2). The talk test indicates the client can still speak, but it requires noticeable effort. 

**Phase 3: Anaerobic Endurance Training**
This phase is for clients with performance goals. It involves training between VT1 and VT2 (Zone 2 and Zone 3). The intensity is challenging and builds anaerobic endurance. The talk test reveals that speech is limited to short phrases. Intervals are used to push the lactate threshold higher.

**Phase 4: Anaerobic Power Training**
Reserved for highly conditioned individuals and athletes, Phase 4 focuses on short, all-out bursts above VT2 (Zone 3+). The talk test is impossible. Training here improves speed, power, and high-intensity interval capacity.`
        }
      ]
    },
    {id: 'd15_l2',
      title: 'Decoding VT1 and VT2: The Talk Test Analogy',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `Understanding ventilatory thresholds is crucial for practical programming without expensive lab equipment. The Talk Test is the most accessible way to gauge these thresholds.

Think of it like driving a car on the highway:

**Below VT1 (The Scenic Drive):**
You are cruising at 55 mph with the windows down. You can comfortably have a deep, philosophical conversation with your passenger without losing your breath. You could drive like this for hours. This is Zone 1, purely aerobic.

**At VT1 (Speeding Up):**
You increase speed to 75 mph. You can still talk to your passenger, but you have to focus more on the road, and you might take a breath in the middle of a long sentence. You are entering the transition zone where fat burning is maximized, but carbohydrate utilization is increasing.

**Between VT1 and VT2 (The Fast Lane):**
You are pushing 90 mph. You are gripping the steering wheel tight. If your passenger asks you a question, you answer in quick, choppy phrases: "Yeah." "Watch out." "Hold on." You can sustain this speed for a little while, but it's demanding. This is Zone 2, building anaerobic endurance.

**Above VT2 (The Drag Race):**
You floor it to 120 mph. Total focus is required. You cannot speak at all. The engine (your muscles) is flooding with byproducts (lactate) faster than they can be cleared. You can only sustain this for a very short, explosive duration. This is Zone 3, anaerobic power.`
        }
      ]
    },
    {id: 'd15_l3',
      title: 'The FITT-VP Principle Applied to Cardio',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `The FITT-VP principle provides the framework for designing exercise prescriptions.

| Variable | Definition | Cardio Recommendations (General Health) | Cardio Recommendations (Fitness/Performance) |
| :--- | :--- | :--- | :--- |
| **Frequency** | How often | 5 days/week (moderate) or 3 days/week (vigorous) | 3-5 days/week (mixed intensities) |
| **Intensity** | How hard | Moderate (40-59% HRR, RPE 3-4) | Vigorous (60-89% HRR, RPE 5-7+) |
| **Time** | How long | 30-60 min/day (150 min/week) | 20-60 min/day (75 min/week vigorous) |
| **Type** | What kind | Continuous, rhythmic, large muscle groups (walking, cycling, swimming, rowing) | Variable modalities, high-intensity intervals, sport-specific drills |
| **Volume** | Total amount | ≥ 500-1000 MET-minutes/week or ~1000 kcals/week | Progressively increasing based on goals |
| **Progression** | How to advance | Increase time/duration first, then intensity. *Rule of thumb: increase by no more than 10% per week.* | Manipulate intervals, decrease rest, increase peak intensity. |`
        }
      ]
    },
    {id: 'd15_l4',
      title: 'Mastering the Karvonen Formula',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `While calculating a percentage of Maximum Heart Rate (MHR = 220 - age) is easy, it is often inaccurate because it ignores a client's resting fitness level. The Karvonen Formula uses Heart Rate Reserve (HRR) for a much more individualized target.

**The Formula:**
Target Heart Rate (THR) = ((Max HR - Resting HR) × % intensity) + Resting HR

**Step-by-Step Example:**
Meet John. He is 40 years old, has a resting heart rate (RHR) of 70 bpm, and wants to train at a moderate intensity of 60%.

1. **Calculate Estimated Max HR:** 220 - 40 = 180 bpm. *(Note: ACE also recommends the Gellish formula: 206.9 - (0.67 x age), but 220-age is standard for basic exams unless specified).*
2. **Calculate Heart Rate Reserve (HRR):** Max HR (180) - RHR (70) = 110 bpm.
3. **Calculate the Percentage:** 110 × 0.60 (60%) = 66 bpm.
4. **Add Back Resting HR:** 66 + 70 = **136 bpm**.

John's target heart rate for a 60% intensity workout is 136 beats per minute.`
        }
      ]
    },
    {id: 'd15_l5',
      title: 'Borg RPE Scale and Exercise Examples',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `The Rating of Perceived Exertion (RPE) scale is vital, especially when heart rate monitors fail or when clients are on medications like beta-blockers that blunt heart rate response.

| Original Borg Scale (6-20) | Modified Scale (0-10) | Description | Talk Test | Example Activity |
| :---: | :---: | :--- | :--- | :--- |
| 6-8 | 0-1 | Very, very light | Effortless | Sitting, very slow strolling |
| 9-10 | 2-3 | Very light | Full sentences | Leisurely dog walking |
| 11-12 | 4 | Fairly light (Phase 1) | Easy conversation | Brisk walking, light cycling |
| 13-14 | 5-6 | Somewhat hard (Phase 2, VT1) | Sentences require effort | Jogging, steady-state elliptical |
| 15-16 | 7-8 | Hard (Phase 3, VT2) | Short phrases only | Fast running, intense spin class |
| 17-18 | 9 | Very hard (Phase 4) | Cannot speak | Sprints, HIIT intervals |
| 19-20 | 10 | Maximal exertion | Gasping | All-out max effort sprint |`
        }
      ]
    },
    {id: 'd15_l6',
      title: 'The Rationale for Warm-ups and Cool-downs',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `Cardio sessions should always include a 5-10 minute warm-up and cool-down.

**Warm-up Rationale:**
- **Physiological transition:** Gradually increases heart rate, blood pressure, and respiration.
- **Vascular dilation:** Redirects blood flow from internal organs to working muscles.
- **Enzyme activity:** Increases muscle temperature, optimizing enzyme activity for energy production.
- **Nervous system:** Enhances neuromuscular transmission and motor unit recruitment.

**Cool-down Rationale:**
- **Venous return:** Prevents blood pooling in the extremities by maintaining the muscle pump action.
- **Heart rate recovery:** Allows a gradual decrease in heart rate and blood pressure, preventing dizziness or fainting.
- **Metabolic clearance:** Aids in the removal of metabolic byproducts like lactic acid.
- **Psychological transition:** Provides a mental shift from exertion to rest.`
        }
      ]
    },
    {id: 'd15_l7',
      title: 'Cardio Session Design: Beginner, Intermediate, Advanced',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `**Beginner (Phase 1 Focus - Sedentary Client Starting Out)**
*   **Warm-up:** 5 mins slow walking (RPE 2)
*   **Conditioning:** 15-20 mins continuous brisk walking (RPE 3-4, below VT1, full sentences)
*   **Cool-down:** 5 mins slow walking + light static stretching

**Intermediate (Phase 2 Focus - Improving Fitness & Fat Burning)**
*   **Warm-up:** 5 mins jogging (RPE 3)
*   **Conditioning:** 30 mins total. Alternating 5 mins steady-state jog (below VT1) with 3 mins higher intensity run (at/just above VT1, RPE 5-6, sentences take effort).
*   **Cool-down:** 5 mins walking + stretching

**Advanced (Phase 3/4 Focus - Performance & Speed)**
*   **Warm-up:** 10 mins progressive build (walk to run)
*   **Conditioning:** 4x4 Intervals. 4 mins running at VT2 (RPE 7-8, short phrases) followed by 4 mins active recovery jog (below VT1). Repeat 4 times.
*   **Cool-down:** 10 mins slow jog/walk + stretching`
        }
      ]
    },
    {id: 'd15_l8',
      title: 'Client Example: Programming for a Sedentary 50-Year-Old',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `**The Client:** Susan, 50 years old, completely sedentary for the past 5 years. She wants to improve her health and lose a little weight. She has no contraindications to exercise.

**Assessment:** Susan is currently in **Phase 1 (Aerobic Base)** of the ACE IFT model.

**The Program Design:**
1.  **Frequency:** We will start with 3 days per week to build consistency without overwhelming her.
2.  **Intensity:** RPE 3-4 on the 0-10 scale. She MUST be able to talk comfortably. We will use the talk test rather than heart rate to avoid confusion.
3.  **Time:** Start with 15-20 minutes of continuous movement. If 15 minutes is too hard, we will break it down into two 10-minute sessions (morning/evening).
4.  **Type:** Walking on a flat treadmill or outdoor paved path. Low impact, highly accessible.
5.  **Progression Plan:** We will focus strictly on increasing *duration* first. Once she can walk comfortably for 30 continuous minutes at RPE 4 on most days of the week, we can consider introducing slight inclines or very brief speed intervals (transitioning toward Phase 2). We will increase duration by no more than 10% per week.`
        }
      ]
    }
  ],
  flashcardIds: ['cardio_1', 'cardio_2', 'cardio_3', 'cardio_4', 'cardio_5'],
  questionIds: ['q_day15_1', 'q_day15_2', 'q_day15_3'],
  reflectionPrompt: 'Recall a time you pushed yourself too hard during a cardio workout. Based on the VT1/VT2 talk test, which zone were you likely in, and how did it feel compared to a steady, comfortable state?',
  checklist: [
    'Memorize the 4 phases of the ACE IFT cardio model.',
    'Practice calculating the Karvonen formula at least three times.',
    'Understand the relationship between the Talk Test, RPE, and VT1/VT2.',
    'Review the FITT-VP progression rule (no more than 10% per week).'
  ],
  confidenceAreas: [
    'ACE IFT Model Phases',
    'Ventilatory Thresholds',
    'Heart Rate Math',
    'FITT-VP Application'
  ]
};

export default day15;
export { day15 };
