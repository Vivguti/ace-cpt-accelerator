import type { StudyDay } from '@/types';

const day14: StudyDay = {
  dayNumber: 14,
  title: 'Week 2 Review & Assessment Preview',
  week: 2,
  subtitle: 'Synthesizing Physiology, Screening, and Assessment',
  estimatedMinutes: 120,
  topics: [
    'Energy systems and muscle physiology review',
    'Flexibility, mobility, and motor learning review',
    'Health screening and CVD risk factors review',
    'Postural and movement assessments review',
    'Critical formulas and threshold values',
    'Week 3 Preview: Program Design'
  ],
  objectives: [
    'Synthesize concepts from exercise physiology with practical client assessments.',
    'Recall critical formulas and threshold values required for the ACE-CPT exam.',
    'Test knowledge retention through rapid-fire Q&A.',
    'Prepare for the application of assessment data into program design in Week 3.'
  ],
  keyTerms: [],
  lessons: [
    {
      id: 'd14_l1',
      title: 'Week 2 Review',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          title: 'ACE Mover Method – 4 Es Framework',
          content: `flowchart TD
    A["🎯 ACE Mover Method"] --> B["EDUCATE\nShare knowledge\nwith compassion"]
    A --> C["EMPOWER\nFoster independence\nand self-efficacy"]
    A --> D["ENGAGE\nBuild rapport and\ntrust with client"]
    A --> E["EXAMINE\nAssess and evaluate\ngoals & progress"]
    B & C & D & E --> F["Client-Centered\nBehavior Change"]
    style A fill:#00d4aa,color:#000
    style F fill:#22c55e,color:#000`
        },
        {
          type: "text",
          content: `### 1. Week 2 Highlights

**Day 8: Energy Systems & Metabolism**
We explored the cellular engines that power human movement. The ATP-PC system provides explosive, short-term energy (0-10s) using stored creatine. Glycolysis breaks down carbohydrates for intermediate efforts (10s-2m), producing lactate. The oxidative system requires oxygen to burn fat and carbs for long-duration efforts. We also covered EPOC (the afterburn effect) and METs as a measure of intensity.

**Day 9: Muscle Physiology & Neuromuscular System**
We dove into the machinery of movement. Type I fibers are slow-twitch endurance engines; Type IIx are fast-twitch powerhouses. The sliding filament theory explains how actin and myosin cross-bridge to contract muscle. We learned how motor units are recruited sequentially (Henneman's Size Principle) and differentiated between muscle spindles (causing reflex contraction) and GTOs (causing autogenic inhibition).

**Day 10: Flexibility, Mobility, Balance & Motor Learning**
We distinguished passive flexibility from active mobility. We covered static, dynamic, and PNF stretching (leveraging GTO inhibition). We learned the balance triad (vestibular, visual, somatosensory) and the three stages of motor learning (cognitive, associative, autonomous), noting how our feedback (KR vs. KP) must shift as the client progresses.

**Day 11: Client Interviewing, Health History & PAR-Q**
We shifted to the business of client intake. Pre-participation screening is a legal and ethical mandate. The PAR-Q+ serves as the initial gatekeeper. We discussed the critical difference between informed consent (education) and a liability waiver (protection). Finally, we learned how to build rapport using open-ended questions and active listening (SOLER), and how to document sessions using SOAP notes.

**Day 12: Health Risk Stratification & Medical Referral**
We memorized the 8 positive CVD risk factors and the 1 negative risk factor (High HDL). We used these to stratify clients into Low, Moderate, and High Risk categories to determine if medical clearance is necessary. We drew a hard line around the trainer's scope of practice, reiterating that we never diagnose, prescribe, or treat medical conditions.

**Day 13: Fitness Assessments**
We practically applied our knowledge by assessing the physical body. We reviewed body composition methods and the limitations of BMI. We used the plumb line to identify static postural deviations (kyphosis, lordosis) and Janda's crossed syndromes. We then used the Overhead Squat Assessment to identify overactive (tight) and underactive (weak) muscles dynamically.

### 2. Critical Formulas

You must have these memorized for the exam:
- **VO2 = CO × a-vO2diff** (The Fick Equation: Total oxygen consumption equals cardiac output multiplied by arterial-venous oxygen difference).
- **Cardiac Output (CO) = HR × SV** (Heart Rate × Stroke Volume).
- **1 MET = 3.5 ml O2/kg/min** (Resting metabolic rate).
- **BMI = Weight (kg) / Height (m)²**

### 3. Key Assessment Values Table

| Metric | Normal/Low Risk | High Risk / Positive Factor Threshold |
| :--- | :--- | :--- |
| **Blood Pressure** | < 120/80 | ≥ 130/80 (Hypertension) |
| **Fasting Glucose** | < 100 mg/dL | 100-125 (Prediabetes) / ≥ 126 (Diabetes) |
| **LDL Cholesterol** | < 100 mg/dL | ≥ 130 mg/dL |
| **HDL Cholesterol** | > 40 mg/dL | < 40 mg/dL (Note: ≥60 is a NEGATIVE risk factor) |
| **BMI** | 18.5 - 24.9 | ≥ 30 (Obesity) |
| **Waist Circumf. (Men)** | < 102 cm (40 in) | > 102 cm (40 in) |
| **Waist Circumf. (Women)**| < 88 cm (35 in) | > 88 cm (35 in) |

### 4. Top 25 Week 2 Must-Know Facts

1. ATP is the universal energy currency of the body.
2. The ATP-PC system dominates from 0-10 seconds of max effort.
3. Lactate does NOT cause DOMS; microscopic tissue damage does.
4. RER of 0.70 means 100% fat utilization; 1.0 means 100% carb utilization.
5. EPOC is highest after high-intensity interval training.
6. Type I muscle fibers are red, oxidative, and fatigue-resistant.
7. Calcium triggers muscle contraction by binding to troponin.
8. A motor unit is one neuron and all the muscle fibers it innervates.
9. Smaller motor units are recruited before larger ones (Size Principle).
10. Muscle spindles detect muscle stretch and cause reflex contraction.
11. Golgi Tendon Organs (GTOs) detect tension and cause muscle relaxation (inhibition).
12. Mobility requires both flexibility and neuromuscular control.
13. Viscoelasticity means warm tissues stretch more safely than cold tissues.
14. The cognitive stage of learning requires constant, specific feedback.
15. A PAR-Q+ "Yes" answer requires follow-up questioning.
16. Informed consent is not a liability waiver.
17. Active listening involves the SOLER technique (Sit, Open, Lean, Eye contact, Relax).
18. SOAP stands for Subjective, Objective, Assessment, Plan.
19. High HDL (≥60) subtracts one positive CVD risk factor.
20. Any major symptom (chest pain, dizziness) automatically makes a client High Risk.
21. Trainers CANNOT diagnose, prescribe diets, or treat injuries.
22. BMI cannot differentiate between muscle mass and fat mass.
23. Upper Crossed Syndrome features tight pecs and weak lower traps.
24. In the Overhead Squat, if knees cave in, adductors are tight and glutes are weak.
25. If the low back rounds in a squat, hamstrings are tight and the core/glutes are weak.

### 5. Review Q&A

**Q: A client wants to maximize fat loss and insists on walking slowly to stay in the "fat burning zone." What is the physiological flaw in this logic?**
A: While low intensity burns a higher *percentage* of fat, it burns very few *total* calories and produces almost no EPOC (afterburn). High intensity burns more total calories and creates a massive metabolic disturbance, leading to greater overall fat loss.

**Q: During an overhead squat, your client's arms fall forward. What muscles should you stretch, and what muscles should you strengthen?**
A: Stretch the overactive (tight) muscles: Lats, pecs, and teres major. Strengthen the underactive (weak) muscles: Mid/lower trapezius and rhomboids.

**Q: A 48-year-old male client has a BP of 128/78, a BMI of 28, and an HDL of 65. He quit smoking 5 months ago. What is his CVD risk factor score?**
A: Age (+1), Smoking within 6 months (+1). BP is normal, BMI is normal. HDL is high (-1). Total score: 1 + 1 - 1 = 1 risk factor. (Low Risk).

**Q: Explain the physiological mechanism behind PNF stretching.**
A: Contracting a muscle forcefully activates the Golgi Tendon Organ (GTO). The GTO senses dangerous tension and sends a signal to inhibit (relax) the muscle. The trainer then capitalizes on this autogenic inhibition to push the muscle into a deeper stretch.

**Q: Why is BMI considered an imperfect measurement tool for athletes?**
A: BMI only accounts for total body weight relative to height. It does not distinguish between fat mass and lean muscle mass, thereby frequently misclassifying muscular athletes as obese.

### 6. Cumulative Review: Connecting Week 1 to Week 2

In Week 1, we learned anatomy and biomechanics—the levers and pulleys of the body. In Week 2, we learned about the engines (energy systems) and the wiring (neuromuscular system) that operate those levers. 
When we observe a postural deviation (like kyphosis from Week 2), we now understand exactly which planes of motion are restricted and which joint actions (Week 1) are impaired. Understanding energy systems allows us to manipulate work-to-rest ratios, while understanding muscle physiology ensures we apply the correct mechanical tension for hypertrophy. Everything is connected.

### 7. Preview of Week 3: Program Design

You now know how the body works, how to screen for safety, and how to identify movement dysfunctions. Next week, we build the actual workouts.
In Week 3, we will dive deep into the ACE IFT Model phases. We will learn how to design stability and mobility programs, how to progress a client to heavy resistance training, and how to structure cardiovascular programming from base training to performance intervals.`
        }
      ]
    }
  ],
  flashcardIds: ['fc_review_005', 'fc_review_006'],
  questionIds: ['q_review_005', 'q_review_006'],
  reflectionPrompt: 'Of all the assessment findings discussed this week (risk factors, postural deviations, movement compensations), which one would concern you the most when taking on a new client, and why?',
  checklist: [
    'Completed the Week 2 Review Q&A.',
    'Memorized the 25 Must-Know Facts.',
    'Reviewed the Critical Formulas and Threshold Values tables.'
  ],
  confidenceAreas: [
    'Week 2 Comprehensive Knowledge'
  ]
};
export default day14;
export { day14 };
