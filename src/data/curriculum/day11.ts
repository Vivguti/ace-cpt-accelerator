import type { StudyDay } from '@/types';

const day11: StudyDay = {
  dayNumber: 11,
  title: 'Client Interviewing, Health History & PAR-Q',
  week: 2,
  subtitle: 'The First Impression and Pre-Participation Screening',
  estimatedMinutes: 90,
  topics: [
    'Pre-participation screening rationale',
    'PAR-Q+ structure and purpose',
    'Informed consent vs. liability waivers',
    'Health history form components',
    'Initial client interview structure',
    'Open-ended vs. closed-ended questioning',
    'Active listening (SOLER technique)',
    'SOAP notes documentation'
  ],
  objectives: [
    'Explain the legal and ethical necessity of pre-participation health screening.',
    'Navigate the PAR-Q+ questionnaire and interpret its outcomes.',
    'Demonstrate effective rapport-building communication techniques using open-ended questions and active listening.',
    'Accurately document client encounters using the SOAP note format.'
  ],
  keyTerms: [
    {
      term: 'Physical Activity Readiness Questionnaire (PAR-Q+)',
      definition: 'A standardized, evidence-based self-screening tool used to determine a client\'s safety and readiness for exercise. It consists of seven general health questions regarding heart conditions, chest pain, dizziness, and joint issues. A "Yes" answer to any of the primary seven questions triggers a series of follow-up questions to determine if medical clearance is required before beginning an exercise program.'
    },
    {
      term: 'Informed Consent',
      definition: 'A crucial legal and ethical document that explains the risks, benefits, and alternatives of an exercise program or testing protocol. It is not a liability waiver; rather, it proves that the client was fully educated about what to expect and voluntarily agreed to participate. It must be signed before any physical assessments take place.'
    },
    {
      term: 'Active Listening',
      definition: 'A communication technique requiring the trainer to fully concentrate, understand, respond, and then remember what is being said. It involves non-verbal cues (eye contact, nodding, open posture) and verbal cues (paraphrasing, reflecting) to demonstrate true empathy and build profound rapport with a client.'
    },
    {
      term: 'SOAP Notes',
      definition: 'A standard method of documentation used by healthcare and fitness professionals to record client interactions. It stands for Subjective (client\'s self-reported feelings/symptoms), Objective (measurable data like weight, vital signs, or reps completed), Assessment (the trainer\'s professional synthesis of the S and O), and Plan (the strategy for the next session).'
    }
  ],
  lessons: [
    {
      id: 'd11_l1',
      title: '1. Why Pre-Participation Screening Matters',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          title: 'Resistance Training Phase Continuum',
          content: `flowchart LR
    P1["Phase 1\nStability &\nMobility\n12–20 reps\nLight load"] --> P2["Phase 2\nMovement\n8–12 reps\nModerate load"]
    P2 --> P3["Phase 3\nLoad\n6–12 reps\nHeavy load"]
    P3 --> P4["Phase 4\nPerformance\n1–6 reps\nMaximal / Power"]
    style P1 fill:#22c55e,color:#000
    style P2 fill:#f59e0b,color:#000
    style P3 fill:#ef4444,color:#fff
    style P4 fill:#7c3aed,color:#fff`
        },
        {
          type: "text",
          content: `### 1. Why Pre-Participation Screening Matters

Before a client ever touches a dumbbell, they must undergo a pre-participation health screening. This is a non-negotiable professional standard of care for three reasons:
1. **Client Safety:** To identify individuals who possess medical conditions that put them at risk for experiencing a catastrophic cardiovascular event during exercise.
2. **Legal Protection:** It demonstrates you followed industry standards, mitigating claims of negligence.
3. **Program Design:** You cannot design a safe, effective program without knowing a client's physical limitations, medications, and medical history.

### 2. The PAR-Q+ Explained

The **PAR-Q+** is the first line of defense in screening. It is a self-guided questionnaire.

\`\`\`
THE PAR-Q+ DECISION TREE

Administer 7 General Questions
(Heart conditions, chest pain, dizziness, bone/joint issues, meds)
       |
    ___|___
   |       |
  ALL     ONE OR MORE
  "NO"    "YES"
   |       |
   v       v
Cleared   Must answer specific follow-up 
to        questions on pages 2-3 of PAR-Q+
exercise   |
           v
        If any follow-up is "YES" -> Requires Medical Clearance
\`\`\`

### 3. Informed Consent vs. Waivers

Trainers often confuse these two documents:
- **Informed Consent:** Tells the client, "Here is what we are going to do, here are the potential risks (e.g., muscle soreness, cardiovascular event), and here are the benefits. Do you understand and agree?" *This does not protect you from negligence.*
- **Liability Waiver (Release of Liability):** The client signs away their right to sue you for injuries resulting from normal program execution. However, courts rarely uphold waivers if gross negligence is proven.

### 4. The Health History Form

Beyond the PAR-Q+, you need a detailed Health History Questionnaire (HHQ). Why does each piece matter?
- **Medications:** Beta-blockers lower heart rate. If a client is on them, you cannot use target heart rate zones for cardio training.
- **Surgical History:** A past knee surgery changes how you load the lower body.
- **Family History:** A father who had a heart attack at 45 significantly increases the client's risk for CVD.
- **Lifestyle:** Sleep, stress, and occupation (desk worker vs. construction) deeply influence program design.

### 5. The Initial Interview & SOLER Technique

The first session is rarely a workout; it is a relationship-building interview. Your goal is to establish deep rapport.
Use the **SOLER** technique to ensure your body language communicates active listening:
- **S**it squarely facing the client.
- **O**pen posture (no crossed arms!).
- **L**ean forward slightly to show interest.
- **E**ye contact (maintain it, but don't stare).
- **R**elax (be natural, not rigid).

### 6. Open vs. Closed Questions

Good interviewers use open-ended questions to get the client talking. Closed questions are only for gathering specific facts.

| Question Type | Characteristic | Example | When to Use |
| :--- | :--- | :--- | :--- |
| **Closed-Ended** | Answered with a simple Yes/No or single word. | "Do you have any knee pain?" <br> "How many days a week can you train?" | Fact gathering, clarifying medical history. |
| **Open-Ended** | Requires thought, elaboration, and narrative. | "How does your knee pain impact your daily life?" <br> "What has stopped you from reaching this goal in the past?" | Building rapport, uncovering deep motivations (the "Why"). |

*Pro-Tip:* Start the interview with open-ended questions ("Tell me what brings you in today?"), and use closed-ended questions later to nail down logistics.

### 7. SOAP Notes Documentation

Memory is fallible. Professional trainers document every session using the **SOAP** format.

**S - Subjective:** What the client tells you. (e.g., "Client stated she slept poorly and her right shoulder feels tight today.")
**O - Objective:** Measurable data. (e.g., "Weight: 155 lbs. RHR: 68 bpm. Completed 3 sets of 10 squats at 95 lbs.")
**A - Assessment:** Your professional synthesis. (e.g., "Client exhibited knee valgus during heavy squats, likely due to fatigue and poor sleep. Shoulder mobility restricted overhead.")
**P - Plan:** The strategy. (e.g., "Next session, reduce squat volume, integrate glute medius activation work, and monitor shoulder mobility.")

### 8. Client Example: The Anxious Executive

**Client Profile:** David, a 45-year-old executive. He is highly stressed, overweight, and hasn't exercised in 10 years. He is visibly anxious during the consultation.

**Your Approach:** 
You sit facing him, arms uncrossed, leaning in (SOLER). 
Instead of handing him a clipboard and firing off closed questions ("Do you have high blood pressure?"), you start with an open question: "David, tell me a little bit about what a typical stressful Tuesday looks like for you." 
He opens up about his 60-hour workweeks. You listen actively, nodding. Only after he feels heard do you transition to the PAR-Q+ and Health History. By leading with empathy, you turn an anxious prospect into a trusting client before he ever lifts a weight.`
        }
      ]
    }
  ],
  flashcardIds: ['fc_screening_001', 'fc_screening_002', 'fc_screening_003', 'fc_screening_004'],
  questionIds: ['q_screening_001', 'q_screening_002', 'q_screening_003', 'q_screening_004'],
  reflectionPrompt: 'Imagine a client answers "Yes" to a PAR-Q+ question about dizziness, but insists they feel fine and just want to work out. How do you handle this situation professionally and legally?',
  checklist: [
    'Understood the legal difference between informed consent and a waiver.',
    'Can outline the PAR-Q+ decision making process.',
    'Memorized the SOLER acronym for body language.',
    'Can write a basic SOAP note based on a fictional client session.'
  ],
  confidenceAreas: [
    'Pre-participation Screening Protocol',
    'Active Listening & Communication',
    'SOAP Documentation'
  ]
};
export default day11;
export { day11 };
