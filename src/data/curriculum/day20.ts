import type { StudyDay } from '@/types';

const day20: StudyDay = {
  dayNumber: 20,
  title: 'Motivational Interviewing, SMART Goals & Communication',
  week: 3,
  subtitle: 'Mastering the Art of Client-Centered Coaching',
  estimatedMinutes: 90,
  topics: [
    'Motivational Interviewing (MI) Principles',
    'The OARS Communication Skills',
    'Change Talk vs. Sustain Talk',
    'The Readiness Ruler',
    'SMART Goal Setting',
    'Active Listening and Feedback'
  ],
  objectives: [
    'Apply the OARS skills (Open questions, Affirmations, Reflections, Summaries) in client interactions.',
    'Differentiate between change talk and sustain talk.',
    'Utilize the readiness ruler to gauge and increase client commitment.',
    'Transform vague client desires into structured SMART goals.',
    'Demonstrate active listening and recognize barriers to effective communication.'
  ],
  keyTerms: [
    {
      term: 'Motivational Interviewing (MI)',
      definition: 'A collaborative, person-centered form of guiding to elicit and strengthen a client\'s own motivation for change. It operates on the premise that clients are the experts on themselves, and the trainer\'s role is to help them discover their own reasons to change, rather than lecturing them.'
    },
    {
      term: 'OARS',
      definition: 'The core interactive skills of Motivational Interviewing: Open-ended questions, Affirmations, Reflections, and Summaries. These skills build empathy, encourage the client to talk, and direct the conversation toward change.'
    },
    {
      term: 'Change Talk',
      definition: 'Any client speech that favors movement toward a behavior change. It includes DARN (Desire, Ability, Reason, Need) and CATS (Commitment, Activation, Taking steps). Trainers should actively listen for and amplify change talk.'
    },
    {
      term: 'Sustain Talk',
      definition: 'Client speech that favors staying the same and resisting change (e.g., "I just don\'t have the energy to cook after work"). Trainers should roll with this resistance rather than arguing against it.'
    },
    {
      term: 'SMART Goals',
      definition: 'A framework for setting effective goals. The acronym stands for Specific, Measurable, Achievable, Relevant, and Time-bound. SMART goals transform vague intentions into concrete action plans.'
    }
  ],
  lessons: [
    {id: 'd20_l1',
      title: 'OARS: The Core Skills of MI',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          title: 'Special Populations Decision Tree',
          content: `flowchart TD
    A["Special Population Client?"] --> B["Older Adult 65+"]
    A --> C["Prenatal / Postnatal"]
    A --> D["Youth Under 18"]
    A --> E["Obesity BMI≥30"]
    A --> F["Chronic Disease"]
    B --> B1["↑ Balance, flexibility\nFunctional strength\nFall prevention priority"]
    C --> C1["Avoid supine post 1st tri\nHR guideline: comfortable\nPelvic floor focus"]
    D --> D1["FMS fundamentals\nSkill + play based\nAvoid heavy axial load"]
    E --> E1["Low-impact start\nHR monitoring\nJoint-friendly exercises"]
    F --> F1["Physician clearance\nModified intensity\nSymptom monitoring"]
    style A fill:#00d4aa,color:#000`
        },
        {
          type: "text",
          content: `To get clients to change, you must get them talking. The OARS framework is how you do it.

**O - Open-ended Questions**
Cannot be answered with yes/no. They invite elaboration.
*   *Trainer:* "What are your biggest challenges with eating healthy at work?" (Instead of: "Do you eat junk food at work?")

**A - Affirmations**
Acknowledging strengths and efforts. It is NOT empty praise.
*   *Trainer:* "You showed incredible dedication by coming in today even though you had a terrible night of sleep."

**R - Reflections**
Mirroring what the client said to show you are listening and to encourage deeper thought.
*   *Client:* "I just feel so weak when I try to lift."
*   *Trainer (Simple Reflection):* "You're feeling discouraged about your strength."
*   *Trainer (Complex Reflection):* "It's frustrating because you want to feel capable, but your body isn't cooperating yet."

**S - Summaries**
Tying together multiple thoughts to transition the conversation.
*   *Trainer:* "So, if I'm hearing you correctly, you want to lose weight to keep up with your kids, but your unpredictable work schedule is the biggest roadblock. Is that accurate?"`
        }
      ]
    },
    {id: 'd20_l2',
      title: 'Change Talk vs. Sustain Talk',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `Listen closely to your client's vocabulary. You want to evoke and amplify Change Talk, while "rolling with" Sustain Talk.

| Speech Type | Definition | Client Example | Trainer Response |
| :--- | :--- | :--- | :--- |
| **Change Talk (Desire)** | Wanting to change | "I really want to fit into those old jeans." | Reflect & Amplify: "Feeling confident in your clothes is highly important to you." |
| **Change Talk (Ability)** | Belief they can | "I could probably manage walking for 20 minutes." | Affirm: "You already have a clear idea of what is achievable." |
| **Change Talk (Reason)** | Specific logic | "I need to drop my blood pressure." | Reflect: "Health is a major priority right now." |
| **Sustain Talk** | Defending the status quo | "I'm just too tired to work out after 5 PM." | Roll with it (Don't argue!): "Evenings are incredibly draining for you right now." (Often, acknowledging it makes them argue *for* change). |`
        }
      ]
    },
    {id: 'd20_l3',
      title: 'The Readiness Ruler Technique',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `The Readiness Ruler is a brilliant psychological tool to evoke Change Talk from an ambivalent client.

**The Dialogue:**
*   *Trainer:* "On a scale of 0 to 10, with 10 being 'absolutely ready' and 0 being 'not ready at all,' how ready are you to start tracking your food?"
*   *Client:* "I'd say a 4."

*(The trap is asking why they aren't a 10. That forces them to defend their excuses. Instead, do this:)*

*   *Trainer:* "A 4 is great! **Why didn't you pick a lower number, like a 2?**"
*   *Client:* "Well, because I know I need to change, and I did track my food once before and it worked, I just need to get back to it."

*Boom.* By asking why they didn't pick a lower number, you forced the client to articulate their own Change Talk and argue in favor of the behavior.`
        }
      ]
    },
    {id: 'd20_l4',
      title: 'SMART Goal Writing Workshop',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `Clients bring you vague wishes. You must forge them into SMART goals.

**Vague Client Goal:** "I want to get toned for summer."

**The Transformation Process:**
1.  **Specific:** What does "toned" mean? Let's define it as dropping body fat and increasing muscle definition in the arms and core.
2.  **Measurable:** How will we track it? We will aim for a 3% decrease in body fat via skinfold calipers.
3.  **Achievable:** Is 3% realistic for their current level? Yes.
4.  **Relevant:** Does this matter to them? Yes, they have a beach vacation planned.
5.  **Time-bound:** When is the deadline? In exactly 12 weeks.

**The Final SMART Goal:**
"I will decrease my body fat percentage by 3% over the next 12 weeks by attending 3 strength training sessions per week and tracking my protein intake daily, in preparation for my July vacation."`
        }
      ]
    },
    {id: 'd20_l5',
      title: 'Good vs. Bad Goals Comparison',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `| Bad (Vague) Goal | Why it Fails | The SMART Alternative |
| :--- | :--- | :--- |
| "I want to run faster." | No metric, no deadline. | "I will decrease my 5K time by 90 seconds before the local charity race on October 1st by doing interval training twice a week." |
| "I will lose 20 pounds this month." | Not Achievable (unsafe rate of loss). | "I will lose 4 to 8 pounds this month by maintaining a 500-calorie daily deficit and walking 10,000 steps a day." |
| "I will never eat sugar again." | Not Achievable/Realistic. Sets up for failure. | "I will limit dessert to one sensible portion on Saturday nights for the next 4 weeks." |`
        }
      ]
    },
    {id: 'd20_l6',
      title: 'The Communication Pyramid',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `Albert Mehrabian's 7-38-55 rule highlights the importance of nonverbal communication when speaking about emotions or feelings.

*   **7% Spoken Words:** The literal meaning of what you say.
*   **38% Voice/Tone:** Pitch, speed, volume, and inflection.
*   **55% Body Language:** Posture, eye contact, facial expressions, open vs. closed arms.

**Trainer Application:** If a client says, "Yeah, I feel great today," but they are slouched over, avoiding eye contact, and speaking in a monotone whisper, their body language (55%) is overriding their words (7%). An observant trainer trusts the body language and investigates further.`
        }
      ]
    },
    {id: 'd20_l7',
      title: 'Client Example: Handling a Missed Session with MI',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `**Scenario:** Your client, John, has no-showed two sessions in a row. He finally comes in.

**Bad Approach (Combative/Guilting):**
"John, you missed two sessions. You said you wanted to lose weight, but you aren't showing up. We need to get serious." *(Result: John gets defensive, feels guilty, might quit).*

**Good Approach (Motivational Interviewing - OARS):**
*Trainer (Open Question):* "Hey John, good to see you. How has your week been going?"
*John:* "Terrible. Work is insane, I'm stressed, I just couldn't make it."
*Trainer (Reflection):* "You've been incredibly overwhelmed with work stress lately."
*John:* "Yeah, by 5 PM I just crash. But I know I need to be here. I feel better when I work out." (Change Talk!)
*Trainer (Affirmation):* "It takes a lot of self-awareness to recognize that exercise is the stress relief you need, even when you're tired. Let's figure out a strategy to make getting here easier."`
        }
      ]
    }
  ],
  flashcardIds: ['mi_1', 'mi_2', 'mi_3', 'mi_4', 'mi_5'],
  questionIds: ['q_day20_1', 'q_day20_2', 'q_day20_3'],
  reflectionPrompt: 'Evaluate a recent conversation you had where someone was seeking advice. Did you immediately tell them what to do (the righting reflex), or did you use open-ended questions to help them solve it themselves?',
  checklist: [
    'Memorize the OARS acronym and provide an example for each.',
    'Understand how to use the Readiness Ruler effectively.',
    'Be able to rewrite a vague goal into a SMART goal.',
    'Differentiate between Change Talk and Sustain Talk.'
  ],
  confidenceAreas: [
    'OARS Application',
    'Motivational Interviewing',
    'SMART Goal Parameters',
    'Nonverbal Communication'
  ]
};

export default day20;
export { day20 };
