export interface DistractorExplanation { optionIndex: number; text: string; }
export type Difficulty = 'easy' | 'medium' | 'hard';
export type Competency = 'exercise-science' | 'anatomy-biomechanics' | 'fitness-assessment' | 'program-design' | 'behavior-change' | 'special-populations' | 'professional-responsibilities';
export type QuestionType = 'conceptual' | 'application' | 'scenario';

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  distractorExplanations: DistractorExplanation[];
  competency: Competency;
  difficulty: Difficulty;
  type: QuestionType;
  tags: string[];
}

export const exerciseScienceQuestions: Question[] = [
  // Conceptual (1-15)
  {
    id: "q_science_001",
    text: "What is the primary energy system utilized during a 100-meter sprint lasting about 10 seconds?",
    options: ["Aerobic Glycolysis", "Phosphagen (ATP-PC) System", "Anaerobic Glycolysis", "Beta Oxidation"],
    correctIndex: 1,
    explanation: "The Phosphagen system provides immediate energy for high-intensity, short-duration activities lasting up to about 10 seconds.",
    distractorExplanations: [
      { optionIndex: 0, text: "Aerobic glycolysis requires oxygen and is for longer duration activities." },
      { optionIndex: 2, text: "Anaerobic glycolysis is dominant for high-intensity activities lasting 1-3 minutes." },
      { optionIndex: 3, text: "Beta oxidation is the breakdown of fats for aerobic energy." }
    ],
    competency: "exercise-science",
    difficulty: "easy",
    type: "conceptual",
    tags: ["energy-systems"]
  },
  {
    id: "q_science_002",
    text: "Which muscle fiber type is highly resistant to fatigue and relies primarily on aerobic metabolism?",
    options: ["Type I", "Type IIa", "Type IIx", "Type IIb"],
    correctIndex: 0,
    explanation: "Type I (slow-twitch) muscle fibers are highly aerobic and fatigue-resistant, making them ideal for endurance.",
    distractorExplanations: [
      { optionIndex: 1, text: "Type IIa fibers are fast-twitch and have both aerobic and anaerobic capabilities." },
      { optionIndex: 2, text: "Type IIx fibers are fast-twitch and highly fatigable." },
      { optionIndex: 3, text: "Type IIb fibers are typically found in animals, humans mostly have IIx." }
    ],
    competency: "exercise-science",
    difficulty: "easy",
    type: "conceptual",
    tags: ["muscle-physiology"]
  },
  {
    id: "q_science_003",
    text: "According to the sliding filament theory, which mineral binds to troponin to initiate muscle contraction?",
    options: ["Sodium", "Potassium", "Calcium", "Magnesium"],
    correctIndex: 2,
    explanation: "Calcium binds to troponin, causing a shift in tropomyosin that exposes binding sites on actin for myosin heads to attach.",
    distractorExplanations: [
      { optionIndex: 0, text: "Sodium is involved in action potentials but does not bind to troponin." },
      { optionIndex: 1, text: "Potassium helps repolarize the cell membrane." },
      { optionIndex: 3, text: "Magnesium is involved in ATP hydrolysis but does not initiate the binding." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "conceptual",
    tags: ["muscle-physiology", "sliding-filament-theory"]
  },
  {
    id: "q_science_004",
    text: "Cardiac output is defined as the product of heart rate and which other physiological variable?",
    options: ["Blood pressure", "Stroke volume", "Tidal volume", "Oxygen extraction"],
    correctIndex: 1,
    explanation: "Cardiac Output (Q) = Heart Rate (HR) x Stroke Volume (SV).",
    distractorExplanations: [
      { optionIndex: 0, text: "Blood pressure is the force of blood against artery walls." },
      { optionIndex: 2, text: "Tidal volume is the amount of air inhaled or exhaled in one breath." },
      { optionIndex: 3, text: "Oxygen extraction relates to a-vO2 difference." }
    ],
    competency: "exercise-science",
    difficulty: "easy",
    type: "conceptual",
    tags: ["cardiovascular-system"]
  },
  {
    id: "q_science_005",
    text: "Which of the following describes the point during exercise at which lactic acid begins to accumulate in the blood at a rate faster than it can be cleared?",
    options: ["VO2 max", "Steady state", "First ventilatory threshold (VT1)", "Onset of blood lactate accumulation (OBLA)"],
    correctIndex: 3,
    explanation: "OBLA, often associated with VT2, is the point where blood lactate accumulates rapidly.",
    distractorExplanations: [
      { optionIndex: 0, text: "VO2 max is the maximum oxygen uptake." },
      { optionIndex: 1, text: "Steady state is when oxygen supply meets demand." },
      { optionIndex: 2, text: "VT1 represents the crossover to using more carbohydrates, but clearance still matches production." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "conceptual",
    tags: ["energy-systems", "thresholds"]
  },
  {
    id: "q_science_006",
    text: "What is the primary role of insulin during and immediately after a meal?",
    options: ["Stimulate glycogen breakdown", "Facilitate glucose uptake into cells", "Promote fat oxidation", "Increase heart rate"],
    correctIndex: 1,
    explanation: "Insulin allows glucose to enter cells, lowering blood sugar levels and promoting glycogen storage.",
    distractorExplanations: [
      { optionIndex: 0, text: "Glucagon stimulates glycogen breakdown." },
      { optionIndex: 2, text: "Insulin promotes fat storage, not oxidation." },
      { optionIndex: 3, text: "Epinephrine and norepinephrine increase heart rate." }
    ],
    competency: "exercise-science",
    difficulty: "easy",
    type: "conceptual",
    tags: ["endocrinology"]
  },
  {
    id: "q_science_007",
    text: "Which proprioceptor is sensitive to changes in muscle tension and helps prevent excessive force on a joint?",
    options: ["Muscle spindle", "Golgi tendon organ", "Pacinian corpuscle", "Ruffini ending"],
    correctIndex: 1,
    explanation: "Golgi tendon organs (GTOs) sense tension and can cause the muscle to relax to prevent injury.",
    distractorExplanations: [
      { optionIndex: 0, text: "Muscle spindles are sensitive to changes in muscle length and rate of length change." },
      { optionIndex: 2, text: "Pacinian corpuscles detect deep pressure and vibration." },
      { optionIndex: 3, text: "Ruffini endings detect stretch in joint capsules." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "conceptual",
    tags: ["nervous-system", "proprioception"]
  },
  {
    id: "q_science_008",
    text: "The principle of specificity dictates that:",
    options: ["Training should gradually increase in intensity.", "Adaptations are highly specific to the type of training stress applied.", "Results are lost if training is stopped.", "Individuals respond differently to the same training stimulus."],
    correctIndex: 1,
    explanation: "Specificity, or SAID principle (Specific Adaptation to Imposed Demands), states that the body adapts specifically to the stresses placed upon it.",
    distractorExplanations: [
      { optionIndex: 0, text: "This describes the principle of progressive overload." },
      { optionIndex: 2, text: "This describes the principle of reversibility." },
      { optionIndex: 3, text: "This describes the principle of individuality." }
    ],
    competency: "exercise-science",
    difficulty: "easy",
    type: "conceptual",
    tags: ["training-principles"]
  },
  {
    id: "q_science_009",
    text: "Which of the following is an acute adaptation to cardiovascular exercise?",
    options: ["Increased mitochondrial density", "Decreased resting heart rate", "Increased stroke volume during exercise", "Increased left ventricular hypertrophy"],
    correctIndex: 2,
    explanation: "An acute response happens immediately during exercise, such as stroke volume increasing to meet oxygen demand.",
    distractorExplanations: [
      { optionIndex: 0, text: "Increased mitochondrial density is a chronic adaptation." },
      { optionIndex: 1, text: "Decreased resting heart rate is a chronic adaptation." },
      { optionIndex: 3, text: "Left ventricular hypertrophy is a chronic adaptation." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "conceptual",
    tags: ["cardiovascular-system", "adaptations"]
  },
  {
    id: "q_science_010",
    text: "What term describes the amount of blood pumped by the heart in one minute?",
    options: ["Stroke volume", "Cardiac output", "Heart rate", "Ejection fraction"],
    correctIndex: 1,
    explanation: "Cardiac output is the total volume of blood pumped by the heart per minute.",
    distractorExplanations: [
      { optionIndex: 0, text: "Stroke volume is the amount per beat." },
      { optionIndex: 2, text: "Heart rate is the number of beats per minute." },
      { optionIndex: 3, text: "Ejection fraction is the percentage of blood pumped out of the ventricle with each contraction." }
    ],
    competency: "exercise-science",
    difficulty: "easy",
    type: "conceptual",
    tags: ["cardiovascular-system"]
  },
  {
    id: "q_science_011",
    text: "The breakdown of glucose to pyruvate without the use of oxygen is called:",
    options: ["Aerobic glycolysis", "Beta oxidation", "Anaerobic glycolysis", "Gluconeogenesis"],
    correctIndex: 2,
    explanation: "Anaerobic glycolysis is the process of breaking down glucose into pyruvate/lactate without oxygen.",
    distractorExplanations: [
      { optionIndex: 0, text: "Aerobic glycolysis involves oxygen." },
      { optionIndex: 1, text: "Beta oxidation is the breakdown of fatty acids." },
      { optionIndex: 3, text: "Gluconeogenesis is the creation of glucose from non-carbohydrate sources." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "conceptual",
    tags: ["energy-systems"]
  },
  {
    id: "q_science_012",
    text: "Which of the following correctly describes a concentric muscle action?",
    options: ["The muscle lengthens under tension.", "The muscle produces force but no change in length occurs.", "The muscle shortens as it overcomes resistance.", "The muscle acts as a stabilizer."],
    correctIndex: 2,
    explanation: "A concentric action occurs when the muscle shortens while producing tension to overcome a force.",
    distractorExplanations: [
      { optionIndex: 0, text: "This describes an eccentric muscle action." },
      { optionIndex: 1, text: "This describes an isometric muscle action." },
      { optionIndex: 3, text: "Stabilizers contract isometrically to hold a joint in place." }
    ],
    competency: "exercise-science",
    difficulty: "easy",
    type: "conceptual",
    tags: ["muscle-physiology"]
  },
  {
    id: "q_science_013",
    text: "Which macronutrient is the most efficient source of energy during high-intensity exercise?",
    options: ["Fat", "Protein", "Carbohydrate", "Water"],
    correctIndex: 2,
    explanation: "Carbohydrates provide energy rapidly via glycolysis and are the primary fuel source for high-intensity exercise.",
    distractorExplanations: [
      { optionIndex: 0, text: "Fat is a primary fuel for low-intensity exercise but is metabolized too slowly for high intensity." },
      { optionIndex: 1, text: "Protein is generally preserved for tissue repair and provides minimal energy during exercise." },
      { optionIndex: 3, text: "Water is essential for hydration but does not provide caloric energy." }
    ],
    competency: "exercise-science",
    difficulty: "easy",
    type: "conceptual",
    tags: ["nutrition", "energy-systems"]
  },
  {
    id: "q_science_014",
    text: "What is EPOC (Excess Post-exercise Oxygen Consumption)?",
    options: ["The oxygen deficit at the beginning of exercise.", "The amount of oxygen consumed above resting values after exercise has ended.", "The maximum volume of oxygen the body can utilize.", "The point where breathing rate disproportionately increases."],
    correctIndex: 1,
    explanation: "EPOC is the elevated oxygen uptake following exercise, used to restore homeostasis (e.g., replenish ATP, clear lactate).",
    distractorExplanations: [
      { optionIndex: 0, text: "This is the oxygen deficit." },
      { optionIndex: 2, text: "This describes VO2 max." },
      { optionIndex: 3, text: "This describes the ventilatory threshold." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "conceptual",
    tags: ["energy-systems", "recovery"]
  },
  {
    id: "q_science_015",
    text: "Which law states that bone will adapt to the loads under which it is placed?",
    options: ["Newton's First Law", "Henneman's Size Principle", "Wolff's Law", "Frank-Starling Mechanism"],
    correctIndex: 2,
    explanation: "Wolff's Law states that bone grows or remodels in response to the forces or demands placed upon it.",
    distractorExplanations: [
      { optionIndex: 0, text: "Newton's First Law relates to inertia." },
      { optionIndex: 1, text: "Henneman's Size Principle relates to motor unit recruitment order." },
      { optionIndex: 3, text: "The Frank-Starling Mechanism explains stroke volume relative to venous return." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "conceptual",
    tags: ["bone-physiology"]
  },

  // Application (16-35)
  {
    id: "q_science_016",
    text: "If a client is performing a 1RM bench press, which energy system is predominantly contributing to ATP production?",
    options: ["Oxidative system", "Aerobic glycolysis", "Phosphagen system", "Anaerobic glycolysis"],
    correctIndex: 2,
    explanation: "A 1RM bench press takes a few seconds and relies almost exclusively on stored ATP and creatine phosphate via the phosphagen system.",
    distractorExplanations: [
      { optionIndex: 0, text: "The oxidative system is for long-duration endurance." },
      { optionIndex: 1, text: "Aerobic glycolysis takes too long to supply energy for a 1RM." },
      { optionIndex: 3, text: "Anaerobic glycolysis peaks around 30 seconds to 2 minutes." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "application",
    tags: ["energy-systems"]
  },
  {
    id: "q_science_017",
    text: "A client performs 3 sets of 15 repetitions of a bodyweight squat with 30 seconds of rest between sets. Which adaptation is this primarily targeting?",
    options: ["Maximal strength", "Muscular endurance", "Power", "Hypertrophy"],
    correctIndex: 1,
    explanation: "High repetitions (15+) with short rest periods primarily target muscular endurance.",
    distractorExplanations: [
      { optionIndex: 0, text: "Maximal strength requires lower reps (1-6) and heavy weight." },
      { optionIndex: 2, text: "Power requires explosive movements, usually lower reps." },
      { optionIndex: 3, text: "Hypertrophy is optimally targeted with 6-12 reps and moderate rest." }
    ],
    competency: "exercise-science",
    difficulty: "easy",
    type: "application",
    tags: ["program-design", "adaptations"]
  },
  {
    id: "q_science_018",
    text: "During a bicep curl, as the client lowers the dumbbell back to the starting position, what type of contraction is occurring in the biceps?",
    options: ["Concentric", "Eccentric", "Isometric", "Isokinetic"],
    correctIndex: 1,
    explanation: "The muscle is lengthening while producing force to control the weight against gravity, which is an eccentric contraction.",
    distractorExplanations: [
      { optionIndex: 0, text: "Concentric occurs when lifting the weight (shortening)." },
      { optionIndex: 2, text: "Isometric is holding the weight still." },
      { optionIndex: 3, text: "Isokinetic implies constant speed, usually requiring a machine." }
    ],
    competency: "exercise-science",
    difficulty: "easy",
    type: "application",
    tags: ["muscle-physiology"]
  },
  {
    id: "q_science_019",
    text: "To improve a client's VO2 max, what type of training should be emphasized?",
    options: ["Low-intensity steady state (LISS)", "High-intensity interval training (HIIT)", "Maximal strength training", "Flexibility training"],
    correctIndex: 1,
    explanation: "HIIT pushes the cardiovascular system closer to its maximum capacity, which is most effective for raising VO2 max.",
    distractorExplanations: [
      { optionIndex: 0, text: "LISS improves baseline endurance but is less effective for peaking VO2 max." },
      { optionIndex: 2, text: "Maximal strength training improves muscular strength, not primarily cardiovascular capacity." },
      { optionIndex: 3, text: "Flexibility training does not stress the cardiovascular system." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "application",
    tags: ["cardiovascular-system", "training"]
  },
  {
    id: "q_science_020",
    text: "A trainer asks a client to hold a plank for 60 seconds. What type of muscle fiber is predominantly recruited to maintain this posture?",
    options: ["Type I", "Type IIa", "Type IIx", "Type IIb"],
    correctIndex: 0,
    explanation: "Type I (slow-twitch) fibers are fatigue-resistant and dominate during sustained postural holds like a plank.",
    distractorExplanations: [
      { optionIndex: 1, text: "Type IIa are involved in moderate to high-intensity movements." },
      { optionIndex: 2, text: "Type IIx are used for very fast, powerful movements." },
      { optionIndex: 3, text: "Type IIb are not the primary fibers in humans." }
    ],
    competency: "exercise-science",
    difficulty: "easy",
    type: "application",
    tags: ["muscle-physiology"]
  },
  {
    id: "q_science_021",
    text: "When programming plyometrics, a trainer is leveraging which physiological mechanism to increase power?",
    options: ["Golgi tendon organ inhibition", "Stretch-shortening cycle", "Sliding filament theory", "Bohr effect"],
    correctIndex: 1,
    explanation: "Plyometrics use the stretch-shortening cycle (eccentric stretch followed by rapid concentric contraction) to produce maximum power.",
    distractorExplanations: [
      { optionIndex: 0, text: "GTO inhibition actually prevents excess force." },
      { optionIndex: 2, text: "Sliding filament theory explains muscle contraction generally." },
      { optionIndex: 3, text: "The Bohr effect relates to oxygen-hemoglobin dissociation." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "application",
    tags: ["neuromuscular", "plyometrics"]
  },
  {
    id: "q_science_022",
    text: "If a client’s goal is to maximize fat oxidation during a steady-state cardio session, what intensity is generally recommended?",
    options: ["Below VT1", "Between VT1 and VT2", "At VO2 max", "Above VT2"],
    correctIndex: 0,
    explanation: "Below the first ventilatory threshold (VT1), the body relies primarily on fat as its fuel source.",
    distractorExplanations: [
      { optionIndex: 1, text: "Between VT1 and VT2, carbohydrate utilization increases significantly." },
      { optionIndex: 2, text: "At VO2 max, the body uses almost exclusively carbohydrates." },
      { optionIndex: 3, text: "Above VT2, energy is supplied anaerobically via carbohydrates." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "application",
    tags: ["energy-systems", "thresholds"]
  },
  {
    id: "q_science_023",
    text: "A client experiences a sudden loss of tension in their muscles while attempting a maximal deadlift, causing them to drop the weight safely. Which receptor triggered this response?",
    options: ["Muscle spindle", "Pacinian corpuscle", "Golgi tendon organ", "Meissner's corpuscle"],
    correctIndex: 2,
    explanation: "The Golgi tendon organ senses excessive tension and causes autogenic inhibition (muscle relaxation) to prevent injury.",
    distractorExplanations: [
      { optionIndex: 0, text: "The muscle spindle causes contraction in response to a rapid stretch." },
      { optionIndex: 1, text: "Pacinian corpuscles detect joint pressure." },
      { optionIndex: 3, text: "Meissner's corpuscles are tactile receptors in the skin." }
    ],
    competency: "exercise-science",
    difficulty: "hard",
    type: "application",
    tags: ["neuromuscular", "proprioception"]
  },
  {
    id: "q_science_024",
    text: "To stretch the hip flexors effectively, a client must engage the gluteus maximus. This is an example of:",
    options: ["Reciprocal inhibition", "Autogenic inhibition", "Synergistic dominance", "Altered reciprocal inhibition"],
    correctIndex: 0,
    explanation: "Reciprocal inhibition occurs when contracting an antagonist muscle (glutes) causes the agonist (hip flexors) to relax.",
    distractorExplanations: [
      { optionIndex: 1, text: "Autogenic inhibition is triggered by tension in the same muscle (e.g., via foam rolling)." },
      { optionIndex: 2, text: "Synergistic dominance is when synergists take over for a weak prime mover." },
      { optionIndex: 3, text: "Altered reciprocal inhibition is a dysfunctional state caused by a tight agonist." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "application",
    tags: ["neuromuscular", "flexibility"]
  },
  {
    id: "q_science_025",
    text: "When a client moves from a seated position to standing rapidly, their blood pressure drops momentarily before recovering. What cardiovascular receptors detect this change?",
    options: ["Chemoreceptors", "Baroreceptors", "Thermoreceptors", "Nociceptors"],
    correctIndex: 1,
    explanation: "Baroreceptors in the blood vessels detect changes in blood pressure and signal the brain to adjust heart rate and vessel diameter.",
    distractorExplanations: [
      { optionIndex: 0, text: "Chemoreceptors detect changes in blood chemistry (e.g., CO2, pH)." },
      { optionIndex: 2, text: "Thermoreceptors detect temperature." },
      { optionIndex: 3, text: "Nociceptors detect pain." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "application",
    tags: ["cardiovascular-system"]
  },
  {
    id: "q_science_026",
    text: "A client performing 400-meter sprints with a 1:3 work-to-rest ratio is primarily targeting which energy system?",
    options: ["Phosphagen system", "Anaerobic glycolysis", "Aerobic system", "Beta oxidation"],
    correctIndex: 1,
    explanation: "A 400-meter sprint typically takes 60-90 seconds, heavily relying on anaerobic glycolysis, and the rest period allows for clearance of lactate.",
    distractorExplanations: [
      { optionIndex: 0, text: "The phosphagen system depletes in about 10 seconds." },
      { optionIndex: 2, text: "The aerobic system provides some energy but is not the primary system for high-intensity 400m sprints." },
      { optionIndex: 3, text: "Beta oxidation is for fat metabolism during low-intensity work." }
    ],
    competency: "exercise-science",
    difficulty: "hard",
    type: "application",
    tags: ["energy-systems"]
  },
  {
    id: "q_science_027",
    text: "If a trainer wants to increase a client's motor unit recruitment, they should:",
    options: ["Increase the resistance of the exercise.", "Increase the duration of the rest period.", "Decrease the speed of the concentric phase.", "Use lighter weights for higher repetitions."],
    correctIndex: 0,
    explanation: "According to the size principle, increasing the load (resistance) requires the central nervous system to recruit more and larger motor units to produce the necessary force.",
    distractorExplanations: [
      { optionIndex: 1, text: "Rest periods affect recovery, not acute recruitment." },
      { optionIndex: 2, text: "Slowing down may increase time under tension but doesn't inherently increase maximal recruitment like heavier loads." },
      { optionIndex: 3, text: "Lighter weights primarily recruit slow-twitch fibers until fatigue sets in." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "application",
    tags: ["neuromuscular"]
  },
  {
    id: "q_science_028",
    text: "During a static stretch of the hamstrings, what structure prevents the muscle from overstretching if done slowly?",
    options: ["Muscle spindle", "Golgi tendon organ", "Fascia", "Ligament"],
    correctIndex: 0,
    explanation: "The muscle spindle responds to the rate and magnitude of stretch. Stretching slowly prevents a strong stretch reflex from the muscle spindle.",
    distractorExplanations: [
      { optionIndex: 1, text: "The GTO responds to tension and promotes relaxation." },
      { optionIndex: 2, text: "Fascia is connective tissue, not a sensory receptor." },
      { optionIndex: 3, text: "Ligaments connect bone to bone and restrict joint motion." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "application",
    tags: ["neuromuscular", "flexibility"]
  },
  {
    id: "q_science_029",
    text: "A client who recently moved to high altitude is experiencing faster fatigue during endurance training. This is due to:",
    options: ["Decreased partial pressure of oxygen", "Increased oxygen concentration in the air", "Decreased cardiac output", "Increased blood volume"],
    correctIndex: 0,
    explanation: "At high altitudes, the partial pressure of oxygen is lower, meaning less oxygen is driven into the blood in the lungs.",
    distractorExplanations: [
      { optionIndex: 1, text: "The percentage of oxygen remains 21%, but the partial pressure drops." },
      { optionIndex: 2, text: "Cardiac output initially increases to compensate." },
      { optionIndex: 3, text: "Blood volume (specifically red blood cells) takes weeks to increase as an adaptation." }
    ],
    competency: "exercise-science",
    difficulty: "hard",
    type: "application",
    tags: ["environmental-factors", "cardiovascular-system"]
  },
  {
    id: "q_science_030",
    text: "When a client performs a heavy lifting session, their body releases cortisol. What is a primary function of cortisol in this context?",
    options: ["Increase muscle protein synthesis", "Promote fat storage", "Mobilize energy reserves", "Decrease heart rate"],
    correctIndex: 2,
    explanation: "Cortisol is a stress hormone that helps mobilize glucose and free fatty acids to provide energy during intense exercise.",
    distractorExplanations: [
      { optionIndex: 0, text: "Testosterone and growth hormone promote protein synthesis; cortisol is catabolic." },
      { optionIndex: 1, text: "Chronically high cortisol may promote fat storage, but acutely it mobilizes fat." },
      { optionIndex: 3, text: "Cortisol does not decrease heart rate." }
    ],
    competency: "exercise-science",
    difficulty: "hard",
    type: "application",
    tags: ["endocrinology"]
  },
  {
    id: "q_science_031",
    text: "Which of the following adaptations explains why a trained endurance athlete has a lower resting heart rate than an untrained individual?",
    options: ["Decreased blood volume", "Increased stroke volume", "Decreased vagal tone", "Increased sympathetic nervous system activity"],
    correctIndex: 1,
    explanation: "Endurance training increases the heart's stroke volume. Because more blood is pumped per beat, fewer beats are needed to maintain resting cardiac output.",
    distractorExplanations: [
      { optionIndex: 0, text: "Blood volume increases with endurance training." },
      { optionIndex: 2, text: "Vagal (parasympathetic) tone increases, lowering the heart rate." },
      { optionIndex: 3, text: "Sympathetic activity at rest decreases with training." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "application",
    tags: ["cardiovascular-system", "adaptations"]
  },
  {
    id: "q_science_032",
    text: "During the first 2-4 weeks of a resistance training program, a client experiences significant strength gains. These gains are primarily due to:",
    options: ["Muscle hypertrophy", "Neuromuscular adaptations", "Increased muscle fiber density", "Hyperplasia"],
    correctIndex: 1,
    explanation: "Initial strength gains are largely due to the nervous system becoming more efficient at recruiting motor units and coordinating muscle actions.",
    distractorExplanations: [
      { optionIndex: 0, text: "Hypertrophy takes longer (typically 4-8 weeks) to become noticeable." },
      { optionIndex: 2, text: "Fiber density changes take longer." },
      { optionIndex: 3, text: "Hyperplasia (new muscle cells) is heavily debated in humans and not a primary mechanism." }
    ],
    competency: "exercise-science",
    difficulty: "easy",
    type: "application",
    tags: ["neuromuscular", "adaptations"]
  },
  {
    id: "q_science_033",
    text: "A client is struggling with thermoregulation during outdoor exercise in hot, humid weather. Why is high humidity detrimental to cooling?",
    options: ["It prevents sweating.", "It increases body heat production.", "It reduces the rate of sweat evaporation.", "It causes vasoconstriction."],
    correctIndex: 2,
    explanation: "Sweating cools the body only when the sweat evaporates. High humidity means the air is already saturated with moisture, significantly reducing evaporation.",
    distractorExplanations: [
      { optionIndex: 0, text: "The body still sweats, often more profusely." },
      { optionIndex: 1, text: "Exercise causes heat production; humidity prevents its release." },
      { optionIndex: 3, text: "The body vasodilates to bring blood to the skin for cooling." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "application",
    tags: ["environmental-factors", "thermoregulation"]
  },
  {
    id: "q_science_034",
    text: "If a trainer wants to emphasize the eccentric phase of a movement for a client, they are aiming to:",
    options: ["Reduce muscle soreness.", "Maximize cardiovascular output.", "Stimulate greater muscle hypertrophy and strength.", "Increase movement speed."],
    correctIndex: 2,
    explanation: "Eccentric training can produce greater muscle damage and mechanical tension, leading to significant strength and hypertrophic adaptations.",
    distractorExplanations: [
      { optionIndex: 0, text: "Eccentric training typically causes MORE delayed onset muscle soreness (DOMS)." },
      { optionIndex: 1, text: "It is not primarily a cardiovascular tool." },
      { optionIndex: 3, text: "Eccentric emphasis usually involves slowing the movement down." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "application",
    tags: ["muscle-physiology", "training"]
  },
  {
    id: "q_science_035",
    text: "A client holds their breath while lifting a heavy weight, experiencing dizziness afterward. This is a result of:",
    options: ["The Valsalva maneuver", "Hyperventilation", "Hypoglycemia", "Lactic acidosis"],
    correctIndex: 0,
    explanation: "The Valsalva maneuver involves forcefully exhaling against a closed glottis, sharply increasing intra-abdominal pressure and temporarily reducing blood flow to the brain, causing dizziness.",
    distractorExplanations: [
      { optionIndex: 1, text: "Hyperventilation is rapid breathing." },
      { optionIndex: 2, text: "Hypoglycemia is low blood sugar." },
      { optionIndex: 3, text: "Lactic acidosis is the buildup of lactate, causing burning in muscles, not immediate dizziness." }
    ],
    competency: "exercise-science",
    difficulty: "easy",
    type: "application",
    tags: ["cardiovascular-system", "safety"]
  },

  // Scenario (36-50)
  {
    id: "q_science_036",
    text: "Your client, a 35-year-old runner, wants to train for a marathon. In her current training, she frequently runs at a pace where she cannot speak comfortably (above VT2). Based on exercise science principles, how should you adjust her program to optimize marathon performance?",
    options: ["Increase the duration of her above-VT2 runs.", "Shift the majority of her training volume to below VT1.", "Replace her running with heavy resistance training.", "Have her run exactly at VT2 for all training sessions."],
    correctIndex: 1,
    explanation: "For marathon training, a polarized approach is best, where 70-80% of training is done at a low intensity (below VT1) to build the aerobic base and fat oxidation capacity.",
    distractorExplanations: [
      { optionIndex: 0, text: "Too much high-intensity training leads to overtraining and poor aerobic base development." },
      { optionIndex: 2, text: "Resistance training is a good supplement, but running specificity is required." },
      { optionIndex: 3, text: "Training exclusively at threshold causes immense fatigue and neglects the aerobic base." }
    ],
    competency: "exercise-science",
    difficulty: "hard",
    type: "scenario",
    tags: ["program-design", "energy-systems"]
  },
  {
    id: "q_science_037",
    text: "During a workout, your client complains of a burning sensation in their legs during high-repetition squats (20 reps). They ask why this happens. You explain that it is due to:",
    options: ["Microtears in the muscle fibers.", "The accumulation of hydrogen ions from anaerobic glycolysis.", "Depletion of ATP stores.", "A lack of oxygen to the brain."],
    correctIndex: 1,
    explanation: "Anaerobic glycolysis produces lactate and hydrogen ions. The buildup of hydrogen ions lowers tissue pH, causing the acute 'burning' sensation.",
    distractorExplanations: [
      { optionIndex: 0, text: "Microtears cause DOMS 24-48 hours later, not acute burning." },
      { optionIndex: 2, text: "ATP depletion causes failure/fatigue, but the burn is chemical." },
      { optionIndex: 3, text: "Lack of oxygen to the brain causes dizziness/fainting." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "scenario",
    tags: ["energy-systems"]
  },
  {
    id: "q_science_038",
    text: "Your client is a powerlifter who rests for 30 seconds between heavy maximal attempts. They are failing their lifts on the second set. From a physiological standpoint, what is the best intervention?",
    options: ["Decrease the weight by 50%.", "Increase the rest period to 3-5 minutes.", "Switch to a different exercise.", "Have them drink a carbohydrate beverage during the set."],
    correctIndex: 1,
    explanation: "Heavy lifting relies on the phosphagen (ATP-PC) system. Full replenishment of creatine phosphate takes about 3-5 minutes of rest.",
    distractorExplanations: [
      { optionIndex: 0, text: "This ruins the strength stimulus they are training for." },
      { optionIndex: 2, text: "The issue is recovery, not the exercise itself." },
      { optionIndex: 3, text: "Carbohydrates won't help the immediate regeneration of ATP-PC." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "scenario",
    tags: ["energy-systems", "recovery"]
  },
  {
    id: "q_science_039",
    text: "A new client tells you they have been doing exclusively long-distance cycling for 10 years. What physiological adaptations would you expect to see compared to a sedentary individual?",
    options: ["Higher resting heart rate and lower stroke volume", "Lower capillary density and lower mitochondrial size", "Increased Type IIb fiber prevalence", "Higher mitochondrial density and increased stroke volume"],
    correctIndex: 3,
    explanation: "Endurance training leads to chronic adaptations such as increased mitochondrial density (for aerobic energy) and increased stroke volume (improving cardiac efficiency).",
    distractorExplanations: [
      { optionIndex: 0, text: "Resting heart rate would be lower, and stroke volume higher." },
      { optionIndex: 1, text: "Capillary density and mitochondria increase." },
      { optionIndex: 2, text: "Endurance athletes have a higher prevalence of Type I fibers." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "scenario",
    tags: ["adaptations", "cardiovascular-system"]
  },
  {
    id: "q_science_040",
    text: "You are training a client outdoors in 90-degree heat. After 30 minutes, you notice the client's heart rate is significantly higher than usual at the same workload. This cardiovascular drift is primarily caused by:",
    options: ["An increase in stroke volume.", "A decrease in blood plasma volume due to sweating.", "An overactive parasympathetic nervous system.", "A decrease in core body temperature."],
    correctIndex: 1,
    explanation: "As the body sweats to cool itself, blood plasma volume decreases. To maintain cardiac output with less blood volume (lower stroke volume), the heart rate must increase.",
    distractorExplanations: [
      { optionIndex: 0, text: "Stroke volume decreases." },
      { optionIndex: 2, text: "The sympathetic nervous system is active." },
      { optionIndex: 3, text: "Core body temperature is increasing." }
    ],
    competency: "exercise-science",
    difficulty: "hard",
    type: "scenario",
    tags: ["environmental-factors", "cardiovascular-system"]
  },
  {
    id: "q_science_041",
    text: "Your client is trying to lose weight. They read online that they should only exercise in the 'fat-burning zone' (low intensity) to burn the most body fat. How should you address this based on exercise science?",
    options: ["Agree, because low intensity uses exclusively fat for energy.", "Explain that while low intensity burns a higher percentage of fat, higher intensity burns more total calories and often more total fat.", "Tell them to only do HIIT, as low-intensity exercise does not burn any fat.", "Advise them to exercise fasted to maximize fat loss."],
    correctIndex: 1,
    explanation: "Though a higher *percentage* of calories come from fat at low intensities, higher intensities burn significantly more *total* calories, which often results in a greater absolute amount of fat oxidized.",
    distractorExplanations: [
      { optionIndex: 0, text: "Total caloric expenditure is more important for weight loss." },
      { optionIndex: 2, text: "Low intensity does burn fat and builds an aerobic base." },
      { optionIndex: 3, text: "Fasted cardio is not proven to significantly enhance long-term fat loss over fed cardio." }
    ],
    competency: "exercise-science",
    difficulty: "hard",
    type: "scenario",
    tags: ["energy-systems", "metabolism"]
  },
  {
    id: "q_science_042",
    text: "A client performs a set of heavy squats and feels lightheaded when they stand up straight. Which physiological mechanism temporarily failed to adjust?",
    options: ["Frank-Starling mechanism", "Baroreflex", "Bohr effect", "Sliding filament theory"],
    correctIndex: 1,
    explanation: "The baroreflex acts to stabilize blood pressure. Rapid changes in position can momentarily outpace the reflex, leading to orthostatic hypotension (lightheadedness).",
    distractorExplanations: [
      { optionIndex: 0, text: "Relates to stroke volume and venous return." },
      { optionIndex: 2, text: "Relates to hemoglobin releasing oxygen in acidic environments." },
      { optionIndex: 3, text: "Relates to muscle contraction." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "scenario",
    tags: ["cardiovascular-system"]
  },
  {
    id: "q_science_043",
    text: "Your client asks why their muscles feel incredibly sore 48 hours after trying a new downhill running trail. You explain that downhill running involves heavy:",
    options: ["Concentric contractions, which deplete ATP.", "Isometric contractions, which restrict blood flow.", "Eccentric contractions, which cause micro-damage to muscle fibers.", "Isokinetic contractions, which increase lactic acid."],
    correctIndex: 2,
    explanation: "Downhill running requires the leg muscles (like quads) to lengthen under tension (eccentric contraction) to act as brakes. Eccentric actions are the primary cause of Delayed Onset Muscle Soreness (DOMS).",
    distractorExplanations: [
      { optionIndex: 0, text: "Concentric contractions cause much less DOMS." },
      { optionIndex: 1, text: "Isometric contractions are not the primary movement in running." },
      { optionIndex: 3, text: "Lactic acid clears quickly and does not cause DOMS." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "scenario",
    tags: ["muscle-physiology", "recovery"]
  },
  {
    id: "q_science_044",
    text: "A female client in her 60s is concerned about osteoporosis. Based on Wolff's Law, which type of exercise should you prioritize in her program?",
    options: ["Swimming", "Stationary cycling", "Resistance training and weight-bearing activities", "Gentle static stretching"],
    correctIndex: 2,
    explanation: "Wolff's Law states bones adapt to the stress placed upon them. Weight-bearing exercises and resistance training provide the necessary mechanical loading to increase bone density.",
    distractorExplanations: [
      { optionIndex: 0, text: "Swimming is non-weight-bearing and does not significantly improve bone density." },
      { optionIndex: 1, text: "Cycling provides minimal osteogenic stimulus." },
      { optionIndex: 3, text: "Stretching does not provide enough load to stimulate bone growth." }
    ],
    competency: "exercise-science",
    difficulty: "easy",
    type: "scenario",
    tags: ["bone-physiology", "special-populations"]
  },
  {
    id: "q_science_045",
    text: "You notice your client is holding their breath while doing push-ups. Why should you cue them to breathe continuously instead?",
    options: ["To prevent an excessive drop in blood pressure.", "To prevent a dangerous spike in blood pressure caused by the Valsalva maneuver.", "To ensure their muscles use anaerobic glycolysis.", "To decrease the heart rate quickly."],
    correctIndex: 1,
    explanation: "Holding breath during exertion (Valsalva maneuver) drastically increases intrathoracic pressure, which can cause a dangerous spike in blood pressure followed by a drop in venous return to the heart.",
    distractorExplanations: [
      { optionIndex: 0, text: "It actually causes a spike, not an initial drop." },
      { optionIndex: 2, text: "Breathing provides oxygen, which supports aerobic, not anaerobic systems." },
      { optionIndex: 3, text: "Breathing properly stabilizes heart rate, but holding breath doesn't safely decrease it." }
    ],
    competency: "exercise-science",
    difficulty: "easy",
    type: "scenario",
    tags: ["cardiovascular-system", "safety"]
  },
  {
    id: "q_science_046",
    text: "Your client wants to improve their vertical jump. They have been doing heavy squats but their jump height hasn't improved. You introduce depth jumps (plyometrics) to utilize the:",
    options: ["Sliding filament theory", "Stretch-shortening cycle", "Aerobic energy system", "Bohr effect"],
    correctIndex: 1,
    explanation: "The stretch-shortening cycle uses elastic energy stored during an eccentric phase and a stretch reflex to produce maximum explosive concentric force, key for jumping.",
    distractorExplanations: [
      { optionIndex: 0, text: "Sliding filament is basic contraction; SSC is specific to explosive power." },
      { optionIndex: 2, text: "Jumping is alactic/phosphagen based." },
      { optionIndex: 3, text: "Bohr effect is for oxygen dissociation." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "scenario",
    tags: ["neuromuscular", "plyometrics"]
  },
  {
    id: "q_science_047",
    text: "A client who usually trains at sea level travels to Denver (high altitude) for a ski trip. They text you saying they are out of breath just walking up stairs. You explain this is an acute response to:",
    options: ["Increased atmospheric pressure.", "Lower partial pressure of oxygen.", "Increased air density.", "Loss of muscle mass during the flight."],
    correctIndex: 1,
    explanation: "At high altitude, the partial pressure of oxygen is lower, making it harder for oxygen to diffuse from the lungs into the blood.",
    distractorExplanations: [
      { optionIndex: 0, text: "Atmospheric pressure is decreased, not increased." },
      { optionIndex: 2, text: "Air density is lower (thinner air)." },
      { optionIndex: 3, text: "Muscle mass is not lost in a few hours of travel." }
    ],
    competency: "exercise-science",
    difficulty: "easy",
    type: "scenario",
    tags: ["environmental-factors"]
  },
  {
    id: "q_science_048",
    text: "You instruct a client to foam roll their tight calves before a workout. They ask how rolling helps relax the muscle. You explain it is based on the principle of:",
    options: ["Reciprocal inhibition", "Autogenic inhibition", "Synergistic dominance", "The size principle"],
    correctIndex: 1,
    explanation: "Foam rolling applies pressure to the muscle, stimulating the Golgi tendon organs, which induces autogenic inhibition and causes the muscle to relax.",
    distractorExplanations: [
      { optionIndex: 0, text: "Reciprocal inhibition is relaxing the antagonist by contracting the agonist." },
      { optionIndex: 2, text: "Synergistic dominance is a compensation pattern." },
      { optionIndex: 3, text: "The size principle relates to motor unit recruitment." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "scenario",
    tags: ["neuromuscular", "flexibility"]
  },
  {
    id: "q_science_049",
    text: "During a submaximal treadmill test, your client's heart rate increases linearly with speed until they hit a steady state. If you increase the speed again, what physiological variable must increase to deliver more oxygen to muscles?",
    options: ["Diastolic blood pressure", "Cardiac output", "Vagal tone", "Blood glucose"],
    correctIndex: 1,
    explanation: "To meet increased oxygen demand, the body must increase cardiac output (via higher heart rate and stroke volume) to deliver more blood to active tissues.",
    distractorExplanations: [
      { optionIndex: 0, text: "Diastolic pressure generally stays the same or drops slightly during aerobic exercise." },
      { optionIndex: 2, text: "Vagal tone must decrease to allow heart rate to rise." },
      { optionIndex: 3, text: "Blood glucose provides fuel, but cardiac output specifically delivers the oxygen." }
    ],
    competency: "exercise-science",
    difficulty: "medium",
    type: "scenario",
    tags: ["cardiovascular-system"]
  },
  {
    id: "q_science_050",
    text: "Your client is doing a 2-minute wall sit. Near the end, they start to shake violently. What neuromuscular phenomenon is occurring as their primary motor units fatigue?",
    options: ["Decreased rate coding", "Recruitment of larger, fast-twitch motor units", "Reciprocal inhibition", "Inhibition of the muscle spindles"],
    correctIndex: 1,
    explanation: "As slow-twitch fibers fatigue during an isometric hold, the nervous system attempts to maintain force by recruiting larger, fast-twitch motor units, leading to visibly shaky contractions.",
    distractorExplanations: [
      { optionIndex: 0, text: "Rate coding (firing frequency) usually increases to maintain force." },
      { optionIndex: 2, text: "Reciprocal inhibition applies to the antagonist muscle." },
      { optionIndex: 3, text: "Muscle spindles are not inhibited; they are trying to maintain muscle tone." }
    ],
    competency: "exercise-science",
    difficulty: "hard",
    type: "scenario",
    tags: ["neuromuscular", "fatigue"]
  }
];
