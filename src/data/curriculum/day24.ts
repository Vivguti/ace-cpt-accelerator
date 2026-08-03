import type { StudyDay } from '@/types';

const day24: StudyDay = {
  dayNumber: 24,
  title: 'Special Populations — Obesity, Hypertension, Diabetes',
  week: 4,
  subtitle: 'Managing Chronic Conditions with Exercise',
  estimatedMinutes: 120,
  topics: ['Obesity', 'Hypertension', 'Diabetes (Type 1 and Type 2)'],
  objectives: [
    'Design safe and effective exercise programs for clients with obesity, utilizing weight-neutral language.',
    'Understand blood pressure categories and modify exercise for hypertensive clients.',
    'Recognize the signs of hypoglycemia and implement proper response protocols for clients with diabetes.'
  ],
  keyTerms: [
    {
      term: 'Valsalva Maneuver',
      definition: 'Holding the breath while straining or bearing down during exercise. This causes a dangerous spike in blood pressure and must be avoided, especially in clients with hypertension. Always cue clients to exhale on the exertion phase.'
    },
    {
      term: 'Hypoglycemia',
      definition: 'Low blood sugar (<70 mg/dL). Symptoms include shakiness, confusion, sweating, and hunger. Exercise must be stopped immediately, and the client should be given 15-20g of fast-acting carbs (like juice or glucose tablets). Wait 15 minutes and recheck.'
    },
    {
      term: 'Type 2 Diabetes',
      definition: 'A condition characterized by insulin resistance. It is lifestyle-related, progressive, and the most common form of diabetes. Exercise is highly beneficial because it improves insulin sensitivity, helping muscles take up glucose.'
    }
  ],
  lessons: [
    {id: 'd24_l1',
      title: 'Obesity and Weight Management',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          title: 'Plyometric Training Progression',
          content: `flowchart LR
    P1["Phase 1\nStabilization\nBox step-up\nStuck landing drill"] --> P2["Phase 2\nStrength Jumps\nBox jump\nDepth jump"]
    P2 --> P3["Phase 3\nPower\nBound sequences\nDepth jump variations"]
    P3 --> P4["Phase 4\nMaximal Power\nOlympic lift assists\nSport-specific jumps"]
    style P1 fill:#22c55e,color:#000
    style P2 fill:#f59e0b,color:#000
    style P3 fill:#ef4444,color:#fff
    style P4 fill:#7c3aed,color:#fff`
        },
        {
          type: "text",
          content: `
### BMI + Waist Circumference Risk Table

| BMI Category | BMI Range | Waist Risk (Men >102cm, Women >88cm) |
| :--- | :--- | :--- |
| **Underweight** | <18.5 | N/A |
| **Normal** | 18.5 - 24.9 | Increased Risk |
| **Overweight** | 25.0 - 29.9 | High Risk |
| **Obese Class I** | 30.0 - 34.9 | Very High Risk |
| **Obese Class II**| 35.0 - 39.9 | Very High Risk |
| **Obese Class III**| ≥40.0 | Extremely High Risk |

### Exercise Approach and Weight-Neutral Language
For clients with obesity, start with low-impact cardio (pool, bike, elliptical) to reduce joint stress. Prioritize consistency over intensity, and remember that weight loss is secondary to overall health improvement and behavior change. 
**Weight-Neutral Language:** Avoid making assumptions about a client's goals. Focus on behaviors, strength, energy levels, and health markers rather than the number on the scale. Comorbidities often include T2 diabetes, hypertension, sleep apnea, and joint pain.
      `
        }
      ]
    },
    {id: 'd24_l2',
      title: 'Hypertension',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### Blood Pressure Categories
*   **Normal:** <120 and <80
*   **Elevated:** 120-129 and <80
*   **Stage 1 HTN:** 130-139 or 80-89
*   **Stage 2 HTN:** ≥140 or ≥90
*   **Hypertensive Crisis:** >180 and/or >120 (Send to ER)

### Hypertension Medication Effects on Exercise Response
| Medication | Effect on HR/BP | Exercise Implication |
| :--- | :--- | :--- |
| **Beta-blockers** | Blunts HR and BP response | Use RPE instead of HR to monitor intensity. |
| **Diuretics** | May lower BP | Watch for dehydration and electrolyte imbalances. |
| **ACE Inhibitors** | Lowers BP | Be aware of post-exercise hypotension and dry cough side effect. |

**Avoid:** Heavy Valsalva, breath-holding, very high-intensity training, and isometric exercises with heavy loads.
**Client Example: Hypertensive client on beta-blockers**
For a client on beta-blockers, target heart rate zones are ineffective because the medication prevents the heart rate from rising normally. You must use the Rating of Perceived Exertion (RPE) scale (e.g., aiming for 5-6 on a 0-10 scale) or the Talk Test to gauge intensity.
      `
        }
      ]
    },
    {id: 'd24_l3',
      title: 'Diabetes',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### Blood Glucose Management Around Exercise
*   **Type 1:** Autoimmune destruction of beta cells; insulin-dependent. Requires precise insulin management around exercise.
*   **Type 2:** Insulin resistance; exercise strongly improves insulin sensitivity.
*   **Foot Care:** Clients with diabetes are at risk for neuropathy (loss of sensation). Inspect feet before exercise, ensure proper footwear, and avoid barefoot exercise.

### Hypoglycemia Response Protocol
1.  **Recognize Symptoms:** Shakiness, sweating, confusion, hunger (Blood sugar <70 mg/dL).
2.  **Stop Exercise:** Immediately halt the activity.
3.  **Treat (15-15 Rule):** Give 15-20g of fast-acting carbs (4 oz juice, glucose tablets). 
4.  **Wait and Recheck:** Wait 15 minutes, recheck blood glucose. If still <70, repeat.
*Note: Hyperglycemia (>250 mg/dL with ketones) means DO NOT exercise, especially for Type 1.*

**Client Example: Client with both Obesity and Type 2 Diabetes**
Program should focus on low-impact, moderate aerobic exercise (150+ min/week to improve insulin sensitivity) combined with resistance training 2-3x/week. Break up sitting time throughout the day. Monitor blood sugar closely and have fast carbs on hand.
      `
        }
      ]
    },
    {id: 'd24_l4',
      title: 'Special Considerations Comparison',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### Special Considerations Comparison Table

| Condition | Primary Risk/Concern | Exercise Modification | Key Focus |
| :--- | :--- | :--- | :--- |
| **Obesity** | Joint stress, overheating, comorbidities | Low-impact cardio, gradual progression | Consistency, behavior change |
| **Hypertension**| Dangerous BP spikes | Avoid Valsalva and heavy isometrics | 150-300 min/week cardio, careful strength |
| **Diabetes** | Hypoglycemia, neuropathy | Monitor blood sugar, foot care | Improve insulin sensitivity |
      `
        }
      ]
    }
  ],
  flashcardIds: ['fc_special_004', 'fc_special_005', 'fc_special_006'],
  questionIds: ['q_special_004', 'q_special_005', 'q_special_006'],
  reflectionPrompt: 'Why is it critical to know if a client is taking beta-blockers before assigning them a target heart rate zone?',
  checklist: [
    'Memorize blood pressure categories.',
    'Understand the hypoglycemia response protocol (15-15 rule).',
    'Know how beta-blockers affect exercise response.'
  ],
  confidenceAreas: ['Hypertension', 'Diabetes', 'Obesity Programming']
};

export default day24;
export { day24 };
