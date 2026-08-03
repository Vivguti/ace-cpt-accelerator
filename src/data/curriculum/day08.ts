import type { StudyDay } from '@/types';

const day08: StudyDay = {
  dayNumber: 8,
  title: 'Energy Systems & Metabolism',
  week: 2,
  subtitle: 'Understanding How the Body Fuels Movement',
  estimatedMinutes: 120,
  topics: [
    'ATP structure and function',
    'ATP-PC (phosphagen) system',
    'Fast glycolysis',
    'Slow glycolysis',
    'Oxidative system',
    'Substrate utilization by intensity',
    'RER (respiratory exchange ratio)',
    'Metabolic equivalents (METs)',
    'EPOC (excess post-exercise oxygen consumption)'
  ],
  objectives: [
    'Explain the role of ATP in muscle contraction and energy transfer.',
    'Differentiate between the three primary energy systems, including their duration and intensity.',
    'Understand substrate utilization and how exercise intensity impacts the primary fuel source.',
    'Apply concepts of METs and EPOC to client programming for fat loss and endurance.'
  ],
  keyTerms: [
    {
      term: 'Adenosine Triphosphate (ATP)',
      definition: 'The fundamental energy currency of the human body. ATP is a complex molecule containing high-energy phosphate bonds. When these bonds are broken by the enzyme ATPase, energy is released to power cellular work, including muscle contraction. Because the body stores very limited amounts of ATP, it must continually resynthesize it through various metabolic pathways to sustain physical activity.'
    },
    {
      term: 'Lactate',
      definition: 'A byproduct of fast glycolysis, often mistakenly blamed for delayed onset muscle soreness (DOMS). Lactate is actually a valuable metabolic fuel that can be oxidized by working muscles or converted back into glucose by the liver (the Cori cycle). Its accumulation in the blood correlates with the onset of fatigue due to associated hydrogen ion buildup, which drops the blood pH, but lactate itself is not the enemy.'
    },
    {
      term: 'Respiratory Exchange Ratio (RER)',
      definition: 'A measurable ratio of carbon dioxide produced to oxygen consumed (VCO2/VO2) during steady-state exercise. RER values provide critical insight into which macronutrient is primarily fueling the activity. A value of 0.70 indicates 100% fat utilization, 1.0 indicates 100% carbohydrate utilization, and approximately 0.85 indicates an equal mix of both. This metric helps fitness professionals understand substrate utilization at varying intensities.'
    },
    {
      term: 'Excess Post-Exercise Oxygen Consumption (EPOC)',
      definition: 'The measurably increased rate of oxygen intake following strenuous activity, commonly referred to as the "afterburn" effect. EPOC represents the body\'s effort to restore homeostasis by replenishing oxygen stores, resynthesizing ATP and creatine phosphate, clearing metabolic byproducts, and repairing muscle tissue. High-intensity interval training typically produces a significantly larger EPOC effect compared to steady-state aerobic exercise.'
    }
  ],
  lessons: [
    {
      id: 'd8_l1',
      title: '1. ATP: The Energy Currency',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          title: 'Cardiorespiratory Training Zones',
          content: `flowchart LR
    A["🫀 Cardiorespiratory\nTraining"] --> B["Zone 1\n50–65% HRmax\nLight, conversational\nFat oxidation dominant"]
    A --> C["Zone 2\n65–75% HRmax\nAerobic efficiency\nFirst ventilatory threshold VT1"]
    A --> D["Zone 3\n75–95% HRmax\nHigh intensity\nSecond ventilatory threshold VT2"]
    style B fill:#22c55e,color:#000
    style C fill:#f59e0b,color:#000
    style D fill:#ef4444,color:#fff`
        },
        {
          type: 'text',
          content: `### ATP: The Energy Currency

Every single movement your body makes, from blinking an eye to deadlifting 400 pounds, requires energy. The singular molecule that provides this energy is **Adenosine Triphosphate (ATP)**. You can think of ATP as the universal currency of the human body. Just as you must convert various forms of wealth (stocks, bonds, real estate) into liquid cash to buy groceries, the body must convert various forms of stored energy (glycogen, adipose tissue, intramuscular triglycerides) into ATP to perform cellular work.

When a muscle cell needs energy, it breaks one of the phosphate bonds in the ATP molecule, converting it into Adenosine Diphosphate (ADP) and an inorganic phosphate (Pi). This splitting releases the usable energy. However, the body is highly inefficient at storing ATP. We only store enough ATP for a few seconds of maximal muscular contraction. Therefore, the body must constantly regenerate ATP using three primary energy systems.

### 2. The ATP-PC (Phosphagen) System

The simplest and fastest energy system is the ATP-PC, or phosphagen, system. 
**The Analogy:** Think of this system as the "cash in your pocket." It is immediately available for rapid, explosive purchases, but you don't have very much of it. Once it's gone, you have to go to the ATM (other energy systems) to get more.

This system utilizes Creatine Phosphate (CP) stored directly in the muscle. When ATP is split into ADP, the CP molecule donates its phosphate group to ADP, instantly regenerating it back into ATP. 
- **Intensity:** Maximal (95-100% effort)
- **Duration:** 0-10 seconds
- **Sports Examples:** 100m sprint, Olympic weightlifting (power clean), a vertical jump.
- **Supplement Connection:** This is exactly why athletes take creatine monohydrate supplements. By increasing intramuscular creatine stores, the body can maintain peak power output for perhaps 12-15 seconds instead of 8-10 seconds.

### 3. The Glycolytic System

When the "cash in your pocket" runs out, the body transitions to glycolysis—the breakdown of carbohydrates (glucose in the blood or glycogen in the muscle) to produce ATP.
Glycolysis comes in two forms depending on oxygen availability and intensity:

**Fast (Anaerobic) Glycolysis:**
- Lasts roughly 10 to 30 seconds at near-maximal intensity.
- Occurs without the presence of adequate oxygen.
- Produces ATP rapidly but yields a byproduct called pyruvate, which is quickly converted to **lactate**.
- *The Lactate Myth:* Lactate does NOT cause soreness! The burning sensation during a hard 400m sprint is due to the accumulation of hydrogen ions (acidosis) that accompany rapid glycolysis. 

**Slow (Aerobic) Glycolysis:**
- Used during moderate-to-high intensity efforts lasting 30 seconds to about 2 minutes.
- The intensity is low enough that adequate oxygen is present.
- Pyruvate is not converted to lactate; instead, it is shuttled into the mitochondria to enter the Krebs cycle (part of the oxidative system).

### 4. The Oxidative System

The Oxidative System is the body's primary engine. It requires oxygen and occurs within the mitochondria of the cell. While it is the slowest system at producing ATP, its capacity to produce ATP is virtually limitless.

- **Duration:** Anything lasting longer than 2-3 minutes.
- **Fuels:** This system can utilize carbohydrates, fats, and even proteins (in extreme starvation or ultra-endurance scenarios).
- Fat requires a massive amount of oxygen to break down. At low intensities, we have plenty of oxygen available, so fat is the preferred fuel.
- At higher intensities, when oxygen delivery struggles to keep pace with demand, the body shifts to burning carbohydrates because they require less oxygen to yield ATP.

### 5. How Energy Systems Overlap

A common misconception is that these systems operate like a light switch (one turns off, the other turns on). In reality, they operate like dimmer switches, blending seamlessly along a continuum.

\`\`\`
ENERGY SYSTEM CONTRIBUTION OVER TIME (Maximal Effort)

% Capacity
100| * ATP-PC
   |  *
 80|   *     * Glycolysis
   |    *   *
 60|     * *       
   |      *         * Oxidative
 40|       *       *
   |        *     *
 20|         *   *
   |          * *
  0|___________*_______________________
    0   10s   30s   1m   2m   5m   10m
            Time
\`\`\`
Notice that at any given moment, all three systems are contributing to some degree, but one system dominates based on the intensity and duration of the activity.

### 6. Substrate Utilization Chart

As intensity increases, the body's reliance on carbohydrates increases while reliance on fat decreases.

| Exercise Intensity | % HRmax | Primary Fuel Source | Training Implications |
| :--- | :--- | :--- | :--- |
| Low (Walking) | < 50% | Fats (Free Fatty Acids) | Good for active recovery, poor for total caloric burn. |
| Moderate (Jogging) | 65-75% | Mix (Fats & Carbs) | "Fat burning zone", but total calories burned is moderate. |
| High (Sprint/HIIT) | > 85% | Carbohydrates (Glycogen) | Burns the most total calories; creates massive metabolic stress. |
| Maximal | 95-100% | ATP & Creatine Phosphate | Strictly neural and phosphagen training. |

### 7. RER (Respiratory Exchange Ratio)

RER is how we measure substrate utilization in a lab setting. It is the ratio of CO2 produced to O2 consumed. 
- **RER 0.70:** The client is burning 100% Fat. (Think: sleeping or very slow walking).
- **RER 0.85:** The client is burning an even 50/50 mix of Fat and Carbohydrates.
- **RER 1.00+:** The client is burning 100% Carbohydrates. (Think: reaching the anaerobic threshold during a brutal spin class).

### 8. Metabolic Equivalents (METs)

A MET is a standardized way to describe the absolute intensity of a variety of physical activities.
**1 MET = 3.5 ml O2/kg/min.** This is the amount of oxygen your body consumes at absolute rest.

- **Sleeping / Sitting:** 1 MET
- **Brisk Walking:** 3-4 METs
- **Jogging:** 7-8 METs
- **Fast Running:** 10+ METs

If an activity is rated at 5 METs, it means the body is working 5 times harder than it does at rest.

### 9. EPOC (Excess Post-Exercise Oxygen Consumption)

EPOC is the scientific term for the "afterburn" effect. After you finish exercising, your oxygen consumption remains elevated above resting levels for minutes to hours. Why? The body is paying back the "oxygen debt" incurred during the workout. It is using oxygen to clear metabolites, restore ATP and CP stores, lower body temperature, and repair tissue.

- **Low-Intensity Steady State (LISS):** Burns a high *percentage* of fat during the workout, but produces very little EPOC. The body returns to baseline quickly.
- **High-Intensity Interval Training (HIIT):** Burns mostly carbs during the workout, but creates massive physiological disruption, leading to a huge EPOC. The client continues burning calories at an elevated rate long after they leave the gym.

### 10. Client Example: The Weight-Loss Dilemma

**Client Profile:** Sarah, a 34-year-old looking to lose 20 lbs. She read online that she should only walk slowly on the treadmill to stay in the "Fat Burning Zone."

**Your Explanation:** "Sarah, it's true that when you walk slowly, a higher *percentage* of the calories you burn come from fat. However, because the intensity is so low, you are burning very few total calories. If you walk for 30 minutes, you might burn 100 calories (80 from fat). If we do a high-intensity interval session for 30 minutes, you might burn 300 calories. Even if only 30% of those come from fat, you're still burning 90 fat calories, plus massive amounts of carbohydrates, AND you get the EPOC afterburn effect for the rest of the day. A well-rounded program for you will include BOTH low-intensity movement for recovery and high-intensity work for metabolic impact."`
        }
      ]
    }
  ],
  flashcardIds: ['fc_science_001', 'fc_science_002', 'fc_science_003', 'fc_science_004'],
  questionIds: ['q_science_001', 'q_science_002', 'q_science_003', 'q_science_004'],
  reflectionPrompt: 'If a new client insists on doing low-intensity cardio to maximize fat loss, how would you succinctly explain the benefits of higher intensity work (like EPOC and total caloric burn) without overwhelming them with science?',
  checklist: [
    'Memorized the duration and intensity of all three energy systems.',
    'Understood the difference between fast and slow glycolysis.',
    'Learned the RER values for fat vs. carbohydrate utilization.',
    'Memorized the definition and physiological value of 1 MET.'
  ],
  confidenceAreas: [
    'Energy System Pathways',
    'Substrate Utilization',
    'RER and METs Concepts'
  ]
};
export default day08;
export { day08 };
