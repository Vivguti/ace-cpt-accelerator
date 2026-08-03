import type { StudyDay } from '@/types';

const day12: StudyDay = {
  dayNumber: 12,
  title: 'Health Risk Stratification & Medical Referral',
  week: 2,
  subtitle: 'Identifying Cardiovascular Risk and Knowing Your Scope',
  estimatedMinutes: 90,
  topics: [
    'Positive CVD risk factors (Age, Family History, Smoking, etc.)',
    'The Negative risk factor (High HDL)',
    'Risk stratification categories (Low, Moderate, High)',
    'Signs and symptoms of cardiovascular, pulmonary, or metabolic disease',
    'Absolute vs. relative contraindications to exercise testing',
    'When to require medical clearance',
    'Scope of practice boundaries regarding medical advice'
  ],
  objectives: [
    'Accurately identify and tally the positive and negative cardiovascular disease (CVD) risk factors for a given client profile.',
    'Categorize a client into low, moderate, or high risk based on their risk factor tally and symptom presence.',
    'Recognize the major signs and symptoms of cardiopulmonary disease that mandate immediate medical referral.',
    'Differentiate between absolute and relative contraindications to exercise.'
  ],
  keyTerms: [
    {
      term: 'Cardiovascular Disease (CVD) Risk Factor',
      definition: 'Specific physiological, demographic, or lifestyle criteria established by the American College of Sports Medicine (ACSM) that statistically increase an individual\'s likelihood of experiencing a cardiac event. Trainers must identify these factors during the intake process to determine if medical clearance is necessary.'
    },
    {
      term: 'Medical Clearance',
      definition: 'Written authorization from a qualified healthcare provider (physician, cardiologist) stating that a client is medically safe to participate in an exercise program. This shifts the medical liability from the trainer to the physician and often includes specific exercise guidelines or restrictions.'
    },
    {
      term: 'Absolute Contraindication',
      definition: 'A medical condition or circumstance in which the risks of exercise testing or participation unequivocally outweigh any potential benefits. Under no circumstances should a trainer conduct an exercise test or session with a client exhibiting an absolute contraindication until the condition is stabilized and medically cleared.'
    },
    {
      term: 'Scope of Practice',
      definition: 'The legal and professional boundaries that define what a certified personal trainer is authorized, educated, and competent to do. A trainer\'s scope of practice involves designing fitness programs for apparently healthy populations. It absolutely strictly forbids diagnosing conditions, prescribing treatments or diets, or providing medical advice.'
    }
  ],
  lessons: [
    {
      id: 'd12_l1',
      title: '1. CVD Risk Factors Explained',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          title: 'Behavioral Change Stages (TTM)',
          content: `flowchart LR
    A["😴 Precontemplation\n'I won't change'"] --> B["🤔 Contemplation\n'I might change'"]
    B --> C["📋 Preparation\n'I will change soon'"]
    C --> D["🏃 Action\n'I am changing'"]
    D --> E["✅ Maintenance\n'I have changed 6+ mo'"]
    E -->|Relapse| B
    style A fill:#6b7280,color:#fff
    style B fill:#f59e0b,color:#000
    style C fill:#6366f1,color:#fff
    style D fill:#00d4aa,color:#000
    style E fill:#22c55e,color:#000`
        },
        {
          type: "text",
          content: `### 1. CVD Risk Factors Explained (The "Big 8")

You MUST memorize these exact threshold numbers for the exam. A positive risk factor adds +1 to the client's score.

| Risk Factor | Threshold Criteria for Positive (+1) | Why it matters |
| :--- | :--- | :--- |
| **Age** | Men ≥ 45 yrs; Women ≥ 55 yrs | Arterial stiffening increases with age. |
| **Family History** | Heart attack or sudden death in father/brother before 55, or mother/sister before 65 | Indicates strong genetic predisposition. |
| **Cigarette Smoking** | Current smoker, or quit within the last 6 months | Damages endothelial lining of vessels. |
| **Sedentary Lifestyle** | Not doing 30 mins of moderate exercise, 3 days/week, for at least 3 months | Lack of cardioprotective adaptations. |
| **Obesity** | BMI ≥ 30, OR Waist Girth: Men > 102cm (40in), Women > 88cm (35in) | Excessive visceral fat drives inflammation. |
| **Hypertension** | Blood Pressure ≥ 130 systolic OR ≥ 80 diastolic (on 2 separate occasions), or on BP meds | High pressure damages vessel walls. |
| **Dyslipidemia** | LDL ≥ 130, OR HDL < 40, OR on lipid-lowering meds, OR Total Chol ≥ 200 | Plaque buildup in arteries (atherosclerosis). |
| **Prediabetes** | Fasting blood glucose between 100 - 125 mg/dL | Precursor to metabolic syndrome. |

### 2. The Negative Risk Factor Concept

There is only ONE negative risk factor, and it is a good thing! 
**High HDL Cholesterol:** If a client's HDL is ≥ 60 mg/dL, you subtract one (-1) from their total risk score.

**The Analogy:** Think of LDL (bad cholesterol) as garbage dumped in the arteries. Think of HDL (good cholesterol) as the garbage trucks that clear it out. If you have an abundance of garbage trucks (HDL > 60), it is highly protective of your heart, so it literally cancels out one of the bad risk factors.

### 3. Risk Stratification Categories

Once you tally the risk score, categorize the client:

\`\`\`
GATHER DATA -> TALLY SCORE -> CHECK FOR SYMPTOMS -> CATEGORIZE
\`\`\`

- **Low Risk:** Asymptomatic AND < 2 risk factors. (Can start vigorous exercise immediately).
- **Moderate Risk:** Asymptomatic AND ≥ 2 risk factors. (Can start moderate exercise; medical clearance recommended before vigorous exercise).
- **High Risk:** Individuals with known cardiovascular, pulmonary, or metabolic disease, OR exhibiting major signs/symptoms. (Medical clearance REQUIRED before any exercise testing or participation).

### 4. Signs and Symptoms

If a client exhibits ANY of these, they are automatically High Risk, regardless of their risk factor tally.

| Symptom | What it may indicate | Action Required |
| :--- | :--- | :--- |
| Pain/tightness in chest, neck, jaw, or arms | Ischemia (lack of blood flow to heart) | Stop exercise, seek medical attention. |
| Shortness of breath at rest or mild exertion | Dyspnea, potential pulmonary issue | Require medical clearance. |
| Dizziness or syncope (fainting) | Poor cardiac output | Stop exercise, require medical clearance. |
| Orthopnea (trouble breathing while lying down) | Left ventricular dysfunction | Require medical clearance. |
| Ankle edema (swelling) | Heart failure or poor venous return | Require medical clearance. |
| Tachycardia (unusually rapid heart rate) | Arrhythmia | Require medical clearance. |

### 5. Absolute vs. Relative Contraindications

When considering exercise testing, some conditions are absolute dealbreakers, while others require careful judgment.

| Absolute Contraindications (DO NOT EXERCISE) | Relative Contraindications (USE CAUTION) |
| :--- | :--- |
| Unstable angina (chest pain at rest) | Severe hypertension (Resting > 200/110) |
| Acute myocardial infarction (heart attack within 2 days) | Known electrolyte imbalance |
| Uncontrolled cardiac arrhythmias causing symptoms | Neuromotor, musculoskeletal, or rheumatoid disorders |
| Acute pulmonary embolism or deep vein thrombosis | Uncontrolled metabolic disease (e.g., diabetes) |
| Symptomatic severe aortic stenosis | Advanced pregnancy (complicated) |

### 6. When to Refer

The golden rule of personal training: **When in doubt, refer out.** 
If a client reveals a complicated medical history, experiences unexplained pain during a session, or answers "Yes" to any PAR-Q+ follow-up question, you must pause training and request written medical clearance from their physician.

### 7. Scope of Practice Boundary

Understanding what you CANNOT do is as important as what you can do.
- **Can:** Design exercise programs for healthy populations.
- **Cannot:** Diagnose a torn rotator cuff. (You can say, "I notice limited mobility in your shoulder.")
- **Cannot:** Prescribe an anti-inflammatory diet for arthritis. (You can share general government nutrition guidelines).
- **Cannot:** Tell a client to stop taking their blood pressure medication because they "feel better."
- **Cannot:** Attempt to treat or rehabilitate a known injury. (That is for a physical therapist).

### 8. Client Example: Risk Stratification Walkthrough

**Client Profile:** John, a 46-year-old male. His father died of a heart attack at 60. He quit smoking 2 years ago. His blood pressure is 128/78. His BMI is 29. Fasting glucose is 95. Total cholesterol is 190, but HDL is 65. He has no chest pain or dizziness.

**Let's tally the score:**
- Age: Male 46 (≥45) = **+1**
- Family History: Father MI at 60 (before 55? No.) = **0**
- Smoking: Quit 2 years ago (must be within 6 mo) = **0**
- Obesity: BMI 29 (must be ≥ 30) = **0**
- Hypertension: BP 128/78 (must be ≥ 130 or 80) = **0**
- Prediabetes: Glucose 95 (must be ≥ 100) = **0**
- Negative Risk Factor: HDL is 65 (≥ 60) = **-1**

**Total Score:** 1 - 1 = **0 risk factors.**
**Symptoms:** None.
**Category:** Low Risk. John can safely begin a vigorous exercise program without medical clearance.`
        }
      ]
    }
  ],
  flashcardIds: ['fc_screening_005', 'fc_screening_006', 'fc_screening_007', 'fc_screening_008'],
  questionIds: ['q_screening_005', 'q_screening_006', 'q_screening_007', 'q_screening_008'],
  reflectionPrompt: 'A client asks you if they should start taking Ibuprofen before workouts to manage knee pain, and wants you to write them a meal plan for diabetes management. How do you respond while strictly maintaining your scope of practice?',
  checklist: [
    'Memorized the exact threshold numbers for all 8 positive CVD risk factors.',
    'Understood the criteria for the one negative risk factor (HDL).',
    'Can confidently stratify a client into Low, Moderate, or High Risk.',
    'Can clearly define the boundaries of a personal trainer\'s scope of practice.'
  ],
  confidenceAreas: [
    'CVD Risk Factor Thresholds',
    'Risk Stratification Logic',
    'Scope of Practice'
  ]
};
export default day12;
export { day12 };
