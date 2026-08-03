import type { StudyDay } from '@/types';

const day22: StudyDay = {
  dayNumber: 22,
  title: 'Nutrition Within Scope of Practice',
  week: 4,
  subtitle: 'Guiding Clients Without Crossing the Line',
  estimatedMinutes: 90,
  topics: ['Scope of Practice for Nutrition', 'Macronutrients', 'Sports Nutrition Basics', 'Hydration Guidelines'],
  objectives: [
    'Define the CPT scope of practice regarding nutrition.',
    'Compare and contrast the roles, caloric densities, and food sources of macronutrients.',
    'Explain hydration guidelines before, during, and after exercise.',
    'Provide appropriate responses to common client nutrition questions.'
  ],
  keyTerms: [
    {
      term: 'Scope of Practice',
      definition: 'The legal and professional boundaries that dictate what a Personal Trainer can and cannot do. For nutrition, CPTs can provide general dietary guidance aligned with federal dietary guidelines and share general information on macronutrients. They cannot diagnose nutritional deficiencies, prescribe therapeutic diets, or treat eating disorders.'
    },
    {
      term: 'Macronutrients',
      definition: 'Nutrients required in large amounts by the body to provide energy and structural components. These include carbohydrates (4 cal/g), proteins (4 cal/g), and fats (9 cal/g). Understanding their distinct roles helps trainers provide general education on balanced eating.'
    },
    {
      term: 'Hyponatremia',
      definition: 'A dangerously low concentration of blood sodium. It typically occurs when individuals over-hydrate with plain water during prolonged endurance events, diluting the body\'s sodium levels. Using sports drinks with electrolytes is appropriate for moderate-high intensity exercise lasting over 60 minutes.'
    }
  ],
  lessons: [
    {id: 'd22_l1',
      title: 'Nutrition Scope of Practice',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          title: 'Hydration Status Chart',
          content: `flowchart LR
    A["💧 Hydration Status"] --> B["Well Hydrated\nPale yellow urine\nBody weight stable"]
    A --> C["Mild Dehydration\n1–2% body weight lost\nThirst, dark urine"]
    A --> D["Moderate Dehydration\n3–4% BW lost\nDecreased performance"]
    A --> E["Severe Dehydration\n≥5% BW lost\nHeat illness risk"]
    style B fill:#22c55e,color:#000
    style C fill:#f59e0b,color:#000
    style D fill:#ef4444,color:#fff
    style E fill:#7c3aed,color:#fff`
        },
        {
          type: "text",
          content: `
### Scope of Practice Table
| Action | CPT CAN DO | CPT CANNOT DO |
| :--- | :--- | :--- |
| **Dietary Guidance** | Share general info from federal dietary guidelines, encourage balanced eating. | Prescribe specific meal plans, therapeutic diets, or treat eating disorders. |
| **Nutritional Analysis** | Educate on reading nutrition labels, portion sizes, and general macro info. | Diagnose nutritional deficiencies or calculate precise macro requirements for disease management. |
| **Supplementation** | Discuss general roles of macronutrients and essential vitamins. | Recommend, prescribe, or sell specific supplements as a treatment. |
| **Referrals** | Refer clients to a Registered Dietitian (RD) or physician when outside scope. | Attempt to treat medical conditions with nutrition therapy. |

### When to Refer to a Registered Dietitian
If a client asks for a specific meal plan to cure a disease, manage diabetes, or if you suspect an eating disorder, you must refer them to a Registered Dietitian. Your role is fitness and general wellness, not medical nutrition therapy.
      `
        }
      ]
    },
    {id: 'd22_l2',
      title: 'Macronutrients Breakdown',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### Macronutrient Comparison Table

| Macronutrient | Calories/g | Primary Roles | Food Sources | Exercise Relevance |
| :--- | :--- | :--- | :--- | :--- |
| **Carbohydrates** | 4 | Primary fuel source, brain function, sparing protein | Whole grains, fruits, vegetables, legumes | Crucial for high-intensity exercise and recovery (glycogen replenishment). Simple vs. Complex; dietary fiber (soluble/insoluble). |
| **Proteins** | 4 | Tissue repair, muscle synthesis, enzyme production | Lean meats, dairy, tofu, beans, nuts | Essential for recovery. Recommended: 0.8 g/kg (general), 1.2-1.7 g/kg (active), 2.0 g/kg (heavy strength). Complete vs. incomplete proteins. |
| **Fats** | 9 | Long-term energy storage, hormone regulation, vitamin absorption (A, D, E, K) | Avocados, nuts, seeds, olive oil, fatty fish | Primary fuel for low-intensity, long-duration exercise. Saturated, unsaturated, trans fats; Omega-3s. |
      `
        }
      ]
    },
    {id: 'd22_l3',
      title: 'Hydration Guidelines',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### Hydration and Exercise
Proper hydration is critical for performance and safety. A loss of just 1-2% of body weight due to sweating can significantly impair exercise performance and cognitive function.

*   **Pre-workout:** Drink 16-24 oz of water 1-4 hours before exercise.
*   **Intra-workout:** Drink 6-12 oz of fluids every 15-20 minutes during exercise.
*   **Post-workout:** Replace 16-24 oz of fluid for every pound of body weight lost during the session.

### Urine Color Chart Description
A simple way to monitor hydration status is urine color:
*   **Pale Yellow / Clear:** Well-hydrated, good to go.
*   **Yellow:** Mild dehydration; drink more fluids.
*   **Dark Yellow / Amber:** Severe dehydration; immediate fluid intake required.
      `
        }
      ]
    },
    {id: 'd22_l4',
      title: 'Sports Nutrition Basics',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### Sports Nutrition Timing Guide

*   **Pre-workout (1-4 hours before):** Consume a meal high in carbohydrates, moderate in protein, and low in fat and fiber to ensure it is easy to digest and provides readily available energy.
*   **Intra-workout (During):** For sessions lasting less than 60 minutes, water is sufficient. For moderate-to-high intensity exercise exceeding 60 minutes, consider carbohydrates and electrolytes (e.g., a sports drink) to maintain blood glucose and prevent hyponatremia.
*   **Post-workout (Within 30-60 minutes):** Consume protein and carbohydrates to maximize the recovery window. A frequently cited ratio is 4:1 (carbs to protein) to replenish glycogen stores and facilitate muscle protein synthesis.
      `
        }
      ]
    },
    {id: 'd22_l5',
      title: 'Common Client Nutrition Questions',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### CPT Responses to Client Questions

**Client:** "What diet should I follow to lose weight?"
**CPT Response:** "While I cannot prescribe a specific diet plan for you, I can share information on the USDA dietary guidelines, which recommend a balanced intake of lean proteins, whole grains, fruits, and vegetables. We can also look at how to balance your energy intake with your physical activity."

**Client:** "Should I take this new fat-burning supplement?"
**CPT Response:** "I cannot recommend or evaluate specific supplements. It's best to discuss any supplements with your physician or a Registered Dietitian to ensure they are safe for you and won't interact with any medications you might be taking."
      `
        }
      ]
    }
  ],
  flashcardIds: ['fc_nutrition_001', 'fc_nutrition_002', 'fc_nutrition_003'],
  questionIds: ['q_nutrition_001', 'q_nutrition_002', 'q_nutrition_003'],
  reflectionPrompt: 'Reflect on a time someone asked you for diet advice. Knowing the CPT scope of practice, how would you respond differently now?',
  checklist: [
    'Memorize macronutrient caloric values.',
    'Understand the hydration guidelines (pre, during, post).',
    'Review the Scope of Practice table.'
  ],
  confidenceAreas: ['Scope of Practice', 'Macronutrients', 'Hydration']
};

export default day22;
export { day22 };
