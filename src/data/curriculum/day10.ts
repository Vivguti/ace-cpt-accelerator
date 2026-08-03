import type { StudyDay } from '@/types';

const day10: StudyDay = {
  dayNumber: 10,
  title: 'Flexibility, Mobility, Balance & Motor Learning',
  week: 2,
  subtitle: 'Optimizing Movement Quality and Neurological Skill',
  estimatedMinutes: 120,
  topics: [
    'Flexibility vs. mobility distinctions',
    'Static, dynamic, and ballistic stretching',
    'PNF stretching and autogenic inhibition',
    'Viscoelasticity and connective tissue properties',
    'Balance systems (Vestibular, Visual, Somatosensory)',
    'Proprioceptive training progressions',
    'Fitts and Posner model of motor learning',
    'Feedback types (KR vs. KP)',
    'Variable vs. constant practice'
  ],
  objectives: [
    'Distinguish between flexibility and mobility and how to test for each.',
    'Evaluate the appropriate timing and application of different stretching modalities.',
    'Understand the triad of sensory inputs required for human balance.',
    'Identify a client’s stage of motor learning and apply appropriate coaching feedback and practice variability.'
  ],
  keyTerms: [
    {
      term: 'Mobility',
      definition: 'The active, usable range of motion a joint possesses during dynamic movement. Unlike flexibility, which only requires passive tissue extensibility, mobility requires a combination of flexibility, neuromuscular control, strength, and stability to actively move a joint through its full anatomical range.'
    },
    {
      term: 'Viscoelasticity',
      definition: 'The property of connective tissues (like fascia, tendons, and ligaments) that allows them to exhibit both viscous (plastic-like, permanently deforming) and elastic (rubber band-like, returning to original length) behaviors when stretched. Viscoelasticity is highly temperature-dependent, meaning warm tissues stretch more safely and effectively than cold tissues.'
    },
    {
      term: 'Proprioceptive Neuromuscular Facilitation (PNF)',
      definition: 'An advanced stretching technique that exploits the body\'s neurological reflexes (specifically autogenic inhibition via the Golgi tendon organ) to achieve greater ranges of motion. The most common PNF technique is the contract-relax method, where an isometric contraction of the target muscle is followed by a passive stretch.'
    },
    {
      term: 'Knowledge of Performance (KP)',
      definition: 'A type of augmented feedback provided by a coach that focuses on the quality or mechanics of the movement itself, rather than the final outcome. For example, "Your knees are caving inward during the squat." This is contrasted with Knowledge of Results (KR), which focuses solely on the outcome, such as "You successfully completed 10 reps."'
    }
  ],
  lessons: [
    {
      id: 'd10_l1',
      title: '1. Flexibility vs. Mobility',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          title: 'Overload & Progression Principles',
          content: `flowchart LR
    A["SAID Principle\n(Specific Adaptation\nto Imposed Demand)"] --> B["Body adapts\nto training stress"]
    B --> C["Performance Plateau"]
    C --> D["Apply Progressive Overload"]
    D --> E{Method?}
    E --> E1["↑ Load / Weight"]
    E --> E2["↑ Reps / Sets"]
    E --> E3["↓ Rest Periods"]
    E --> E4["↑ Frequency"]
    E --> E5["↑ Range of Motion"]
    E1 & E2 & E3 & E4 & E5 --> F["New Adaptation & Growth"]
    F --> C
    style A fill:#00d4aa,color:#000
    style F fill:#22c55e,color:#000`
        },
        {
          type: "text",
          content: `### 1. Flexibility vs. Mobility

These terms are often used interchangeably, but they represent entirely different concepts in fitness.

**Flexibility** is the passive capacity of a tissue to elongate. It is simply "how far can a muscle stretch?"
**Mobility** is the active, usable range of motion of a joint. It requires flexibility, but it also demands strength and motor control.

\`\`\`
FLEXIBILITY (Passive) -------------> MOBILITY (Active)
Can touch toes while sitting         Can perform a deep overhead squat
Requires tissue length               Requires tissue length + motor control + stability
Assessed via passive ROM tests       Assessed via movement screens
\`\`\`
*Example:* A client might be flexible enough to passively lift their arm straight up when lying on a table, but if they lack the upper back strength and motor control to do it while standing with a dumbbell, they lack true mobility.

### 2. Types of Stretching

There is a time and place for different stretching modalities.

| Technique | Method | Best Timing | Mechanism | Pros/Cons |
| :--- | :--- | :--- | :--- | :--- |
| **Static** | Holding a stretch for 15-60 seconds | Post-workout or standalone | Mechanical lengthening | Pro: Safe, effective. Con: May decrease acute power if done pre-workout. |
| **Dynamic** | Moving joints through active ROM | Pre-workout (Warm-up) | Neuromuscular activation, increased temp | Pro: Prepares nervous system. Con: Requires baseline coordination. |
| **Ballistic** | Bouncing into a stretch | Rarely recommended | Forceful momentum | Pro: Sport specific. Con: High risk of triggering stretch reflex and tearing muscle. |
| **PNF** | Contract-relax cycling | With a trainer, post-workout | Autogenic inhibition (GTO) | Pro: Rapid ROM gains. Con: Requires a partner/expertise. |

### 3. PNF Technique in Detail

Proprioceptive Neuromuscular Facilitation (PNF) uses the nervous system to hack flexibility. The most common protocol is the **Contract-Relax** method:

1. **Passive Stretch (10 sec):** The trainer gently stretches the client's hamstring to the point of mild discomfort.
2. **Isometric Contraction (6-10 sec):** The client pushes their leg *against* the trainer's resistance (contracting the hamstring), but no movement occurs. 
3. **The Neurological Hack:** This intense tension activates the **Golgi Tendon Organ (GTO)** in the hamstring tendon. The GTO panics and says, "Too much tension! We might tear! Relax the muscle!" (Autogenic Inhibition).
4. **Deeper Stretch (30 sec):** The client relaxes, and the trainer immediately pushes the leg further. Because the GTO has inhibited the muscle, it yields to a significantly deeper stretch.

\`\`\`
[Stretch] --> [Contract 10s] --> [GTO Activates] --> [Muscle Inhibited] --> [Deeper Stretch]
\`\`\`

### 4. Connective Tissue Physiology

Why do we warm up? **Viscoelasticity**.
Connective tissue has two properties:
- **Elasticity:** Like a rubber band. You stretch it, it snaps back.
- **Plasticity:** Like silly putty. You stretch it, it stays deformed.

When tissues are cold, they are stiff and rigid. When body temperature rises, the tissues become more viscous and pliable, allowing for safe, plastic deformation (permanent improvements in tissue length). 
Collagen fibers also dictate flexibility:
- **Type I Collagen:** Thick, strong, inelastic (tendons/ligaments).
- **Type III Collagen:** Thinner, more pliable (skin/fascia).

### 5. The Balance Triad

Human balance relies on a continuous flow of information from three sensory systems:
1. **Vestibular System:** Inner ear structures that detect head position and acceleration.
2. **Visual System:** The eyes providing spatial orientation relative to the environment.
3. **Somatosensory System:** Proprioceptors in joints and feet detecting pressure and position.

If you remove one system (e.g., closing your eyes), the other two must work overtime. As clients age, all three systems degrade, which is why balance training is critical for older adults.

### 6. Proprioceptive Training Progression

When challenging a client's balance or neuromuscular control, follow a systematic progression. Never jump straight to a BOSU ball single-leg squat.

\`\`\`
STABLE -----> UNSTABLE (Floor -> Airex Pad -> BOSU)
BILATERAL --> UNILATERAL (Two feet -> Split stance -> One foot)
STATIC -----> DYNAMIC (Holding a pose -> Moving through a pose)
EYES OPEN --> EYES CLOSED
\`\`\`

### 7. Motor Learning Stages (Fitts and Posner)

Learning a new movement (like a deadlift) happens in three distinct neurological stages:

1. **Cognitive Stage:** The client is thinking intensely about what to do. Movements are jerky, and they make many errors. They rely heavily on your verbal cues and visual demonstrations.
2. **Associative Stage:** The client understands the movement and is now refining it. They make fewer errors and can begin to self-correct. They don't need you to talk through every single rep.
3. **Autonomous Stage:** The movement is automatic. They can deadlift perfectly while having a conversation about their weekend. The skill is deeply ingrained.

### 8. Augmented Feedback Types

As a trainer, your words matter. Augmented feedback is information you provide the client.
- **Knowledge of Results (KR):** "You shaved 10 seconds off your mile time!" or "You missed the lift." (Outcome-focused).
- **Knowledge of Performance (KP):** "Your back rounded on the way up." or "Great job keeping your chest tall." (Process-focused).

*Pro-tip:* Beginners in the cognitive stage need constant, immediate KP feedback. Advanced clients need delayed feedback to allow them to self-correct.

### 9. Practice Variability

- **Blocked Practice:** Doing the same skill repeatedly (e.g., 5 sets of squats). Excellent for early cognitive learning.
- **Random Practice:** Mixing up skills randomly (e.g., squat, then row, then lunge, then press). While performance looks worse during the session, random practice vastly improves the **transfer of training** to real-world scenarios.

### 10. Client Example: The Squat Progression

**Client Profile:** John, a beginner with zero athletic background, trying to learn the barbell squat.

**Your Approach:** 
- **Cognitive Stage (Weeks 1-2):** You use blocked practice (just goblet squats). You provide constant Knowledge of Performance feedback ("Chest up, John!").
- **Associative Stage (Weeks 3-6):** John\'s form is smoothing out. You switch to a barbell. You let him do 3 reps before offering feedback, allowing him to feel his own errors. 
- **Autonomous Stage (Months later):** John steps under the bar and squats flawlessly without thinking. You now introduce random practice, mixing squats into complex circuits to challenge his automaticity.`
        }
      ]
    }
  ],
  flashcardIds: ['fc_science_009', 'fc_science_010', 'fc_science_011', 'fc_science_012'],
  questionIds: ['q_science_009', 'q_science_010', 'q_science_011', 'q_science_012'],
  reflectionPrompt: 'Think of an exercise you are highly proficient at (Autonomous stage). How would your coaching approach differ if you were teaching it to a client in the Cognitive stage versus the Associative stage?',
  checklist: [
    'Can articulate the difference between flexibility and mobility.',
    'Understand the physiology behind PNF stretching (GTO autogenic inhibition).',
    'Memorized the three systems of the balance triad.',
    'Can identify a client in the Cognitive vs. Associative stage of motor learning.'
  ],
  confidenceAreas: [
    'Stretching Physiology',
    'Balance and Proprioception',
    'Motor Learning Stages'
  ]
};
export default day10;
export { day10 };
