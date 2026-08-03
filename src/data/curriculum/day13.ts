import type { StudyDay } from '@/types';

const day13: StudyDay = {
  dayNumber: 13,
  title: 'Fitness Assessments — Body Comp, Posture, Movement',
  week: 2,
  subtitle: 'Measuring Baselines and Identifying Imbalances',
  estimatedMinutes: 150,
  topics: [
    'Body composition assessment methods (Skinfold, DEXA, etc.)',
    'BMI and Waist Circumference limitations and thresholds',
    'Resting heart rate and blood pressure assessment',
    'Postural assessment via plumb line',
    'Postural deviations (Kyphosis, Lordosis, Scoliosis)',
    'Janda’s Upper and Lower Crossed Syndromes',
    'Movement screens (Overhead Squat, Single-leg Squat)',
    'Cardiorespiratory and Strength assessment overviews'
  ],
  objectives: [
    'Compare and contrast various methods for assessing body composition based on accuracy, cost, and practicality.',
    'Conduct a static postural assessment and identify common deviations and associated muscle imbalances.',
    'Interpret findings from the Overhead Squat Assessment to determine overactive (tight) and underactive (weak) muscles.',
    'Explain the limitations of BMI and the value of waist circumference in assessing metabolic risk.'
  ],
  keyTerms: [
    {
      term: 'Body Mass Index (BMI)',
      definition: 'A simple index of weight-for-height commonly used to classify underweight, overweight, and obesity in adults. It is calculated as weight in kilograms divided by the square of height in meters (kg/m²). While useful for population-level health screening, it fails to distinguish between fat mass and lean muscle mass, often misclassifying heavily muscled athletes as obese.'
    },
    {
      term: 'Upper Crossed Syndrome',
      definition: 'A postural distortion syndrome characterized by a forward head and rounded shoulders. It is caused by a specific pattern of muscle imbalances where the upper trapezius, levator scapulae, and pectoralis major/minor are overly tight (facilitated), crossing with weak (inhibited) deep cervical flexors, lower trapezius, and serratus anterior.'
    },
    {
      term: 'Lower Crossed Syndrome',
      definition: 'A postural distortion syndrome characterized by an anterior pelvic tilt and excessive lumbar lordosis (swayback). It results from tight hip flexors (iliopsoas) and lumbar erector spinae crossing with weak gluteus maximus and deep abdominal muscles.'
    },
    {
      term: 'Overhead Squat Assessment',
      definition: 'A highly effective dynamic movement screen used to assess dynamic flexibility, core strength, balance, and overall neuromuscular control. By observing the client squat from the front and side views, the trainer can identify specific movement compensations (e.g., knee valgus, forward lean) that indicate underlying muscle imbalances.'
    }
  ],
  lessons: [
    {
      id: 'd13_l1',
      title: '1. Body Composition Methods',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          title: 'Health Screening & Risk Stratification',
          content: `flowchart TD
    A["👤 Prospective Client"] --> B["PAR-Q+ Questionnaire"]
    B --> C{Any YES\nanswers?}
    C -->|No| D["Low/Moderate Risk\nCleared for exercise"]
    C -->|Yes| E["ePARmed-X+ Follow-up"]
    E --> F{Physician\nReferral?}
    F -->|Required| G["Medical Clearance First"]
    F -->|Not Required| D
    D --> H["Assess Resting HR,\nBP, BMI, Waist Circ."]
    H --> I["Design Program"]
    style A fill:#00d4aa,color:#000
    style D fill:#22c55e,color:#000
    style G fill:#ef4444,color:#fff`
        },
        {
          type: "text",
          content: `### 1. Body Composition Methods

Body composition refers to the relative proportions of fat mass versus fat-free mass (muscle, bone, water) in the body.

| Method | Equipment | Accuracy | Pros/Cons | Gold Standard? |
| :--- | :--- | :--- | :--- | :--- |
| **Skinfold Calipers** | Calipers | ± 3.5% | Pro: Cheap, portable. Con: Trainer error is high, invasive for some clients. | No |
| **BIA (Bioelectrical Impedance)** | Handheld or scale | ± 4% | Pro: Easy, non-invasive. Con: Highly sensitive to hydration status. | No |
| **Hydrostatic Weighing** | Water tank | ± 1.5-2% | Pro: Very accurate. Con: Expensive, terrifying for some clients to exhale underwater. | Previously |
| **DEXA Scan** | X-Ray machine | ± 1-2% | Pro: Highly accurate, gives bone density. Con: Very expensive, requires medical facility. | Yes (Current) |
| **Bod Pod (Plethysmography)** | Air chamber | ± 2-3% | Pro: Accurate, easier than water. Con: Expensive, requires tight clothing. | No |

### 2. BMI and Waist Circumference

**BMI Calculation:** Weight (kg) / Height (m)²
**BMI Categories:** 
- Normal: 18.5 - 24.9
- Overweight: 25.0 - 29.9
- Obese (Class I): 30.0 - 34.9

*Limitation:* BMI cannot differentiate between muscle and fat. An NFL linebacker with 8% body fat might have a BMI of 32 (Obese). 

**Waist Circumference (WC):** A much better indicator of dangerous visceral fat (fat around organs).
High Risk Thresholds: 
- Men > 102 cm (40 inches)
- Women > 88 cm (35 inches)

### 3. Postural Assessment Setup (The Plumb Line)

Static posture is the starting point of movement. We use a plumb line (a string with a weight) to assess alignment.
- **Front View:** Head centered, shoulders level, hips level, knees neutral, feet straight ahead.
- **Side View:** The line should pass straight through the: Earlobe -> Acromion process (shoulder) -> Greater trochanter (hip) -> Just anterior to the center of the knee -> Just anterior to the lateral malleolus (ankle).

### 4. Postural Deviations

When posture deviates from the plumb line, muscles adapt by becoming tight (shortened) or weak (lengthened).

\`\`\`
NEUTRAL POSTURE      KYPHOSIS           LORDOSIS
(Side View)         (Rounded Back)     (Swayback)
   O Ear                O Ear              O
   |                     \\                 |
   | Shoulder             | Shoulder       |
   |                      |                |
   |                     /                  \\
   | Hip                | Hip               < Hip (Anterior Tilt)
   |                    |                  /
   | Knee               |                  |
   |                    |                  |
  === Ankle            ===                ===
\`\`\`
- **Kyphosis:** Excessive thoracic curve (hunchback). Often seen in older adults or desk workers.
- **Lordosis:** Excessive lumbar curve (swayback). Often driven by tight hip flexors pulling the pelvis forward.
- **Scoliosis:** A lateral S or C curve in the spine. Usually requires medical management.

### 5. Janda's Upper and Lower Crossed Syndromes

These syndromes describe predictable patterns of muscle imbalance that "cross" over the joint.

**Upper Crossed Syndrome (Desk Worker Posture):**
\`\`\`
Tight: Upper Traps / Levator Scap
          \\         /
           \\       /
            \\     /
Weak: Deep Cervical Flexors (Neck)
            /     \\
           /       \\
          /         \\
Tight: Pecs (Major/Minor)          Weak: Lower Traps / Rhomboids
\`\`\`

**Lower Crossed Syndrome (Anterior Pelvic Tilt):**
Tight Hip Flexors cross with Tight Erector Spinae (Low back).
Weak Glutes cross with Weak Deep Abdominals.

### 6. The Overhead Squat Assessment (OHSA)

The OHSA is the holy grail of movement screens. Have the client perform 5 bodyweight squats with arms locked overhead. Watch from the front and side.

| Compensation Observed | View | Likely TIGHT (Overactive) Muscles | Likely WEAK (Underactive) Muscles |
| :--- | :--- | :--- | :--- |
| **Knees cave inward (Valgus)** | Front | Adductors, TFL | Gluteus medius/maximus |
| **Excessive forward lean** | Side | Calves (Soleus), Hip flexors | Erector spinae, Core |
| **Low back rounds (Butt wink)**| Side | Hamstrings, Adductor magnus | Gluteus maximus, Core |
| **Arms fall forward** | Side | Lats, Teres major, Pecs | Mid/Lower trapezius, Rhomboids |

### 7. Movement Screen Interpretation

What do we do with this data? 
If a muscle is **tight**, we **stretch** it (foam rolling, static stretching).
If a muscle is **weak**, we **strengthen** it (isolated resistance training).
*Example:* If knees cave in, do NOT load a heavy barbell on their back. First, stretch their inner thighs (adductors) and strengthen their outer hips (glute medius) using banded clamshells.

### 8. Cardiorespiratory & Strength Assessment Overviews

- **Submaximal Cardio Tests:** We rarely do maximal VO2 testing (it's miserable and requires a lab). Instead, we use submaximal tests like the YMCA Bike Test or the Rockport 1-Mile Walk Test to estimate VO2 max based on heart rate responses.
- **Strength/Endurance:** 
  - **Push-up Test:** Measures upper body muscular endurance. Client does as many as possible without breaking form.
  - **1RM Testing:** Measures absolute strength. Not appropriate for beginners until movement competence is established.

### 9. Client Example: The Desk Jockey

**Client Profile:** Sarah, a 35-year-old female software engineer. She sits 10 hours a day.

**The Assessment:** 
- Static Posture: Forward head, rounded shoulders, excessive anterior pelvic tilt.
- Overhead Squat: Arms fall drastically forward, knees cave inward.

**Your Interpretation:** Sarah is the textbook definition of Upper and Lower Crossed Syndromes. Sitting has shortened her hip flexors (causing the pelvic tilt) and her pecs/lats (causing the arms to fall forward). Her glutes and upper back are weak. Her initial program must prioritize stretching the front of her body and strengthening the back of her body before we worry about heavy lifting or intense intervals.`
        }
      ]
    }
  ],
  flashcardIds: ['fc_assessment_001', 'fc_assessment_002', 'fc_assessment_003', 'fc_assessment_004'],
  questionIds: ['q_assessment_001', 'q_assessment_002', 'q_assessment_003', 'q_assessment_004'],
  reflectionPrompt: 'If you could only choose ONE assessment (body composition, static posture, or the overhead squat) to perform on a new client with limited time, which would you choose and why?',
  checklist: [
    'Memorized the BMI categories and waist circumference thresholds.',
    'Can draw/visualize Upper and Lower Crossed Syndromes.',
    'Memorized the overactive and underactive muscles for knee valgus in the OHSA.',
    'Understood why submaximal cardio tests are preferred over maximal tests for general populations.'
  ],
  confidenceAreas: [
    'Body Composition Methods',
    'Postural Deviations',
    'Overhead Squat Interpretation'
  ]
};
export default day13;
export { day13 };
