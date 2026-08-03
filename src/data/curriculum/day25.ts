import type { StudyDay } from '@/types';

const day25: StudyDay = {
  dayNumber: 25,
  title: 'Special Populations — Arthritis, Low Back Pain, Corrective Exercise',
  week: 4,
  subtitle: 'Restoring Function and Managing Pain',
  estimatedMinutes: 120,
  topics: ['Arthritis (OA vs RA)', 'Low Back Pain', 'Corrective Exercise Continuum'],
  objectives: [
    'Differentiate between Osteoarthritis and Rheumatoid Arthritis and adapt programming for each.',
    'Apply McGill\'s Big 3 and understand precautions for clients with low back pain.',
    'Utilize the Corrective Exercise Continuum to address movement compensations.'
  ],
  keyTerms: [
    {
      term: 'Osteoarthritis (OA)',
      definition: 'A degenerative joint disease caused by mechanical wear and tear, leading to cartilage breakdown. Most common in knees, hips, and hands. Exercise helps by strengthening muscles around the joint, thereby reducing joint load and pain.'
    },
    {
      term: 'Non-Specific Low Back Pain',
      definition: 'Low back pain with no identifiable structural cause (like a fracture or herniated disc). It is the most common type. The key approach is core stabilization training rather than aggressive stretching or loaded flexion.'
    },
    {
      term: 'Corrective Exercise Continuum',
      definition: 'A four-step Assess-Correct-Train model: 1. Inhibit (foam roll overactive muscles), 2. Lengthen (stretch overactive muscles), 3. Activate (strengthen underactive muscles), 4. Integrate (combine into a functional movement pattern).'
    }
  ],
  lessons: [
    {id: 'd25_l1',
      title: 'Arthritis',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          title: 'Group Fitness & Communication Skills',
          content: `mindmap
  root((Effective\nCoaching))
    Verbal Cues
      Movement cues
      Safety cues
      Motivational cues
    Non-Verbal
      Demonstration
      Eye contact
      Proximity
    Feedback Types
      Augmented feedback
      Intrinsic feedback
      Knowledge of results
    Cueing Hierarchy
      Visual first
      Verbal second
      Tactile last`
        },
        {
          type: "text",
          content: `
### OA vs RA Comparison Table

| Feature | Osteoarthritis (OA) | Rheumatoid Arthritis (RA) |
| :--- | :--- | :--- |
| **Cause** | Mechanical wear and tear (degenerative) | Autoimmune, inflammatory |
| **Symptoms** | Pain worsens with use, bone spurs | Morning stiffness, flares, affects any joint |
| **Exercise Approach** | Low-impact (water exercise excellent), strengthen around joint | Exercise during remission, gentle ROM during flares |
| **Contraindications**| High impact, exercising through severe pain | Heavy exercise during active inflammatory flare-ups |

**The 'Two-Hour Rule':** If joint pain persists for more than 2 hours after an exercise session, the intensity or duration was too high and should be reduced next time.
      `
        }
      ]
    },
    {id: 'd25_l2',
      title: 'Low Back Pain (LBP)',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
80% of people experience LBP at some point; it is the #1 cause of disability.
*   **Specific LBP:** Due to a structural issue (disc herniation, stenosis). Refer to a physician.
*   **Non-specific LBP:** Most common. Focus on lumbar stabilization in a neutral spine.

### LBP Classification Flowchart
\`\`\`text
[CLIENT PRESENTS WITH LBP]
          |
   Is it specific (diagnosed herniation, numbness)?
      /                     \\
    YES                      NO
     |                        |
[REFER TO MD/PT]    [NON-SPECIFIC LBP]
                              |
                     Focus on core stabilization
                     Avoid heavy loaded flexion
\`\`\`

### McGill's Big 3 for LBP
Dr. Stuart McGill's proven exercises to build core endurance while sparing the spine:
1.  **Modified Curl-up:** Hands under lumbar spine to maintain neutral arch; slight lift of head/shoulders.
2.  **Side Plank:** Modified from the knees for beginners, progressing to feet.
3.  **Bird Dog:** Quadruped opposite arm/leg extension. Move slowly, maintaining a completely neutral spine.

**Client Example: Program for chronic LBP**
Avoid heavy loaded flexion (e.g., heavy good mornings or deadlifts) and high-impact activities. Avoid the Valsalva maneuver. Focus on endurance over pure strength, utilizing McGill's Big 3 and recognizing whether the client has an extension or flexion bias.
      `
        }
      ]
    },
    {id: 'd25_l3',
      title: 'Corrective Exercise',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### Corrective Exercise Continuum Diagram
\`\`\`text
1. INHIBIT ---> 2. LENGTHEN ---> 3. ACTIVATE ---> 4. INTEGRATE
(SMR/Roll)      (Static Stretch) (Strengthen)     (Functional Mvt)
\`\`\`

### Movement Compensation Table

| Compensation | Likely Cause (Overactive) | Corrective Strategy |
| :--- | :--- | :--- |
| **Knee Valgus (Squat)** | TFL, Adductors | Inhibit/Lengthen TFL/Adductors. Activate Glute Med (Clamshells). Integrate (Goblet Squat). |
| **Excessive Forward Lean** | Calves, Hip Flexors | Inhibit/Lengthen Calves/Hip Flexors. Activate Glute Max. Integrate (Squat with good posture). |
| **Shoulders Elevate (Row)**| Upper Traps, Levator Scap| Inhibit/Lengthen Upper Traps. Activate Mid/Lower Traps. Integrate (Proper Row). |

**Client Example: Knee Valgus Correction**
If a client's knees cave in during a squat:
1. **Inhibit:** Foam roll the TFL and inner thighs.
2. **Lengthen:** Static stretch the hip flexors and adductors.
3. **Activate:** Perform side-lying leg raises or clamshells for the gluteus medius.
4. **Integrate:** Perform a goblet squat with a mini-band around the knees, cueing the client to push the knees out against the band.
      `
        }
      ]
    }
  ],
  flashcardIds: ['fc_special_007', 'fc_special_008', 'fc_special_009'],
  questionIds: ['q_special_007', 'q_special_008', 'q_special_009'],
  reflectionPrompt: 'Why is core endurance often more important than core strength for preventing low back pain?',
  checklist: [
    'Differentiate between OA and RA.',
    'Memorize McGill\'s Big 3 exercises.',
    'Understand the 4 steps of the corrective exercise continuum.'
  ],
  confidenceAreas: ['Arthritis', 'Low Back Pain', 'Corrective Exercise']
};

export default day25;
export { day25 };
