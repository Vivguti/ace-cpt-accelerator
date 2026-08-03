import type { StudyDay } from '@/types';

const day23: StudyDay = {
  dayNumber: 23,
  title: 'Special Populations — Older Adults, Youth, Pregnancy',
  week: 4,
  subtitle: 'Adapting Exercise for Unique Needs',
  estimatedMinutes: 120,
  topics: ['Older Adults', 'Youth', 'Pregnancy'],
  objectives: [
    'Understand the physiological changes and exercise guidelines for older adults.',
    'Identify safety considerations and appropriate programming for youth.',
    'Apply the ACOG guidelines for exercising during pregnancy and recognize warning signs.'
  ],
  keyTerms: [
    {
      term: 'Sarcopenia',
      definition: 'The age-related loss of muscle mass, strength, and function. It typically begins around age 30 and accelerates significantly after age 60. Resistance training is the primary and most effective intervention to combat sarcopenia in older adults.'
    },
    {
      term: 'Epiphyseal Plates',
      definition: 'Also known as growth plates, these are cartilaginous areas at the ends of long bones in children and adolescents where growth occurs. They typically fuse in the late teens. While youth resistance training is safe, maximal lifts should be avoided to prevent injury to these vulnerable areas.'
    },
    {
      term: 'Supine Hypotensive Syndrome',
      definition: 'A condition that can occur during pregnancy, typically after the first trimester, when a woman lies on her back (supine). The growing uterus can compress the inferior vena cava, reducing blood return to the heart and causing dizziness and a drop in blood pressure. Supine exercises should be avoided after the first trimester.'
    }
  ],
  lessons: [
    {id: 'd23_l1',
      title: 'Special Populations Overview',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          title: 'Speed, Agility & Quickness (SAQ) Progression',
          content: `flowchart LR
    F1["Foundation\nLinear speed\nBasic agility\nLadder drills"] --> F2["Development\nMulti-directional\nCone drills\nShuttle runs"]
    F2 --> F3["Sport-Specific\nReaction training\nChaotic drills\nGame-based"]
    style F1 fill:#22c55e,color:#000
    style F2 fill:#f59e0b,color:#000
    style F3 fill:#ef4444,color:#fff`
        },
        {
          type: "text",
          content: `
### Special Populations Overview Diagram

\`\`\`text
[SPECIAL POPULATIONS]
       |
       +--> OLDER ADULTS
       |      - Goal: Independence, fall prevention, cognition, mood
       |      - Focus: Balance training, resistance training for sarcopenia/osteoporosis
       |
       +--> YOUTH
       |      - Goal: Motor development, fun, variety, skill over performance
       |      - Focus: Supervised resistance training, multi-joint movements
       |
       +--> PREGNANCY
              - Goal: Maintenance, healthy weight gain, easier labor
              - Focus: Avoid supine position after 1st trimester, monitor warning signs
\`\`\`
      `
        }
      ]
    },
    {id: 'd23_l2',
      title: 'Older Adults',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### Older Adults Exercise Program Guidelines

| Component | Guidelines & Considerations |
| :--- | :--- |
| **Aerobic** | 150 min/week moderate intensity. Low-impact options preferred (e.g., cycling, swimming). |
| **Resistance** | 2 days/week. Crucial for combating sarcopenia and osteoporosis (weight-bearing is key, but avoid high impact if severe osteoporosis). |
| **Balance** | Priority for fall prevention. Incorporate daily if possible. Progress from stable (holding on) to unstable (single-leg stance). Use Romberg test for assessment. |
| **Modifications** | Extended warm-ups, seated exercise options initially, hand support, slower progressions. |

**Client Example: 68-year-old with Osteoporosis**
For a 68-year-old client with osteoporosis, the program should emphasize weight-bearing exercises to stimulate bone density (like walking or light resistance training) while strictly avoiding high-impact activities (like plyometrics) or excessive spinal flexion/twisting, which could risk vertebral fractures.
      `
        }
      ]
    },
    {id: 'd23_l3',
      title: 'Youth (Children and Adolescents)',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### Youth Resistance Training Guidelines

Resistance training is YES safe for youth IF properly supervised and programmed. The focus should be on skill development and fun rather than performance outcomes or early sport specialization, which increases the risk of burnout and overuse injuries.

*   **Frequency:** NSCA guidelines say 2-3 days/week on non-consecutive days.
*   **Sets/Reps:** Multiple sets of 8-15 repetitions.
*   **Exercises:** Multi-joint exercises, using age-appropriate loads. Focus on technique.
*   **Safety:** Avoid maximal lifts near growth plates (epiphyseal plates).
      `
        }
      ]
    },
    {id: 'd23_l4',
      title: 'Pregnancy',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### Pregnancy Exercise Trimester-by-Trimester Guide

According to ACOG 2020 guidelines, most healthy pregnant women should exercise throughout pregnancy. The goal is fitness maintenance, not peak performance.

*   **First Trimester:** Establish a routine. Monitor heat dissipation (avoid overheating).
*   **Second Trimester:** Avoid the supine position to prevent supine hypotensive syndrome. Shift from traditional crunches to standing or seated core work. Avoid heavy Valsalva.
*   **Third Trimester:** Balance becomes an issue as the center of gravity shifts. Use stationary equipment (e.g., recumbent bike) and reduce intensity.
*   **Postpartum:** Return to exercise requires OB/GYN clearance (typically 6 weeks for vaginal, longer for C-section). Address Diastasis recti carefully (avoid traditional crunches) and recommend Kegel exercises for pelvic floor health.

**Client Example: Responding to a pregnant client's question about exercise safety**
If a pregnant client asks, "Can I still do deadlifts?", a CPT should respond: "We can continue strength training, but we need to adjust the intensity and avoid heavy lifting that requires holding your breath (Valsalva maneuver). We'll also adapt the movement as your center of gravity changes to keep you and the baby safe, focusing on maintenance."
      `
        }
      ]
    },
    {id: 'd23_l5',
      title: 'Contraindications and Warning Signs',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### Contraindications Table

| Population | Absolute Contraindications for Exercise |
| :--- | :--- |
| **Older Adults** | Unstable angina, recent myocardial infarction, severe uncontrolled hypertension. |
| **Youth** | Acute illness, uncontrolled asthma, suspected growth plate injury. |
| **Pregnancy** | Significant heart/lung disease, incompetent cervix, persistent 2nd/3rd trimester bleeding, placenta previa after 26 weeks, preeclampsia, severe anemia, multiple gestation at risk for premature labor. |

### Warning Signs to Stop Exercise Immediately (Pregnancy)
*   Vaginal bleeding
*   Dyspnea (shortness of breath) before exertion
*   Dizziness or headache
*   Chest pain
*   Calf pain or swelling (risk of deep vein thrombosis)
*   Pre-term labor or decreased fetal movement
      `
        }
      ]
    }
  ],
  flashcardIds: ['fc_special_001', 'fc_special_002', 'fc_special_003'],
  questionIds: ['q_special_001', 'q_special_002', 'q_special_003'],
  reflectionPrompt: 'Think about how you would cue a squat differently for an 8-year-old versus a 75-year-old. What are the different priorities?',
  checklist: [
    'Memorize the pregnancy warning signs.',
    'Understand why supine exercise is contraindicated after the first trimester.',
    'Review youth resistance training guidelines.'
  ],
  confidenceAreas: ['Older Adults', 'Youth', 'Pregnancy']
};

export default day23;
export { day23 };
