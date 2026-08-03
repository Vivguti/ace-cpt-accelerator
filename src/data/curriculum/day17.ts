import type { StudyDay } from '@/types';

const day17: StudyDay = {
  dayNumber: 17,
  title: 'Advanced Resistance Training — HIIT, Circuits, Plyometrics',
  week: 3,
  subtitle: 'Programming for Power, Efficiency, and Performance',
  estimatedMinutes: 120,
  topics: [
    'HIIT Protocols and Work-to-Rest Ratios',
    'Circuit Training Design',
    'Plyometrics and the Stretch-Shortening Cycle',
    'Complex Training',
    'Landing Mechanics and Safety'
  ],
  objectives: [
    'Design HIIT protocols utilizing appropriate work-to-rest ratios.',
    'Construct efficient circuit training routines based on movement patterns and muscle groups.',
    'Explain the physiology of the stretch-shortening cycle (SSC) in plyometrics.',
    'Select safe and progressive plyometric exercises based on client ability.',
    'Apply complex training principles combining strength and power.'
  ],
  keyTerms: [
    {
      term: 'High-Intensity Interval Training (HIIT)',
      definition: 'An exercise strategy alternating periods of short, intense anaerobic exercise with less intense recovery periods. It creates high metabolic demand, increasing EPOC (Excess Post-exercise Oxygen Consumption) and improving cardiovascular fitness efficiently.'
    },
    {
      term: 'Work-to-Rest Ratio',
      definition: 'The proportion of time spent actively working compared to the time spent resting or recovering during interval training. Different ratios target different energy systems (e.g., 1:1 for aerobic/anaerobic endurance, 1:3 or higher for maximal power and ATP-PC replenishment).'
    },
    {
      term: 'Stretch-Shortening Cycle (SSC)',
      definition: 'An active stretch (eccentric contraction) of a muscle followed immediately by a shortening (concentric contraction) of that same muscle. It utilizes the stored elastic energy of the muscle and the stretch reflex to produce a more forceful concentric contraction, forming the basis of plyometrics.'
    },
    {
      term: 'Amortization Phase',
      definition: 'The incredibly brief transition period between the eccentric yielding phase and the concentric explosive phase in a plyometric movement. The shorter the amortization phase, the more powerful the subsequent muscle contraction.'
    },
    {
      term: 'Complex Training',
      definition: 'An advanced training method that pairs a heavy resistance exercise (like a heavy squat) immediately with an explosive plyometric exercise targeting the same muscle groups (like a jump squat). It utilizes Post-Activation Potentiation (PAP) to recruit high-threshold motor units.'
    }
  ],
  lessons: [
    {id: 'd17_l1',
      title: 'Demystifying HIIT Protocols',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          title: 'Flexibility Training Types',
          content: `flowchart TD
    A["🧘 Flexibility Training"] --> B["Static Stretching\nHold 20–30 sec\nBest post-workout"]
    A --> C["Dynamic Stretching\nControlled movement\nBest pre-workout warm-up"]
    A --> D["PNF Stretching\nContract-Relax\nMost effective for ROM gains"]
    A --> E["Myofascial Release\nFoam rolling\nReduce trigger points"]
    B --> B1["Increases ROM\nover time"]
    C --> C1["Increases neural\npreparedness"]
    D --> D1["Reciprocal inhibition\n+ autogenic inhibition"]
    style A fill:#00d4aa,color:#000`
        },
        {
          type: "text",
          content: `HIIT is highly effective but incredibly demanding. The key to programming it safely is manipulating the Work-to-Rest Ratio based on the target energy system.

| Protocol Type | Work:Rest Ratio | Example Timing | Energy System Focus | Intensity Level |
| :--- | :--- | :--- | :--- | :--- |
| **Aerobic/Anaerobic Endurance** | 1:1 | 30s work : 30s rest | Glycolytic | Moderate/High (RPE 7-8) |
| **Power/ATP Replenishment** | 1:3 to 1:5 | 10s work : 30-50s rest | Phosphagen (ATP-PC) | Maximal (RPE 9-10) |
| **Tabata (Extreme Anaerobic)** | 2:1 | 20s work : 10s rest | Glycolytic/Phosphagen | Exhaustive (RPE 9-10) |

*Important:* HIIT is inappropriate for absolute beginners, clients with uncontrolled hypertension, or high cardiovascular risk profiles.`
        }
      ]
    },
    {id: 'd17_l2',
      title: 'Applying Work-to-Rest Ratios in the Gym',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `**The 1:1 Ratio (Cardio/Muscular Endurance)**
*   *Application:* Great for bootcamp-style classes or general fitness clients.
*   *Example:* 45 seconds of kettlebell swings followed by 45 seconds of complete rest or light walking.

**The 1:3 Ratio (True Power)**
*   *Application:* For athletes needing explosive speed. The long rest is mandatory; you cannot replenish ATP in 10 seconds. If the rest is too short, it becomes an endurance workout, not a power workout.
*   *Example:* 10-second all-out sprint on an assault bike, followed by 30-40 seconds of slow pedaling.

**The Tabata Protocol (Misunderstood Intensity)**
*   *Application:* 8 rounds of 20 seconds work, 10 seconds rest (4 minutes total).
*   *Reality Check:* True Tabata was designed for Olympic speed skaters on stationary bikes. If a client is doing "Tabata bicep curls," they are just doing a rushed hypertrophy circuit. Tabata requires full-body, massive energy output (sprinting, rowing, thrusters).`
        }
      ]
    },
    {id: 'd17_l3',
      title: 'Circuit Training Design Guide',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `Circuits are the ultimate time-saver, blending resistance and cardiovascular demands. The secret to a good circuit is *strategic exercise selection* so local muscle fatigue doesn't halt the cardiovascular effort.

**Design Strategy 1: Alternating Upper/Lower**
*   While the upper body works, the lower body rests, keeping the heart rate elevated without localized failure.
*   *Sample:* 1. Goblet Squat (Lower) -> 2. Push-ups (Upper) -> 3. Walking Lunges (Lower) -> 4. Dumbbell Rows (Upper).

**Design Strategy 2: Push/Pull Split**
*   *Sample:* 1. Overhead Press (Push) -> 2. Pull-ups (Pull) -> 3. Tricep Dips (Push) -> 4. Bicep Curls (Pull).

**Design Strategy 3: Peripheral Heart Action (PHA) System**
*   Alternating upper and lower body exercises specifically to force blood to travel rapidly from the extremities to the heart and back, creating intense cardiovascular demand with minimal lactic acid buildup in one spot.`
        }
      ]
    },
    {id: 'd17_l4',
      title: 'Plyometrics: The Loaded Spring Analogy',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `Plyometrics are essentially jump training, but the physiology is specific: The Stretch-Shortening Cycle (SSC).

**The Analogy: The Loaded Spring**
Imagine holding a coil spring. 
1. **Eccentric Phase:** You push down on the spring, compressing it. The spring is storing elastic energy. (In the body, this is dropping into a squat before a jump).
2. **Amortization Phase:** The split-second you hold the compressed spring before letting go. If you hold it too long, energy dissipates as heat. (In the body, this must be milliseconds; otherwise, the stretch reflex is lost).
3. **Concentric Phase:** You let go, and the spring violently explodes upward, releasing the stored energy. (In the body, this is the actual jump).

To train plyometrics effectively, you must train the nervous system to minimize the amortization phase.`
        }
      ]
    },
    {id: 'd17_l5',
      title: 'The Plyometric Progression Continuum',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `Clients must earn the right to do advanced plyometrics. A general prerequisite is the ability to squat 1.5x body weight or perform 5 squats with 60% of body weight in 5 seconds.

| Intensity | Exercise Characteristic | Examples |
| :--- | :--- | :--- |
| **Low** | Jumps in place, single-linear movements. Low impact force. | Jumping jacks, jump rope, low box step-ups, squat jumps (low height). |
| **Medium** | Multiple linear jumps, lateral bounds. Moderate impact. | Broad jumps, lateral cone hops, hurdle jumps, bounding. |
| **High** | Eccentric overloading, rapid changes of direction. | Depth jumps (stepping off a box and immediately jumping up), single-leg high hops. |

*Note: High-intensity plyometrics should be limited to athletes and require extensive recovery (48-72 hours).*`
        }
      ]
    },
    {id: 'd17_l6',
      title: 'Landing Mechanics Safety Checklist',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `Before teaching a client how to jump, you must teach them how to land. Poor landing mechanics lead to ACL tears and joint degradation.

**The "Quiet" Landing Checklist:**
*   **Foot Contact:** Land mid-foot to toe, rolling back to the heel to absorb force. Never land flat-footed or on stiff heels.
*   **Knee Alignment:** Knees must track over the second/third toes. Watch for *valgus collapse* (knees caving inward) — if this happens, regress the exercise immediately.
*   **Hip-Knee-Ankle Flexion:** The body must absorb impact by bending at all three joints simultaneously, dropping the hips back as if sitting in a chair.
*   **Torso:** Keep the chest up and core braced.`
        }
      ]
    },
    {id: 'd17_l7',
      title: 'Complex Training: Strength + Power',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `Complex training leverages Post-Activation Potentiation (PAP). By lifting a heavy, near-maximal load, you excite the central nervous system and recruit high-threshold motor units. If you immediately follow that with an unloaded, explosive movement, the nervous system is "tricked" into firing with maximal intensity for the explosive movement.

**Rules for Complex Training:**
1.  Exercises must be biomechanically similar.
2.  Rest between the heavy lift and explosive lift is minimal (0-30 seconds).

**Examples:**
*   **Lower Body:** Heavy Barbell Squat (3-5 reps @ 85% 1RM) -> immediately into 5 explosive Jump Squats (bodyweight).
*   **Upper Body:** Heavy Bench Press (3-5 reps @ 85% 1RM) -> immediately into 5 Plyometric Clapping Push-ups.`
        }
      ]
    },
    {id: 'd17_l8',
      title: 'Client Example: 30-Year-Old Athlete vs. 50-Year-Old Adult',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `**Scenario:** Designing a power-focused session.

**Client A: 30-Year-Old Fit Amateur Athlete (Phase 4)**
*   **Goal:** Increase vertical jump and sprint speed.
*   **Protocol:** Complex Training and High-Intensity Plyos.
*   **Routine:** Depth jumps off an 18-inch box (3 sets of 5). Heavy squats supersetted with box jumps. 1:4 Work-to-Rest ratio sprints (10s sprint, 40s rest).

**Client B: 50-Year-Old Moderately Fit Adult (Phase 2/3)**
*   **Goal:** Maintain bone density, functional speed, and cardiovascular health.
*   **Protocol:** Low-intensity plyos and Moderate HIIT.
*   **Routine:** Fast-paced walking lunges. Low box step-ups (focusing on speed up, controlled down). 1:1 Work-to-Rest ratio on the rowing machine (30s moderate/hard, 30s easy). *We avoid depth jumps due to joint impact risks.*`
        }
      ]
    }
  ],
  flashcardIds: ['adv_rt_1', 'adv_rt_2', 'adv_rt_3', 'adv_rt_4'],
  questionIds: ['q_day17_1', 'q_day17_2', 'q_day17_3'],
  reflectionPrompt: 'Analyze a "bootcamp" style workout you have seen or participated in. Was it true interval training with adequate rest, or was it just high-volume endurance training masquerading as HIIT?',
  checklist: [
    'Understand the purpose of different Work-to-Rest ratios.',
    'Memorize the phases of the Stretch-Shortening Cycle.',
    'Review the safety checklist for landing mechanics.',
    'Be able to design a basic, non-competing circuit.'
  ],
  confidenceAreas: [
    'HIIT Protocols',
    'Plyometric Mechanics (SSC)',
    'Circuit Design',
    'Complex Training'
  ]
};

export default day17;
export { day17 };
