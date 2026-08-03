import type { StudyDay } from '@/types';

const day09: StudyDay = {
  dayNumber: 9,
  title: 'Muscle Physiology & Neuromuscular System',
  week: 2,
  subtitle: 'Understanding the Machinery of Human Movement',
  estimatedMinutes: 120,
  topics: [
    'Muscle fiber types (Type I, Type IIa, Type IIx)',
    'Fiber type distribution and genetics',
    'Sliding filament theory',
    'The motor unit and Henneman’s size principle',
    'Summation and tetanus',
    'Proprioceptors (Muscle spindles vs. Golgi tendon organs)',
    'Stretch reflex and autogenic inhibition',
    'Etiology of DOMS (Delayed Onset Muscle Soreness)',
    'Mechanisms of hypertrophy'
  ],
  objectives: [
    'Differentiate between Type I, Type IIa, and Type IIx muscle fibers and their training adaptations.',
    'Explain the sliding filament theory of muscle contraction step-by-step.',
    'Understand how the neuromuscular system regulates force production via motor units and the size principle.',
    'Compare and contrast the functions of muscle spindles and Golgi tendon organs in proprioception and flexibility.',
    'Identify the true causes of DOMS and the three primary mechanisms of muscle hypertrophy.'
  ],
  keyTerms: [
    {
      term: 'Sliding Filament Theory',
      definition: 'The universally accepted model describing how muscles contract. It states that actin and myosin filaments within the sarcomere slide past one another to shorten the muscle fiber. This process is driven by ATP hydrolysis and regulated by calcium ions, which bind to troponin, exposing binding sites on the actin filament so myosin heads can attach and perform a "power stroke."'
    },
    {
      term: 'Motor Unit',
      definition: 'The fundamental functional unit of neuromuscular contraction. A single motor unit consists of one alpha motor neuron located in the spinal cord and all of the individual skeletal muscle fibers it innervates. When a motor neuron fires, all the muscle fibers it controls contract completely (the all-or-none principle). Motor units range in size from just a few fibers (for fine motor control) to thousands of fibers (for gross, powerful movements).'
    },
    {
      term: 'Henneman\'s Size Principle',
      definition: 'A neurological law stating that motor units are recruited in a systematic order based on their size and activation threshold. Smaller, fatigue-resistant, slow-twitch motor units are recruited first for low-force tasks. As the demand for force production increases, larger, fast-twitch motor units with higher activation thresholds are sequentially recruited to meet the demand.'
    },
    {
      term: 'Delayed Onset Muscle Soreness (DOMS)',
      definition: 'The muscular pain and stiffness experienced 24 to 72 hours after unaccustomed or strenuous exercise. DOMS is primarily caused by microtears in the muscle fibers and the subsequent inflammatory repair response, heavily associated with the eccentric (lengthening) phase of muscle contraction. It is completely unrelated to the accumulation of lactic acid, which clears from the muscle shortly after exercise.'
    }
  ],
  lessons: [
    {
      id: 'd9_l1',
      title: '1. Muscle Fiber Types',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          title: 'Energy System Continuum',
          content: `flowchart TD
    A["⚡ Exercise Intensity"] --> B{How long?}
    B -->|"0–10 sec"| C["ATP-PCr\nPhosphagen System\nSprints, Jumps, 1RM lifts"]
    B -->|"10 sec – 2 min"| D["Glycolytic System\nFast glycolysis\n200–800m run, Heavy sets"]
    B -->|"> 2 min"| E["Oxidative System\nAerobic / Fat + Carb\nDistance running, cycling"]
    C --> F["Replenishes in 3–5 min rest"]
    D --> G["Lactate cleared 30–60 min"]
    E --> H["Sustained, limited by glycogen"]
    style C fill:#ef4444,color:#fff
    style D fill:#f59e0b,color:#000
    style E fill:#22c55e,color:#000`
        },
        {
          type: "text",
          content: `### 1. Muscle Fiber Types

Human skeletal muscle is not a monolithic tissue; it is composed of different fiber types that dictate performance capabilities.

| Characteristic | Type I (Slow-Twitch) | Type IIa (Fast-Oxidative-Glycolytic) | Type IIx (Fast-Glycolytic) |
| :--- | :--- | :--- | :--- |
| **Speed of Contraction** | Slow | Fast | Very Fast |
| **Endurance/Fatigue** | Highly Fatigue-Resistant | Moderate Endurance | Fatigues Quickly |
| **Force/Strength Output** | Low | Moderate to High | Very High |
| **Color (Vascularity)** | Red (High myoglobin/capillaries) | Pink/Red (Moderate) | White (Low myoglobin/capillaries) |
| **Oxidative Capacity** | High (Lots of mitochondria) | Moderate | Low |
| **Sport Examples** | Marathon running, posture | 800m run, swimming | Olympic lifting, 100m sprint |

### 2. Fiber Type Distribution

Your muscle fiber type distribution is largely dictated by genetics. An elite marathoner may have 80% Type I fibers, while an elite sprinter might have 75% Type II fibers. 
Can training change fiber types? Yes, but mostly within the Type II continuum. Heavy resistance training can cause Type IIx fibers to take on more Type IIa characteristics (becoming slightly more enduring while maintaining power). However, you cannot magically convert slow-twitch Type I fibers into fast-twitch Type IIx fibers. Training implications: train the client for their goals, but respect their genetic predispositions.

### 3. The Sliding Filament Theory

How does a muscle actually contract? Enter the Sliding Filament Theory.
**The Rowing Analogy:** Imagine a rowing team. The myosin heads are the rowers with their oars. The actin filament is the water (or the boat being pulled). ATP is the energy the rowers need to stroke.

1. **Rest:** Myosin (rowers) and Actin (water) are separated.
2. **Action Potential:** A signal from the brain releases Calcium into the muscle.
3. **Binding:** Calcium moves the troponin-tropomyosin complex out of the way, allowing myosin heads to bind to actin.
4. **Power Stroke:** ATP splits, giving the myosin heads energy to "pull" the actin filaments toward the center of the sarcomere, shortening the muscle.
5. **Release:** A new ATP molecule binds, allowing the myosin head to detach and reset.

\`\`\`
SARCOMERE RELAXED:
Z-line   Actin          Myosin          Actin   Z-line
  |----  ========        ||||||        ========  ----|
  |----  ========        ||||||        ========  ----|

SARCOMERE CONTRACTED (Filaments slide past each other):
Z-line Actin Myosin Actin Z-line
  |----====||||||====----|
  |----====||||||====----|
\`\`\`

### 4. The Motor Unit & Henneman's Size Principle

A **motor unit** is one motor neuron and all the muscle fibers it controls. When a signal is sent, every fiber in that unit contracts fully—this is the "all-or-none" principle.

**Henneman's Size Principle** explains how we regulate force. 
**The Elevator Analogy:** You wouldn't use maximal effort to push a light switch, just as you wouldn't use minimal effort to push a stalled car. The brain recruits smaller motor units (Type I) first. If the weight is heavy, the brain recruits more and larger motor units (Type II) until the force required is met.

### 5. Summation and Tetanus

If a single action potential causes a muscle twitch, how do we get smooth, continuous force? The answer is frequency. 
When the brain sends signals rapidly, the twitches build upon each other (**summation**). If the signals are sent fast enough, the muscle fibers have no time to relax between signals, resulting in a sustained, maximal contraction called **tetanus**. Training improves this neurological firing rate, which is why beginners get stronger rapidly in the first 4 weeks before building any actual muscle.

### 6. Proprioceptors: Spindles vs. GTOs

Proprioceptors are sensory receptors that tell the brain where the body is in space and protect the tissues from injury.

| Feature | Muscle Spindle | Golgi Tendon Organ (GTO) |
| :--- | :--- | :--- |
| **Location** | Parallel to muscle fibers (belly) | Tendon (where muscle meets bone) |
| **Detects** | Changes in muscle LENGTH (stretch) | Changes in muscle TENSION (force) |
| **Response** | Causes muscle to CONTRACT (Reflex) | Causes muscle to RELAX (Inhibition) |
| **Mnemonics** | Spindles make it **S**horten | GTO makes it **G**o relax |

### 7. Stretch Reflex vs. Autogenic Inhibition

- **Stretch Reflex (Muscle Spindles):** If you rapidly stretch a muscle (like the doctor tapping your patellar tendon), the spindles detect this sudden length change and forcefully contract the muscle to prevent it from tearing.
- **Autogenic Inhibition (GTO):** If a muscle is subjected to extreme tension (or a prolonged static stretch for >10 seconds), the GTO detects the tension and forces the muscle to relax to prevent a tendon rupture. This is the physiological basis for Proprioceptive Neuromuscular Facilitation (PNF) stretching.

### 8. The Etiology of DOMS

Delayed Onset Muscle Soreness (DOMS) peaks 24-72 hours post-workout. 
**Crucial Point:** DOMS is absolutely NOT caused by lactic acid. Lactic acid clears the blood within an hour of exercise.
DOMS is caused by microscopic tears in the muscle tissue, primarily during the **eccentric** (lengthening) phase of an exercise, and the subsequent inflammatory response as the body repairs the tissue. Management strategies include active recovery (light blood flow) and adequate protein/sleep.

### 9. Mechanisms of Hypertrophy

Muscle growth (hypertrophy) doesn't just happen by accident. It is driven by three primary mechanisms:
1. **Mechanical Tension:** Lifting heavy weights through a full range of motion. This is the primary driver of growth.
2. **Metabolic Stress:** The "pump." The buildup of metabolites (like lactate and hydrogen ions) and cell swelling from high-rep work.
3. **Muscle Damage:** The micro-tearing of fibers (especially from eccentrics) that stimulates satellite cells to repair and build thicker fibers.

### 10. Client Example: The Hypertrophy Seeker

**Client Profile:** Mark, a 24-year-old wanting to build bigger biceps and chest. He currently bounces the bar off his chest and drops the weight quickly.

**Your Explanation:** "Mark, to maximize hypertrophy, we need to focus on mechanical tension and muscle damage. By dropping the weight quickly, you are skipping the eccentric phase—the lowering part of the rep. The eccentric phase is actually where the most muscle fiber damage occurs, which stimulates growth. Let's slow down the lowering phase to a 3-second count. It will force you to use lighter weight, but the tension on your muscle fibers will be significantly higher, leading to better growth."`
        }
      ]
    }
  ],
  flashcardIds: ['fc_science_005', 'fc_science_006', 'fc_science_007', 'fc_science_008'],
  questionIds: ['q_science_005', 'q_science_006', 'q_science_007', 'q_science_008'],
  reflectionPrompt: 'Explain how you would use the concepts of Henneman\'s Size Principle to justify why lifting a light weight for 30 reps to failure might produce similar muscle growth to lifting a heavy weight for 8 reps to failure.',
  checklist: [
    'Memorized the characteristics of Type I, IIa, and IIx muscle fibers.',
    'Understood the roles of actin, myosin, and ATP in the sliding filament theory.',
    'Can differentiate between muscle spindles and GTOs.',
    'Can confidently debunk the lactic acid myth regarding DOMS.'
  ],
  confidenceAreas: [
    'Muscle Fiber Types',
    'Proprioception & Reflexes',
    'Hypertrophy Mechanisms'
  ]
};
export default day09;
export { day09 };
