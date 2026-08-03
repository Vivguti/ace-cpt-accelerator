import type { StudyDay } from '@/types';

const day27: StudyDay = {
  dayNumber: 27,
  title: 'Documentation, Legal Responsibilities & Client Safety',
  week: 4,
  subtitle: 'Paperwork, Emergency Preparedness, and Risk Management',
  estimatedMinutes: 90,
  topics: ['Required Forms', 'SOAP Notes', 'Emergency Action Plans (EAP)', 'Environmental Safety'],
  objectives: [
    'Identify the purpose of essential legal and medical forms.',
    'Write a proper SOAP note to document a client session.',
    'Outline the components of an Emergency Action Plan (EAP).',
    'Recognize environmental safety risks and signs of heat illness.'
  ],
  keyTerms: [
    {
      term: 'Liability Waiver (Assumption of Risk)',
      definition: 'A document where the client accepts the inherent risks associated with exercise. While crucial, it does not protect the trainer from gross negligence, and its enforceability varies by state jurisdiction.'
    },
    {
      term: 'Emergency Action Plan (EAP)',
      definition: 'A written document detailing the precise steps to take in the event of an emergency. It must be in place before the first client session and includes roles (who calls 911), AED location, and facility address.'
    },
    {
      term: 'Heat Stroke',
      definition: 'A severe medical emergency caused by overheating. Symptoms include hot, dry skin (sweating has stopped), confusion, and loss of consciousness. Call 911 immediately and begin cooling the person.'
    }
  ],
  lessons: [
    {id: 'd27_l1',
      title: 'Required Forms and Documentation',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          title: 'ACE-CPT Exam Domain Breakdown',
          content: `pie title ACE-CPT Exam Blueprint (% of Questions)
    "Client Interviews & Assessments (20%)" : 20
    "Program Design & Implementation (30%)" : 30
    "Coaching Techniques (20%)" : 20
    "Professional Conduct & Business (10%)" : 10
    "Anatomy & Physiology (20%)" : 20`
        },
        {
          type: "text",
          content: `
### Required Forms Checklist
*   **Health History Form:** Collects medical history, medications, and lifestyle data.
*   **PAR-Q or PAR-Q+:** Pre-exercise screening questionnaire to determine if medical clearance is needed.
*   **Informed Consent:** Explains risks, benefits, and the client's voluntary participation.
*   **Liability Waiver:** Client assumes the inherent risks of exercise.

### SOAP Note Example
Documentation is your legal protection. Write SOAP notes for every session.
*   **S (Subjective):** Client-reported information. *"Client reports feeling tired, slept poorly. Knee pain 3/10 during last session."*
*   **O (Objective):** Measurable data. *"Resting HR: 68 bpm. Squats: 3 sets x 10 reps @ 135 lbs."*
*   **A (Assessment):** Trainer's interpretation. *"Client demonstrated improved hip mobility during squats; no knee pain today."*
*   **P (Plan):** Next steps. *"Increase squat weight by 5 lbs next session. Add dynamic hip flexor stretches to warm-up."*
      `
        }
      ]
    },
    {id: 'd27_l2',
      title: 'Emergency Preparedness',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### Emergency Action Plan (EAP) Template
Every facility must have a rehearsed EAP.
1.  **Who calls 911?** (Usually front desk or the attending trainer).
2.  **Where is the AED?** (Must be checked regularly).
3.  **Facility Address:** (Post near phones for easy reading to dispatch).
4.  **Who performs CPR?** (Trainer stays with victim).
5.  **Who manages bystanders?** (Directs other members away, meets paramedics at the door).

**Client Example: EAP Response**
If a client collapses and is unresponsive, not breathing normally, and has no pulse—this is sudden cardiac arrest. Immediately activate the EAP (shout for someone to call 911 and get the AED) and begin CPR.
      `
        }
      ]
    },
    {id: 'd27_l3',
      title: 'Environmental and Equipment Safety',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### Heat Illness Progression Table
Exercising in hot environments is dangerous if heat cannot dissipate.

| Stage | Symptoms | First Aid / Response |
| :--- | :--- | :--- |
| **Heat Cramps** (Mild) | Muscle spasms, sweating | Rest, hydrate with electrolytes. |
| **Heat Exhaustion** (Moderate) | Heavy sweating, cool clammy skin, weakness, nausea, dizziness | Move to cool environment, elevate legs, hydrate. |
| **Heat Stroke** (Severe) | Hot dry skin, confusion, loss of consciousness, extremely high temp | **MEDICAL EMERGENCY (Call 911).** Cool immediately (ice packs, wet towels). |

### Environmental Considerations
*   **Equipment Inspection:** Check equipment *before* use. If a cable is frayed, remove it from service and tag it immediately. Do not just warn the client.
*   **Cold Weather:** Risk of hypothermia and frostbite. Dress in layers to trap warm air and allow for removal as body temp rises.
*   **Altitude:** Reduced oxygen pressure. Acclimate over several days before vigorous exercise.
      `
        }
      ]
    }
  ],
  flashcardIds: ['fc_professional_004', 'fc_professional_005', 'fc_professional_006'],
  questionIds: ['q_professional_004', 'q_professional_005', 'q_professional_006'],
  reflectionPrompt: 'If you noticed a frayed cable on a machine right as your client was about to use it, what is the exact protocol you should follow?',
  checklist: [
    'Know the components of an EAP.',
    'Understand how to write a SOAP note.',
    'Memorize the progression and symptoms of heat illness.'
  ],
  confidenceAreas: ['Documentation', 'EAP', 'Safety']
};

export default day27;
export { day27 };
