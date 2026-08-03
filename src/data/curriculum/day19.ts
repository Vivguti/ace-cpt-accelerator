import type { StudyDay } from '@/types';

const day19: StudyDay = {
  dayNumber: 19,
  title: 'Behavior Change Theory & Stages of Change',
  week: 3,
  subtitle: 'Understanding the Psychology of Habit Formation and Motivation',
  estimatedMinutes: 90,
  topics: [
    'Transtheoretical Model (TTM) / Stages of Change',
    'Self-Efficacy Theory (Bandura)',
    'Self-Determination Theory (SDT)',
    'Operant Conditioning',
    'The Habit Loop',
    'Intrinsic vs. Extrinsic Motivation'
  ],
  objectives: [
    'Identify a client\'s current stage in the Transtheoretical Model (TTM).',
    'Select appropriate coaching strategies based on a client\'s TTM stage.',
    'Differentiate between self-efficacy and self-esteem.',
    'Apply the four sources of self-efficacy to build client confidence.',
    'Utilize the habit loop to help clients build new behaviors and break old ones.',
    'Foster intrinsic motivation using Self-Determination Theory principles.'
  ],
  keyTerms: [
    {
      term: 'Transtheoretical Model (TTM)',
      definition: 'Also known as the Stages of Change model, it posits that individuals progress through specific behavioral stages when making a lifestyle change: Precontemplation, Contemplation, Preparation, Action, and Maintenance. A trainer\'s intervention must match the client\'s current stage to be effective.'
    },
    {
      term: 'Decisional Balance',
      definition: 'The cognitive process of weighing the perceived pros and cons of changing a behavior versus staying the same. In early stages (Precontemplation), cons outweigh pros. In later stages, pros outweigh cons.'
    },
    {
      term: 'Self-Efficacy',
      definition: 'Albert Bandura\'s concept referring to an individual\'s belief in their own capability to successfully perform a specific task or behavior (e.g., "I believe I can run a 5k"). It is highly specific, unlike self-esteem, which is a global sense of self-worth.'
    },
    {
      term: 'Self-Determination Theory (SDT)',
      definition: 'A psychological theory suggesting that people are intrinsically motivated to grow and change when three basic psychological needs are fulfilled: Autonomy (control over choices), Competence (feeling capable), and Relatedness (feeling connected to others).'
    },
    {
      term: 'Operant Conditioning',
      definition: 'A learning principle where behaviors are modified by their consequences. Positive and negative reinforcement increase the likelihood of a behavior, while positive and negative punishment decrease the likelihood.'
    }
  ],
  lessons: [
    {id: 'd19_l1',
      title: 'The TTM Stages of Change Matrix',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          title: 'SOAP Notes – Client Documentation',
          content: `flowchart LR
    A["📋 SOAP Note"] --> B["S — Subjective\nClient's self-reported\nfeelings, complaints, goals"]
    A --> C["O — Objective\nMeasurable data:\nHR, BP, weight, reps"]
    A --> D["A — Assessment\nTrainer's professional\nanalysis / evaluation"]
    A --> E["P — Plan\nNext session strategy\nProgram adjustments"]
    style A fill:#00d4aa,color:#000
    style B fill:#6366f1,color:#fff
    style C fill:#f59e0b,color:#000
    style D fill:#ec4899,color:#fff
    style E fill:#22c55e,color:#000`
        },
        {
          type: "text",
          content: `You cannot treat a person who isn't ready to change the same way you treat someone who is already going to the gym.

| Stage | Timeframe | Client Mindset / Quote | Trainer Strategy |
| :--- | :--- | :--- | :--- |
| **Precontemplation** | Not changing in next 6 months. | "I don't need to exercise; my health is fine." (Denial/Ignorance) | Provide educational information. Do NOT push for action. Plant seeds of doubt about their current lifestyle. |
| **Contemplation** | Changing in next 6 months. | "I know I should exercise, but I'm just so busy." (Ambivalence) | Explore their ambivalence. Use Decisional Balance (weigh pros/cons). Build self-efficacy. |
| **Preparation** | Changing in next 30 days. | "I bought new shoes and joined a gym, I just need a plan." | Help set SMART goals. Create a specific action plan. Remove logistical barriers. |
| **Action** | Changing for < 6 months. | "I've been working out 3x a week for the last month!" | Provide positive reinforcement. Teach relapse prevention strategies. Anticipate obstacles. |
| **Maintenance** | Sustained change > 6 months. | "Working out is just part of my lifestyle now." | Keep routines fresh to prevent boredom. Prepare for high-risk relapse situations (holidays, injuries). |`
        }
      ]
    },
    {id: 'd19_l2',
      title: 'Decisional Balance Explained',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `In the Contemplation stage, clients are stuck on a seesaw. The perceived "Cons" of exercising (time, sweat, money, soreness) weigh exactly the same as the "Pros" (health, energy, looking better).

**Your Job:** You cannot just add more "Pros." You must help them lighten the load of the "Cons."
*   *Client:* "I don't have an hour a day." (Con)
*   *Trainer:* "What if we started with just 15 minutes, twice a week? Would that feel more manageable?" (Lightening the Con)

By reducing the perceived barriers, the "Pros" naturally become heavier, tipping the balance toward Preparation.`
        }
      ]
    },
    {id: 'd19_l3',
      title: 'Self-Efficacy vs. Self-Esteem',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `Do not confuse these two terms on the exam!
*   **Self-Esteem:** "I am a good, worthy person." (Global trait).
*   **Self-Efficacy:** "I am confident I can complete 3 sets of 10 push-ups today." (Situation-specific belief).

A client can have incredibly high self-esteem (a successful CEO) but terribly low self-efficacy in the gym (afraid of looking foolish on the machines). Trainers build self-efficacy.`
        }
      ]
    },
    {id: 'd19_l4',
      title: 'The 4 Sources of Self-Efficacy',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `How do you build a client's belief in themselves? Bandura outlined four specific ways, ordered from most to least powerful:

1.  **Past Performance Accomplishments (The strongest):** Successfully doing the thing. *Trainer application:* Set the client up for an easy win in session 1. Don't crush them; let them leave feeling victorious.
2.  **Vicarious Experiences:** Watching someone similar to them succeed. *Trainer application:* "I have another client your age who also had knee surgery, and she is now squatting pain-free."
3.  **Verbal Persuasion:** Encouragement and feedback. *Trainer application:* "Your form on that last rep was absolutely perfect. You have the strength to do this."
4.  **Physiological/Emotional States:** How they physically feel. *Trainer application:* If they feel breathless and nauseous (negative state), self-efficacy drops. If they feel a "good burn" and energized (positive state), self-efficacy rises.`
        }
      ]
    },
    {id: 'd19_l5',
      title: 'Applying Self-Determination Theory (SDT)',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `SDT states that people thrive when three needs are met. If you provide these, intrinsic motivation flourishes.

1.  **Autonomy (Choice):** Nobody likes being dictated to. Give options. "We need to do cardio today. Would you rather use the rower or the treadmill?"
2.  **Competence (Mastery):** People like doing things they are good at. Break complex movements into simple, teachable steps so the client feels capable, not clumsy.
3.  **Relatedness (Connection):** People need to feel they belong. Build a strong trainer-client rapport. Introduce them to front desk staff or other friendly members.`
        }
      ]
    },
    {id: 'd19_l6',
      title: 'The Habit Loop',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `Behaviors are driven by neurological loops. To change a behavior, you must understand the loop.

\`\`\`text
[ CUE ]  -------->  [ ROUTINE ]  -------->  [ REWARD ]
(Trigger)           (The Behavior)          (The Payoff)
\`\`\`

**Example - Bad Habit:**
*   **Cue:** Stressful day at work.
*   **Routine:** Eat a sleeve of cookies on the couch.
*   **Reward:** Temporary sugar high and distraction.

**Trainer Strategy (Substituting the Routine):**
You cannot eliminate the Cue (stress). You must change the Routine to get a similar Reward (stress relief).
*   **Cue:** Stressful day at work.
*   **New Routine:** Go for a 20-minute brisk walk listening to a favorite podcast.
*   **Reward:** Endorphin release and mental distraction.`
        }
      ]
    },
    {id: 'd19_l7',
      title: 'Intrinsic vs. Extrinsic Motivation',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `*   **Extrinsic:** Driven by outside forces. E.g., Exercising to win a weight-loss challenge at work, or because a spouse told them to. This is fragile and rarely lasts.
*   **Intrinsic:** Driven by internal joy and identity. E.g., Exercising because it feels good, relieves stress, and they identify as a "healthy person." This is durable.

*The Goal:* Use extrinsic rewards (praise, seeing weight drop on a scale) early on to hook the client, but intentionally transition them to intrinsic motivation by highlighting how good they feel and how much energy they have.`
        }
      ]
    },
    {id: 'd19_l8',
      title: 'Client Example: Identifying the Stage of Change',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `**The Scenario:** You meet with Sarah. She says, "My doctor said my cholesterol is high and I need to move more. I hate the gym, but I guess I need to figure something out before my next checkup in 3 months. I don't really know where to start."

**Analysis:**
*   She is aware of the problem (Doctor told her).
*   She is ambivalent ("I hate the gym, but I guess I need to...").
*   She has a timeline (within 3 months, not within 30 days).
*   She hasn't taken action yet ("don't know where to start").

**Verdict:** Sarah is in the **Contemplation** stage.
**Action Plan:** Do not write her a 5-day-a-week program (that's for Action). Instead, explore what types of movement she *doesn't* hate. Discuss the pros and cons. Build her confidence that exercise doesn't have to mean "the gym."`
        }
      ]
    }
  ],
  flashcardIds: ['beh_1', 'beh_2', 'beh_3', 'beh_4', 'beh_5'],
  questionIds: ['q_day19_1', 'q_day19_2', 'q_day19_3'],
  reflectionPrompt: 'Think of a habit you successfully changed in your own life. Can you identify the Cue, the Routine, and the Reward? Did you use substitution to change it?',
  checklist: [
    'Memorize the 5 stages of the Transtheoretical Model in order.',
    'Understand the difference between self-efficacy and self-esteem.',
    'List the 3 psychological needs of Self-Determination Theory.',
    'Be able to match a client quote to their stage of change.'
  ],
  confidenceAreas: [
    'Stages of Change Identification',
    'Self-Efficacy Application',
    'The Habit Loop',
    'Motivation Types'
  ]
};

export default day19;
export { day19 };
