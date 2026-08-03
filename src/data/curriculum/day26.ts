import type { StudyDay } from '@/types';

const day26: StudyDay = {
  dayNumber: 26,
  title: 'Professional Boundaries & Legal Responsibilities',
  week: 4,
  subtitle: 'Protecting your clients and your career',
  estimatedMinutes: 120,
  topics: ['Scope of Practice', 'Code of Ethics', 'Negligence & Liability', 'Professional Boundaries'],
  objectives: [
    'Clearly define the ACE-CPT Scope of Practice.',
    'Understand the four elements of negligence.',
    'Identify professional boundary violations.'
  ],
  keyTerms: [
    {
      term: 'Scope of Practice',
      definition: 'The legal range of services that professionals in a given field can provide, the settings in which those services can be provided, and the guidelines or parameters that must be followed.'
    },
    {
      term: 'Negligence',
      definition: 'Failure to act as a reasonable and prudent person would act under a similar circumstance.'
    },
    {
      term: 'Omission',
      definition: 'Failing to do something that should have been done (e.g., failing to spot a client).'
    },
    {
      term: 'Commission',
      definition: 'Doing something that should not have been done (e.g., prescribing a strict meal plan).'
    }
  ],
  lessons: [
    {
      id: 'd26_l1',
      title: 'The ACE Code of Ethics',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### The ACE Code of Ethics
As an ACE Certified Professional, you are bound by a strict Code of Ethics. This code exists to protect the public and maintain the integrity of the profession.
Key pillars include:
1.  **Equal and fair treatment:** Provide safe and effective instruction to all individuals without discrimination.
2.  **Honest representation:** Do not fake credentials or promise impossible results.
3.  **Maintain confidentiality:** Protect client privacy (HIPAA awareness).
4.  **Practice within scope:** Know what you can and cannot do.
5.  **Professional conduct:** Maintain boundaries, no romantic relationships with clients.

Continuing Education: ACE requires 20 Continuing Education Credits (CECs) every 2 years, plus current CPR/AED certification, to maintain the credential.
      `
        }
      ]
    },
    {
      id: 'd26_l2',
      title: 'Scope of Practice',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          content: `flowchart TD
    A["📚 Key Concept"] --> B["Core Principle"]
    B --> C["Application"]
    C --> D["Outcome"]
    style A fill:#00d4aa,color:#000`
        },
        {
          type: "text",
          content: `
### Scope of Practice Boundary Table

| Topic | In Scope (CPT CAN DO) | Out of Scope (CPT CANNOT DO) | Who to Refer To |
| :--- | :--- | :--- | :--- |
| **Nutrition** | General guidelines, macro info | Specific meal plans, treat disorders | Registered Dietitian (RD) |
| **Injury** | Post-rehab fitness (cleared by MD) | Diagnose injury, physical therapy | Physical Therapist / MD |
| **Mental Health**| Motivate, use behavior change tech | Treat depression, eating disorders | Mental Health Professional |
| **Supplements** | General education | Prescribe, sell as treatment | MD / RD |

**Client Example: Diet Prescription**
If a client asks you to prescribe a specific diet, the appropriate response is: "As a personal trainer, I can help you understand general nutrition guidelines and how they fuel your workouts, but prescribing a specific meal plan is outside my scope of practice. I can refer you to a great Registered Dietitian."
      `
        }
      ]
    },
    {
      id: 'd26_l3',
      title: 'Negligence and Liability',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### Negligence Four Elements Table
To prove a trainer is guilty of negligence (malpractice), ALL FOUR elements must be present:

| Element | Description | Example |
| :--- | :--- | :--- |
| **1. Duty** | Trainer owed a duty of care to client. | A contract or relationship is established. |
| **2. Breach**| Trainer failed to meet standard of care. | Trainer pushed a client through severe joint pain. |
| **3. Causation**| The breach directly caused the harm. | The inappropriate exercise tore the client's rotator cuff. |
| **4. Harm** | Client suffered actual damages. | Medical bills, lost wages, physical injury. |

**Professional Liability Insurance:**
Even if your gym provides coverage, you should carry your own professional liability insurance policy to cover claims of negligence and protect your personal assets.
      `
        }
      ]
    },
    {
      id: 'd26_l4',
      title: 'Professional Boundaries and Documentation',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### Professional Boundaries Scenarios
*   **Appropriate:** Spotting a client safely with clear communication beforehand; asking permission before using tactile cueing.
*   **Inappropriate:** Romantic relationships with clients; sharing confidential health information with other gym members.

**Documentation as Legal Protection:**
If it isn't documented, it didn't happen. Keeping detailed session notes (SOAP notes), informed consents, and waivers provides legal protection by demonstrating you acted professionally and met the standard of care.
      `
        }
      ]
    }
  ],
  flashcardIds: ['fc_professional_001', 'fc_professional_002', 'fc_professional_003'],
  questionIds: ['q_professional_001', 'q_professional_002', 'q_professional_003'],
  reflectionPrompt: 'Why is it so important to maintain strict professional boundaries with clients, even if you become friends over time?',
  checklist: [
    'Memorize the four elements of negligence (Duty, Breach, Causation, Harm).',
    'Understand when and to whom you must refer a client.',
    'Know the continuing education requirements (20 CECs / 2 years).'
  ],
  confidenceAreas: ['Scope of Practice', 'Code of Ethics', 'Negligence']
};

export default day26;
export { day26 };
