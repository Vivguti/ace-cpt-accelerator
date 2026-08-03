import type { StudyDay } from '@/types';

const day28: StudyDay = {
  dayNumber: 28,
  title: 'Week 4 Review + Assessment',
  week: 4,
  subtitle: 'Consolidating Professional Practice and Special Populations',
  estimatedMinutes: 120,
  topics: ['Week 4 Highlights', 'Special Populations Comparison', 'Scope and Legal Review'],
  objectives: [
    'Synthesize knowledge regarding exercise programming for special populations.',
    'Review the legal, ethical, and scope-of-practice boundaries for CPTs.',
    'Assess readiness for the final exam with a comprehensive review.'
  ],
  keyTerms: [],
  lessons: [
    {
      id: 'd28_l2',
      title: 'Week 4 Highlights',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          title: 'Exam Day Strategy',
          content: `flowchart TD
    A["📝 Exam Question Received"] --> B["Read FULLY\n(All options)"]
    B --> C{Eliminate\nWrong Answers}
    C --> D["Remove 'always'\n'never' absolutes"]
    D --> E["Remove obviously wrong\nor extreme options"]
    E --> F{"2 options\nleft?"}
    F -->|Yes| G["Pick the most\n'client-centered'\nsafe, conservative answer"]
    F -->|No| H["Apply ACE principles\nIFT Model logic"]
    G & H --> I["✅ Mark Answer & Move On"]
    style A fill:#00d4aa,color:#000
    style I fill:#22c55e,color:#000`
        },
        {
          type: "text",
          content: `
### Days 22-27 Summary
*   **Nutrition:** CPTs provide general guidance (federal guidelines, macro education) but cannot prescribe diets or treat conditions.
*   **Special Populations (Aging, Youth, Pregnancy):** Focus on balance/sarcopenia for older adults, skill/safety for youth, and avoiding supine/maintaining fitness for pregnancy.
*   **Chronic Conditions:** Obesity requires weight-neutral low-impact consistency. HTN requires avoiding Valsalva (use RPE if on beta-blockers). Diabetes requires strict blood sugar monitoring (15-15 rule for hypoglycemia).
*   **Orthopedic:** OA vs RA. Core endurance (McGill's Big 3) for LBP. Corrective continuum: Inhibit, Lengthen, Activate, Integrate.
*   **Professional:** Must know the 4 elements of negligence, maintain boundaries, and carry liability insurance.
*   **Safety:** Mandatory forms, SOAP notes, EAPs, and heat illness protocols.
      `
        }
      ]
    },
    {
      id: 'd28_l3',
      title: 'Special Populations Mega-Comparison',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### Special Populations Mega-Comparison Table

| Population | Key Physiological Factor | Exercise Goal | Main Modification | Referral Needed When |
| :--- | :--- | :--- | :--- | :--- |
| **Older Adults** | Sarcopenia, Osteopenia | Independence, Fall prevention | Balance training, seated options | Unstable angina, severe HTN |
| **Youth** | Epiphyseal (growth) plates | Skill, Motor development | No max lifts, supervise | Suspected growth plate injury |
| **Pregnancy** | Center of gravity shift | Maintenance | No supine after 1st trimester | Vaginal bleeding, dyspnea |
| **Hypertension**| High blood pressure | Lower BP, fitness | Avoid heavy Valsalva | BP > 180/120 |
| **Diabetes** | Insulin resistance | Improve insulin sensitivity | Monitor sugar, foot care | Blood sugar <70 or >250 w/ketones |
      `
        }
      ]
    },
    {
      id: 'd28_l4',
      title: 'Scope of Practice & Legal Quick Reference',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### Negligence Elements Mnemonic: DBCH
To prove negligence, you need:
*   **D**uty: You had a responsibility to the client.
*   **B**reach: You failed to meet the standard of care.
*   **C**ausation: Your breach caused the injury.
*   **H**arm: The client suffered actual damages.

### Nutrition Scope Table
*   **In Scope:** USDA guidelines, reading labels, macro calories (4/4/9), hydration advice.
*   **Out of Scope:** Specific meal plans, treating eating disorders, recommending specific supplements.
      `
        }
      ]
    },
    {
      id: 'd28_l5',
      title: 'Week 4 Q&A Review',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### 10 Q&A Review Pairs
1.  **Q:** What is the corrective continuum? **A:** Inhibit, Lengthen, Activate, Integrate.
2.  **Q:** What is the 15-15 rule for hypoglycemia? **A:** 15g fast carbs, wait 15 min, recheck.
3.  **Q:** Why use RPE instead of HR for a client on beta-blockers? **A:** Beta-blockers blunt the heart rate response.
4.  **Q:** What are McGill's Big 3? **A:** Modified curl-up, side plank, bird dog.
5.  **Q:** When should a pregnant client stop exercising in the supine position? **A:** After the first trimester (supine hypotensive syndrome).
6.  **Q:** What is sarcopenia? **A:** Age-related muscle loss.
7.  **Q:** What does the 'S' in SOAP note stand for? **A:** Subjective (client-reported info).
8.  **Q:** How many calories per gram in fat? **A:** 9 cal/g.
9.  **Q:** What is the primary cause of heat stroke? **A:** Inability of the body to dissipate heat, leading to extremely high core temps.
10. **Q:** What is respondeat superior? **A:** Employer liability for employee actions.
      `
        }
      ]
    },
    {
      id: 'd28_l6',
      title: 'Top 25 Week 4 Must-Know Facts',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
*(Review the key concepts from the tables above—ensure you have memorized DBCH, the 15-15 rule, ACOG pregnancy guidelines, McGill's Big 3, and the scope of practice boundaries.)*

**Preview of Final 2 Days:**
Tomorrow is the big day: The Full 150-Question Practice Exam. Treat it like the real thing. Day 30 will be our final review and mental preparation.
      `
        }
      ]
    }
  ],
  flashcardIds: [],
  questionIds: [],
  reflectionPrompt: 'Looking back at Week 4, which special population do you feel least confident programming for, and how will you review that material before the exam?',
  checklist: [
    'Review all Week 4 notes.',
    'Memorize DBCH for negligence.',
    'Prepare your testing environment for tomorrow\'s practice exam.'
  ],
  confidenceAreas: ['Special Populations Integration', 'Legal Knowledge']
};

export default day28;
export { day28 };
