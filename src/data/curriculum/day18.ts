import type { StudyDay } from '@/types';

const day18: StudyDay = {
  dayNumber: 18,
  title: 'Flexibility, Recovery & Mobility Programming',
  week: 3,
  subtitle: 'Optimizing Tissue Health, Range of Motion, and Systemic Recovery',
  estimatedMinutes: 90,
  topics: [
    'ACSM Flexibility Guidelines',
    'Types of Stretching (Static, Dynamic, PNF)',
    'Self-Myofascial Release (SMR / Foam Rolling)',
    'Dynamic Warm-up Design',
    'Recovery Spectrums (Active vs. Passive)',
    'Overtraining Syndrome (OTS) and Sleep'
  ],
  objectives: [
    'Apply ACSM recommendations for flexibility programming.',
    'Differentiate between static, dynamic, and PNF stretching techniques and know when to apply them.',
    'Instruct clients on proper SMR (foam rolling) protocols.',
    'Design an effective dynamic warm-up specific to the workout ahead.',
    'Identify the signs of Overtraining Syndrome and recommend appropriate recovery strategies.'
  ],
  keyTerms: [
    {
      term: 'Static Stretching',
      definition: 'Passively taking a muscle to the point of tension (mild discomfort) and holding it for 15-60 seconds. Best performed post-workout or independently to improve long-term tissue extensibility. Doing it aggressively pre-workout can temporarily decrease muscle power output.'
    },
    {
      term: 'Dynamic Stretching',
      definition: 'Active movements where joints and muscles go through a full range of motion. Examples include leg swings and arm circles. Best utilized in a warm-up to increase tissue temperature, blood flow, and neuromuscular activation prior to training.'
    },
    {
      term: 'Proprioceptive Neuromuscular Facilitation (PNF)',
      definition: 'An advanced flexibility technique that involves both stretching and contracting the targeted muscle group. It utilizes autogenic and reciprocal inhibition reflexes to achieve deeper stretches. Common types include Hold-Relax, Contract-Relax, and Hold-Relax with Agonist Contraction (CRAC).'
    },
    {
      term: 'Self-Myofascial Release (SMR)',
      definition: 'A technique used to relieve tension in the myofascial network (fascia and muscle). Using a tool like a foam roller, the client applies sustained pressure to a trigger point (knot) to stimulate the Golgi tendon organ, resulting in autogenic inhibition and tissue relaxation.'
    },
    {
      term: 'Overtraining Syndrome (OTS)',
      definition: 'A condition resulting from excessive training volume or intensity without adequate recovery. It leads to systemic fatigue, decreased performance, hormonal imbalances, mood disturbances, and increased resting heart rate. It requires significant time off to resolve.'
    }
  ],
  lessons: [
    {id: 'd18_l1',
      title: 'Flexibility Guidelines and When to Stretch',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          title: 'Balance & Proprioception Progression',
          content: `flowchart LR
    L1["Level 1\nTwo-foot stable\nDouble-leg squat\nBasic balance"] --> L2["Level 2\nSingle-leg stable\nSingle-leg stance\nSplit squat"]
    L2 --> L3["Level 3\nTwo-foot unstable\nBosu squat\nBalance board"]
    L3 --> L4["Level 4\nSingle-leg unstable\nBosu single-leg\nAdvanced sport-specific"]
    style L1 fill:#22c55e,color:#000
    style L2 fill:#f59e0b,color:#000
    style L3 fill:#ef4444,color:#fff
    style L4 fill:#7c3aed,color:#fff`
        },
        {
          type: "text",
          content: `Flexibility is often neglected but is a core component of fitness.

**ACSM Recommendations:**
*   **Frequency:** ≥ 2-3 days per week (daily is most effective).
*   **Intensity:** Stretch to the point of feeling tightness or slight discomfort (not pain).
*   **Time:** Hold static stretches for 10-30 seconds. Older adults may benefit from longer holds (30-60 seconds).
*   **Volume:** 2-4 repetitions per muscle group, accumulating 60 seconds of total stretching time per muscle.

**The Timing Rule:**
*   **Pre-Workout:** Focus on *Dynamic Stretching* and light SMR. You want muscles warm and reactive. Static stretching cold muscles is like stretching a cold rubber band (it might snap), and holding static stretches pre-workout can desensitize the muscle spindles, reducing power and strength.
*   **Post-Workout:** Focus on *Static Stretching* and PNF. Muscles are warm and pliable, making this the optimal time to permanently increase length and range of motion.`
        }
      ]
    },
    {id: 'd18_l2',
      title: 'PNF Technique Breakdown',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `PNF stretching typically requires a partner (or a strap) and yields rapid flexibility gains.

| PNF Technique | Step 1 (Passive Stretch) | Step 2 (Action) | Step 3 (Final Stretch) | Mechanism Used |
| :--- | :--- | :--- | :--- | :--- |
| **Hold-Relax** | Hold stretch for 10 sec. | Client performs *isometric* contraction against partner for 6 sec. | Relax into a deeper passive stretch for 30 sec. | Autogenic Inhibition (GTO activation) |
| **Contract-Relax** | Hold stretch for 10 sec. | Client performs *concentric* contraction against partner resistance. | Relax into a deeper passive stretch for 30 sec. | Autogenic Inhibition |
| **CRAC (Hold-Relax with Agonist Contraction)** | Hold stretch for 10 sec. | Isometric contraction (6 sec) AND client contracts opposite muscle to pull deeper into stretch. | Partner assists holding the new deep stretch for 30 sec. | Autogenic + Reciprocal Inhibition (Most effective) |`
        }
      ]
    },
    {id: 'd18_l3',
      title: 'SMR (Foam Rolling) Protocol Guide',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `Foam rolling is like giving yourself a deep tissue massage. It addresses fascial adhesions and muscular "knots."

**The Protocol:**
1.  **Scan:** Roll slowly along the length of the muscle (about 1 inch per second) to identify tender spots (trigger points).
2.  **Hold:** Once a tender spot is found, *stop rolling*. Apply sustained, direct pressure to the knot.
3.  **Release:** Hold the pressure on the knot for 30-60 seconds. The client should feel the tension slowly dissipate or "melt" as the Golgi tendon organ triggers relaxation (autogenic inhibition).
4.  **Caution:** Avoid rolling directly over joints, bony prominences (like the kneecap), or the cervical spine (neck). Avoid if the client has deep vein thrombosis or severe varicose veins.`
        }
      ]
    },
    {id: 'd18_l4',
      title: 'Dynamic Warm-up Template (Strength Session)',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `A dynamic warm-up should move from general to specific, prepping the nervous system and the joints for the exact movements to come.

**Template (5-10 Minutes):**
1.  **Tissue Prep (SMR):** 2-3 mins foam rolling tight areas (calves, lats, TFL).
2.  **Core Activation:** 1 min of bird-dogs or planks to 'turn on' stabilizers.
3.  **Joint Mobility:** Arm circles, hip circles, ankle rolls (unloaded).
4.  **Movement Prep (Dynamic Stretches):**
    *   Frankenstein walks (hamstring dynamic stretch).
    *   Walking lunges with a torso twist (hip flexor and t-spine).
    *   Inchworms (posterior chain).
5.  **Specific Potentiation:** If the first lift is heavy barbell squats, perform 2 sets of explosive bodyweight jump squats to prime the nervous system.`
        }
      ]
    },
    {id: 'd18_l5',
      title: 'The Recovery Spectrum',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `Recovery is not just "doing nothing." It is an active continuum.

*   **Training:** High stress, tissue breakdown, CNS fatigue.
*   **Active Recovery:** Low-intensity movement (e.g., easy cycling, yoga, walking) at 60-70% max HR. This promotes blood flow, clears metabolic waste, and delivers nutrients to damaged muscles without causing further stress.
*   **Passive Recovery:** Total physical rest. Sleep, massage, contrast baths, compression garments, meditation.

*Rule of thumb:* If a client feels stiff but energized, active recovery is best. If a client feels deeply fatigued, irritable, or weak, passive recovery is required.`
        }
      ]
    },
    {id: 'd18_l6',
      title: 'Spotting Overtraining Syndrome (OTS)',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `More is not always better. OTS occurs when stress outpaces recovery over a prolonged period.

| OTS Symptom | Physiological Marker | Trainer Response |
| :--- | :--- | :--- |
| Elevated Resting Heart Rate | Sympathetic nervous system overdrive; failing to return to baseline. | Check RHR daily. If elevated by >5-10 bpm for multiple days, mandate rest. |
| Chronic Fatigue/Weakness | Depleted glycogen; CNS burnout. | Cease high-intensity training. Shift to mobility or active recovery. |
| Insomnia or Poor Sleep | Hormonal disruption (elevated cortisol). | Prioritize sleep hygiene; reduce late-day workouts. |
| Mood Swings / Irritability | Neurotransmitter imbalance. | Have an honest conversation; scale back volume by 50% or more. |
| Frequent Illness | Suppressed immune system function. | Client must take complete passive rest until recovered. |`
        }
      ]
    },
    {id: 'd18_l7',
      title: 'Sleep: The Ultimate Performance Enhancer',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `You don't build muscle in the gym; you build muscle in bed.
*   **7-9 Hours Required:** Adults need sufficient sleep for optimal physiological function.
*   **HGH Release:** Human Growth Hormone, critical for tissue repair and muscle growth, is released in massive pulses during deep (Slow-Wave) sleep.
*   **CNS Recovery:** REM sleep restores cognitive function, reaction time, and central nervous system readiness.
*   *Trainer Tip:* If a client is chronically sleeping 4-5 hours a night, heavy resistance or HIIT training may do more harm than good due to elevated cortisol and lack of repair mechanisms.`
        }
      ]
    },
    {id: 'd18_l8',
      title: 'Client Example: The Overzealous Beginner',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `**The Client:** David, 35. Just started training and wants results fast. He is doing HIIT 5 days a week and lifting heavy 4 days a week. After 3 weeks, he complains of being constantly sore (DOMS), his weights are dropping, and he says he "dreads" coming to the gym.

**The Assessment:** David is exhibiting early signs of Overtraining Syndrome. His motivation is high, but his physiological capacity cannot match his volume.

**The Intervention:**
1.  **Education:** Explain the recovery spectrum and how muscles grow during rest, not during the workout.
2.  **Reprogramming:** Cut his HIIT to 2 days per week. Consolidate his lifting to 3 full-body days.
3.  **Implement Recovery:** Add two dedicated "Active Recovery" days consisting only of light walking, foam rolling, and static stretching.
4.  **Monitor:** Track his resting morning heart rate and subjective mood to ensure he is recovering before ramping intensity back up.`
        }
      ]
    }
  ],
  flashcardIds: ['flex_1', 'flex_2', 'flex_3', 'flex_4', 'flex_5'],
  questionIds: ['q_day18_1', 'q_day18_2', 'q_day18_3'],
  reflectionPrompt: 'Think about a time you experienced severe muscle soreness (DOMS) or burnout. Looking back, what recovery strategies (sleep, active recovery, hydration) did you neglect?',
  checklist: [
    'Memorize ACSM guidelines for static stretching duration.',
    'Understand the difference between Autogenic and Reciprocal Inhibition in PNF.',
    'List 4 signs of Overtraining Syndrome.',
    'Know the proper timing for static vs. dynamic stretching.'
  ],
  confidenceAreas: [
    'Stretching Modalities (Static/Dynamic/PNF)',
    'SMR Protocols',
    'Overtraining Identification',
    'Recovery Strategies'
  ]
};

export default day18;
export { day18 };
